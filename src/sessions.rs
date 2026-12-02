//! Suivi des sessions Claude Code ouvertes hors de l'île (terminal).
//! Les hooks de Claude Code (hooks/ile-hook.js) écrivent un petit fichier JSON par session dans
//! le dossier « sessions » de la configuration de l'île. On le relit régulièrement : aucun port réseau.

use serde::{Deserialize, Serialize};
use std::time::{Duration, SystemTime, UNIX_EPOCH};
use tauri::{AppHandle, Emitter};

/// Une session « terminé » disparaît après ce délai.
const DONE_MS: u64 = 10_000;
/// Une session sans nouvelle (terminal fermé brutalement, interruption) est oubliée.
const STALE_MS: u64 = 30 * 60 * 1000;

#[derive(Serialize, Deserialize, Clone, PartialEq)]
struct Session {
    id: String,
    state: String,
    #[serde(default)]
    project: String,
    /// dernière nouvelle, en millisecondes depuis 1970
    at: u64,
}

fn read_all() -> Vec<Session> {
    let now = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_millis() as u64).unwrap_or(0);
    let mut out = vec![];
    for entry in std::fs::read_dir(crate::config::dir().join("sessions")).into_iter().flatten().flatten() {
        let path = entry.path();
        if path.extension().and_then(|e| e.to_str()) != Some("json") {
            continue;
        }
        if entry.metadata().map(|m| m.len() > 4096).unwrap_or(true) {
            continue;
        }
        let Some(s) = std::fs::read_to_string(&path).ok().and_then(|t| serde_json::from_str::<Session>(&t).ok()) else {
            continue;
        };
        let age = now.saturating_sub(s.at);
        if age > STALE_MS {
            let _ = std::fs::remove_file(&path);
        } else if !(s.state == "termine" && age > DONE_MS) {
            out.push(s);
        }
    }
    out.sort_by(|a, b| a.id.cmp(&b.id));
    out
}

/// Demande d'autorisation de Claude Code, déposée par hooks/ile-permission.js et attendant ton clic.
#[derive(Serialize, Deserialize, Clone, PartialEq)]
struct Perm {
    id: String,
    #[serde(default)]
    session: String,
    #[serde(default)]
    project: String,
    tool: String,
    detail: String,
    at: u64,
    /// fin de l'attente du hook : ensuite Claude Code redemande dans le terminal
    until: u64,
}

fn now_ms() -> u64 {
    SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_millis() as u64).unwrap_or(0)
}

fn perm_dir() -> std::path::PathBuf {
    crate::config::dir().join("permissions")
}

fn read_perms() -> Vec<Perm> {
    let now = now_ms();
    let mut out = vec![];
    for entry in std::fs::read_dir(perm_dir()).into_iter().flatten().flatten() {
        let path = entry.path();
        if path.extension().and_then(|e| e.to_str()) != Some("json") || entry.metadata().map(|m| m.len() > 4096).unwrap_or(true) {
            continue;
        }
        let Some(p) = std::fs::read_to_string(&path).ok().and_then(|t| serde_json::from_str::<Perm>(&t).ok()) else { continue };
        if now > p.until || p.id.len() != 16 || !p.id.chars().all(|c| c.is_ascii_hexdigit()) {
            let _ = std::fs::remove_file(&path);
        } else {
            out.push(p);
        }
    }
    out.sort_by_key(|p| p.at);
    out
}

/// Ton clic dans l'île : « allow » ou « deny ». Sans clic, aucune réponse n'est jamais écrite.
#[tauri::command]
pub fn perm_answer(id: String, decision: String) -> Result<(), String> {
    if id.len() != 16 || !id.chars().all(|c| c.is_ascii_hexdigit()) || !matches!(decision.as_str(), "allow" | "deny") {
        return Err("demande invalide".into());
    }
    let dir = perm_dir();
    if !dir.join(format!("{id}.json")).exists() {
        return Err("Cette demande n'existe plus : Claude Code la redemande dans le terminal.".into());
    }
    let tmp = dir.join(format!("{id}.answer.tmp"));
    std::fs::write(&tmp, format!("{{\"decision\":\"{decision}\"}}")).map_err(|e| e.to_string())?;
    std::fs::rename(&tmp, dir.join(format!("{id}.answer"))).map_err(|e| e.to_string())
}

pub fn start(app: AppHandle) {
    std::thread::spawn(move || {
        let mut last: Vec<Session> = vec![];
        let mut last_perms: Vec<Perm> = vec![];
        let mut ticks = 0u32;
        loop {
            std::thread::sleep(Duration::from_millis(700));
            // « l'île est ouverte » : sans ce signal récent, le hook d'autorisation ne dit rien et le terminal décide
            let _ = std::fs::write(crate::config::dir().join("alive"), now_ms().to_string());
            let perms = read_perms();
            if perms != last_perms || (!perms.is_empty() && ticks % 3 == 0) {
                let _ = app.emit("permissions", &perms);
                last_perms = perms;
            }
            let list = read_all();
            ticks += 1;
            // renvoyé aussi toutes les ~5 s, au cas où l'interface n'écoutait pas encore
            if list != last || (!list.is_empty() && ticks % 7 == 0) {
                let _ = app.emit("sessions", &list);
                last = list;
            }
        }
    });
}
