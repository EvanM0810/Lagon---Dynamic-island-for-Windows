// Hook PermissionRequest de Claude Code : affiche la demande d'autorisation dans l'île Lagon.
// Règle de sécurité : on ne répond « autoriser » ou « refuser » que si TU as cliqué dans l'île.
// Dans tous les autres cas (île fermée, trop long, pas de réponse, erreur), on ne répond rien
// et Claude Code affiche sa demande habituelle dans le terminal.
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');

const base = path.join(os.homedir(), '.dynamicisland');
const dir = path.join(base, 'permissions');
const WAIT_MS = 100000; // doit rester inférieur au « timeout » de settings.json
const MAX_DETAIL = 240; // au-delà (ou plus de 4 lignes), on laisse le terminal : on n'autorise pas ce qu'on ne peut pas lire en entier
const MAX_LINES = 4;
const SKIP = new Set(['AskUserQuestion', 'ExitPlanMode']); // ces demandes attendent TA réponse dans le terminal

const clean = (...files) => files.forEach((f) => { try { fs.rmSync(f, { force: true }); } catch {} });
const alive = () => { try { return Date.now() - fs.statSync(path.join(base, 'alive')).mtimeMs < 8000; } catch { return false; } };

function detailOf(tool, input) {
  const i = input || {};
  const one = (v) => (typeof v === 'string' ? v : JSON.stringify(v));
  if (tool === 'Bash' || tool === 'Monitor') return one(i.command);
  if (['Edit', 'MultiEdit', 'Write', 'NotebookEdit', 'Read'].includes(tool)) return one(i.file_path || i.notebook_path);
  if (tool === 'WebFetch') return one(i.url);
  if (tool === 'WebSearch') return one(i.query);
  if (tool === 'Glob' || tool === 'Grep') return one(i.pattern) + (i.path ? ' — ' + i.path : '');
  return JSON.stringify(i); // outils MCP, etc. : toute l'entrée
}

function main() {
  const info = JSON.parse(fs.readFileSync(0, 'utf8'));
  const tool = String(info.tool_name || '');
  if (!tool || SKIP.has(tool) || !alive()) return;
  const detail = detailOf(tool, info.tool_input);
  if (typeof detail !== 'string' || !detail || detail.length > MAX_DETAIL || detail.split('\n').length > MAX_LINES) return;

  const id = crypto.randomBytes(8).toString('hex');
  const session = String(info.session_id || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 80);
  const req = path.join(dir, id + '.json');
  const ans = path.join(dir, id + '.answer');
  fs.mkdirSync(dir, { recursive: true });
  const at = Date.now();
  fs.writeFileSync(req + '.tmp', JSON.stringify({ id, session, project: path.basename(String(info.cwd || '')).slice(0, 60), tool: tool.slice(0, 80), detail, at, until: at + WAIT_MS }));
  fs.renameSync(req + '.tmp', req);

  const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
  while (Date.now() - at < WAIT_MS) {
    sleep(200);
    if (fs.existsSync(ans)) {
      let d = '';
      try { d = JSON.parse(fs.readFileSync(ans, 'utf8')).decision; } catch {}
      clean(req, ans);
      if (d === 'allow') out({ behavior: 'allow' });
      else if (d === 'deny') out({ behavior: 'deny', message: "Refusé depuis l'île Lagon.", interrupt: false });
      return;
    }
    // demande retirée (réponse donnée dans le terminal) ou île fermée : on s'efface sans rien décider
    if (!fs.existsSync(req) || !alive()) break;
  }
  clean(req, ans);
}
function out(decision) {
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PermissionRequest', decision } }));
}
try { main(); } catch { /* en cas de doute, aucune réponse : le terminal décide */ }
