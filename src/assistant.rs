//! Local CLI integrations. Codex App Server and Agent Client Protocol (ACP).
//! Never grant persistent permissions or bypass the CLI's permission policy.
use once_cell::sync::Lazy;
use parking_lot::Mutex;
use serde_json::{json, Value};
use std::{
    collections::HashMap, io::{BufRead, BufReader, Write},
    os::windows::process::CommandExt, path::PathBuf,
    process::{Command, Stdio}, sync::mpsc, time::{Duration, Instant},
};
use tauri::{AppHandle, Emitter};

const NO_WINDOW: u32 = 0x0800_0000;
const NEW_CONSOLE: u32 = 0x0000_0010;
enum Input { Prompt(String), Wire(Value), Decision(String, bool), End }
struct Worker { tx: mpsc::Sender<Input>, pid: u32, busy: bool, dir: PathBuf, stopped: bool }
static WORKERS: Lazy<Mutex<HashMap<String, Worker>>> = Lazy::new(Default::default);

pub fn valid(p: &str) -> bool { matches!(p, "claude" | "codex" | "gemini" | "copilot") }
fn exe(p: &str) -> Option<PathBuf> {
    if !valid(p) || p == "claude" { return None; }
    let path = std::env::var_os("PATH").unwrap_or_default();
    let home = PathBuf::from(std::env::var_os("USERPROFILE").unwrap_or_default());
    let mut dirs: Vec<_> = std::env::split_paths(&path).collect();
    dirs.extend([home.join("AppData/Roaming/npm"), home.join(".local/bin"), home.join("AppData/Local/Microsoft/WinGet/Links")]);
    for dir in dirs {
        for ext in ["exe", "cmd"] {
            let path = dir.join(format!("{p}.{ext}"));
            if path.is_file() { return Some(path); }
        }
    }
    None
}
fn ev(app: &AppHandle, provider: &str, mut v: Value) {
    v["provider"] = json!(provider);
    let _ = app.emit("claude", v);
}
fn kill(pid: u32) {
    let _ = Command::new("taskkill").args(["/T", "/F", "/PID", &pid.to_string()]).creation_flags(NO_WINDOW).output();
}
pub fn status(p: &str) -> Value {
    let installed = exe(p).is_some();
    let workers = WORKERS.lock();
    json!({"installed":installed,"auth_unknown":installed,"dir":crate::claude::workdir().to_string_lossy(),
        "running":workers.get(p).is_some_and(|w| w.busy), "has_session":workers.contains_key(p)})
}
pub fn login(p: &str) -> Result<(), String> {
    let path = exe(p).ok_or("CLI non installée")?;
    let mut cmd = Command::new(path);
    if p == "codex" { cmd.arg("login"); }
    cmd.current_dir(crate::claude::workdir()).creation_flags(NEW_CONSOLE)
        .spawn().map(|_| ()).map_err(|e| e.to_string())
}
pub fn stop(p: &str) {
    let pid = {
        let mut map = WORKERS.lock();
        map.get_mut(p).map(|w| { w.stopped = true; w.pid })
    };
    if let Some(pid) = pid { kill(pid); }
}
pub fn reset(p: &str) -> Result<(), String> {
    let mut map = WORKERS.lock();
    if map.get(p).is_some_and(|w| w.busy) { return Err("Arrête d'abord la réponse.".into()); }
    if let Some(w) = map.remove(p) { kill(w.pid); }
    Ok(())
}
pub fn decide(p: &str, id: String, allow: bool) -> Result<(), String> {
    WORKERS.lock().get(p).ok_or("Session fermée")?.tx.send(Input::Decision(id, allow)).map_err(|_| "Session fermée".into())
}
pub fn send(app: &AppHandle, p: &str, prompt: String) -> Result<(), String> {
    if prompt.trim().is_empty() { return Err("Message vide".into()); }
    let exe = exe(p).ok_or("CLI non installée")?;
    let dir = crate::claude::workdir();
    let mut map = WORKERS.lock();
    if let Some(w) = map.get_mut(p) {
        if w.busy { return Err("L'assistant répond déjà".into()); }
        if w.dir == dir && w.tx.send(Input::Prompt(prompt.clone())).is_ok() { w.busy = true; return Ok(()); }
        kill(w.pid);
        map.remove(p);
    }
    let mut cmd = Command::new(exe);
    match p {
        "codex" => { cmd.arg("app-server"); }
        "gemini" => { cmd.args(["--acp", "--approval-mode", "default"]); }
        "copilot" => { cmd.arg("--acp"); }
        _ => return Err("Assistant inconnu".into()),
    }
    let mut child = cmd.current_dir(&dir).creation_flags(NO_WINDOW).stdin(Stdio::piped())
        .stdout(Stdio::piped()).stderr(Stdio::null()).spawn().map_err(|e| e.to_string())?;
    let pid = child.id();
    let mut stdin = child.stdin.take().ok_or("Entrée CLI indisponible")?;
    let stdout = child.stdout.take().ok_or("Sortie CLI indisponible")?;
    let (tx, rx) = mpsc::channel();
    let reader = tx.clone();
    std::thread::spawn(move || {
        for line in BufReader::new(stdout).lines().map_while(Result::ok) {
            if let Ok(v) = serde_json::from_str(&line) {
                if reader.send(Input::Wire(v)).is_err() { break; }
            }
        }
        let _ = reader.send(Input::End);
    });
    let _ = tx.send(Input::Prompt(prompt));
    map.insert(p.to_string(), Worker { tx, pid, busy: true, dir: dir.clone(), stopped: false });
    let p = p.to_string();
    let app = app.clone();
    std::thread::spawn(move || {
        let result = run(&app, &p, &dir, pid, &rx, &mut stdin);
        drop(stdin);
        kill(pid);
        let _ = child.wait();
        let mut map = WORKERS.lock();
        if map.get(&p).is_some_and(|w| w.pid == pid) {
            let w = map.remove(&p).unwrap();
            if w.busy {
                ev(&app, &p, json!({"t":"done","stopped":w.stopped,"error":result.err().unwrap_or_else(||"Session CLI fermée. Vérifie l'installation et la connexion dans le terminal.".into())}));
            }
        }
    });
    Ok(())
}
fn write(out: &mut impl Write, acp: bool, mut v: Value) -> Result<(), String> {
    if acp { v["jsonrpc"] = json!("2.0"); }
    serde_json::to_writer(&mut *out, &v).map_err(|e| e.to_string())?;
    out.write_all(b"\n").and_then(|_| out.flush()).map_err(|e| e.to_string())
}
fn req(out: &mut impl Write, acp: bool, id: u64, method: &str, params: Value) -> Result<(), String> {
    write(out, acp, json!({"id":id,"method":method,"params":params}))
}
fn rpc_error(v: &Value) -> String {
    v["error"]["message"].as_str().unwrap_or("Erreur de la CLI").chars().take(500).collect()
}
fn finish(app: &AppHandle, p: &str, pid: u32, error: Option<String>, start: Instant) {
    if let Some(w) = WORKERS.lock().get_mut(p).filter(|w| w.pid == pid) {
        w.busy = false;
        ev(app,p,json!({"t":"done","error":error,"stopped":w.stopped,"ms":start.elapsed().as_millis() as u64}));
    }
}
fn approval_result(acp: bool, params: &Value, allow: bool) -> Value {
    if !acp { return json!({"decision": if allow {"accept"} else {"decline"}}); }
    let kind = if allow {"allow_once"} else {"reject_once"};
    let option = params["options"].as_array().into_iter().flatten().find(|x| x["kind"] == kind)
        .and_then(|x| x["optionId"].as_str());
    match option {
        Some(id) => json!({"outcome":{"outcome":"selected","optionId":id}}),
        None => json!({"outcome":{"outcome":"cancelled"}}),
    }
}
fn run(app: &AppHandle, p: &str, dir: &PathBuf, pid: u32, rx: &mpsc::Receiver<Input>, out: &mut impl Write) -> Result<(), String> {
    let acp = p != "codex";
    let mut pending = match rx.recv() { Ok(Input::Prompt(s)) => Some(s), _ => return Err("Session fermée".into()) };
    let mut session = String::new();
    let mut active = true;
    let mut started = Instant::now();
    let mut seq = 3u64;
    let mut request_id = 0u64;
    let mut approvals: HashMap<String,(Value,Value,Instant)> = HashMap::new();
    let mut next_approval = 0u64;
    req(out,acp,1,"initialize",if acp {
        json!({"protocolVersion":1,"clientCapabilities":{},"clientInfo":{"name":"lagon","version":"0.1.0"}})
    } else { json!({"clientInfo":{"name":"lagon","version":"0.1.0"}}) })?;
    loop {
        let input = match rx.recv_timeout(Duration::from_secs(1)) {
            Ok(x) => x,
            Err(mpsc::RecvTimeoutError::Disconnected) => return Err("Session fermée".into()),
            Err(mpsc::RecvTimeoutError::Timeout) => {
                let expired: Vec<_> = approvals.iter().filter(|(_, (_, _, at))| at.elapsed() > Duration::from_secs(120)).map(|(k,_)| k.clone()).collect();
                for k in expired {
                    if let Some((id, params, _)) = approvals.remove(&k) {
                        write(out,acp,json!({"id":id,"result":approval_result(acp,&params,false)}))?;
                        ev(app,p,json!({"t":"approval_closed","id":k}));
                    }
                }
                if active && started.elapsed() > Duration::from_secs(1800) { return Err("Temps maximum de réponse dépassé.".into()); }
                continue;
            }
        };
        match input {
            Input::End => return Err("La CLI s'est arrêtée. Vérifie sa version et ta connexion dans le terminal.".into()),
            Input::Prompt(s) => { pending = Some(s); active = true; started = Instant::now(); }
            Input::Decision(k, allow) => {
                if let Some((id, params, _)) = approvals.remove(&k) {
                    write(out,acp,json!({"id":id,"result":approval_result(acp,&params,allow)}))?;
                    ev(app,p,json!({"t":"approval_closed","id":k}));
                }
            }
            Input::Wire(v) => {
                let method = v["method"].as_str().unwrap_or("");
                let params = &v["params"];
                if !method.is_empty() && !v["id"].is_null() {
                    let is_approval = (acp && method == "session/request_permission") ||
                        (!acp && matches!(method,"item/commandExecution/requestApproval" | "item/fileChange/requestApproval"));
                    if is_approval && active {
                        next_approval += 1;
                        let k = format!("{pid}-{next_approval}");
                        // Display the complete request; if too large or unspecified, fail closed.
                        let detail = serde_json::to_string_pretty(params).unwrap_or_default();
                        let allow_once = !acp || params["options"].as_array().is_some_and(|opts| opts.iter().any(|o| o["kind"]=="allow_once"));
                        if detail.len() <= 24000 && allow_once && !params.is_null() {
                            approvals.insert(k.clone(), (v["id"].clone(), params.clone(), Instant::now()));
                            ev(app,p,json!({"t":"approval","id":k,"detail":detail,"name":method}));
                        } else {
                            write(out,acp,json!({"id":v["id"],"result":approval_result(acp,params,false)}))?;
                        }
                    } else {
                        // An unknown request must never be treated as permission.
                        write(out,acp,json!({"id":v["id"],"error":{"code":-32601,"message":"Unsupported client request"}}))?;
                    }
                } else if let Some(id) = v["id"].as_u64() {
                    if !v["error"].is_null() {
                        if id == 1 || id == 2 { return Err(rpc_error(&v)); }
                        if id == request_id && active {
                            approvals.clear(); active = false; finish(app,p,pid,Some(rpc_error(&v)),started);
                        }
                    } else if id == 1 {
                        if acp {
                            req(out,true,2,"session/new",json!({"cwd":dir,"mcpServers":[]}))?;
                        } else {
                            write(out,false,json!({"method":"initialized"}))?;
                            req(out,false,2,"thread/start",json!({"cwd":dir,"approvalPolicy":"on-request","sandbox":"workspace-write"}))?;
                        }
                    } else if id == 2 {
                        session = if acp { v["result"]["sessionId"].as_str() } else { v["result"]["thread"]["id"].as_str() }
                            .ok_or("Identifiant de session absent")?.to_string();
                        if let Some(m) = v["result"]["model"].as_str() { ev(app,p,json!({"t":"init","model":m})); }
                    } else if acp && active && id == request_id {
                        let reason = v["result"]["stopReason"].as_str().unwrap_or("");
                        approvals.clear(); active = false;
                        finish(app,p,pid, if matches!(reason,"refusal"|"cancelled") {Some(format!("Réponse interrompue : {reason}"))} else {None},started);
                    }
                } else if active {
                    if acp && method == "session/update" && params["sessionId"].as_str() == Some(session.as_str()) {
                        let u = &params["update"];
                        match u["sessionUpdate"].as_str() {
                            Some("agent_message_chunk") => if let Some(s) = u["content"]["text"].as_str() { ev(app,p,json!({"t":"text","s":s})); },
                            Some("tool_call") => ev(app,p,json!({"t":"tool","name":u["title"].as_str().unwrap_or("Outil"),"detail":u["kind"].as_str().unwrap_or("")})),
                            _ => {}
                        }
                    } else if !acp && params["threadId"].as_str() == Some(session.as_str()) {
                        match method {
                            "item/agentMessage/delta" => if let Some(s) = params["delta"].as_str() { ev(app,p,json!({"t":"text","s":s})); },
                            "item/started" if params["item"]["type"] != "agentMessage" => {
                                let item = &params["item"];
                                ev(app,p,json!({"t":"tool","name":item["type"].as_str().unwrap_or("Outil"),"detail":item["command"].as_str().unwrap_or("")}));
                            }
                            "turn/completed" => {
                                let error = if params["turn"]["status"] == "completed" {None} else {Some(params["turn"]["error"]["message"].as_str().unwrap_or("Tâche interrompue").to_string())};
                                approvals.clear(); active = false; finish(app,p,pid,error,started);
                            }
                            _ => {}
                        }
                    }
                }
            }
        }
        if !session.is_empty() {
            if let Some(prompt) = pending.take() {
                request_id = seq; seq += 1;
                req(out,acp,request_id,if acp {"session/prompt"} else {"turn/start"},if acp {
                    json!({"sessionId":session,"prompt":[{"type":"text","text":prompt}]})
                } else {
                    json!({"threadId":session,"input":[{"type":"text","text":prompt}]})
                })?;
            }
        }
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn only_once_approval() {
        let params = json!({"options":[{"kind":"allow_always","optionId":"always"},{"kind":"allow_once","optionId":"once"},{"kind":"reject_once","optionId":"no"}]});
        assert_eq!(approval_result(true,&params,true)["outcome"]["optionId"],"once");
        assert_eq!(approval_result(true,&params,false)["outcome"]["optionId"],"no");
        assert_eq!(approval_result(true,&json!({"options":[{"kind":"allow_always","optionId":"always"}]}),true)["outcome"]["outcome"],"cancelled");
        assert_eq!(approval_result(false,&json!({}),false)["decision"],"decline");
    }
}
