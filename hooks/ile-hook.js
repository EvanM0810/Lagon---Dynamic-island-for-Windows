// Appelé par les hooks de Claude Code : note l'état de la session pour WowIsland.
// N'enregistre que l'état, le nom du dossier du projet et l'heure (jamais le contenu des messages).
const fs = require('fs');
const os = require('os');
const path = require('path');

let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (d) => (input += d));
process.stdin.on('end', () => {
  try {
    const state = process.argv[2];
    const info = JSON.parse(input);
    const id = String(info.session_id || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 80);
    if (!id) return;
    const dir = path.join(os.homedir(), '.dynamicisland', 'sessions');
    const file = path.join(dir, id + '.json');
    if (state !== 'attente') {
      // la session avance (réponse donnée dans le terminal, fin de tour…) : ses demandes d'autorisation en attente n'ont plus lieu d'être
      const pdir = path.join(os.homedir(), '.dynamicisland', 'permissions');
      for (const f of fs.existsSync(pdir) ? fs.readdirSync(pdir) : []) {
        if (!f.endsWith('.json')) continue;
        try { if (JSON.parse(fs.readFileSync(path.join(pdir, f), 'utf8')).session === id) fs.rmSync(path.join(pdir, f), { force: true }); } catch {}
      }
    }
    if (state === 'fin') return fs.rmSync(file, { force: true });
    if (!['travail', 'attente', 'termine'].includes(state)) return;
    fs.mkdirSync(dir, { recursive: true });
    const tmp = file + '.' + process.pid + '.tmp';
    const project = path.basename(String(info.cwd || '')).slice(0, 60);
    fs.writeFileSync(tmp, JSON.stringify({ id, state, project, at: Date.now() }));
    fs.renameSync(tmp, file);
  } catch {
    // le suivi ne doit jamais gêner Claude Code
  }
});
