// Ajoute les hooks de l'île à ~/.claude/settings.json sans toucher aux hooks existants.
//   node hooks/installer-hooks.js            installer
//   node hooks/installer-hooks.js --autorisations   installer + demandes d'autorisation dans l'île
//   node hooks/installer-hooks.js --retirer  désinstaller
const fs = require('fs');
const os = require('os');
const path = require('path');

const settingsDir = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude');
const file = path.join(settingsDir, 'settings.json');
const hookDir = path.join(os.homedir(), '.dynamicisland', 'hooks');
const script = path.join(hookDir, 'ile-hook.js').replace(/\\/g, '/');
const permScript = path.join(hookDir, 'ile-permission.js').replace(/\\/g, '/');

let settings = {};
const exists = fs.existsSync(file);
if (exists) {
  try {
    settings = JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''));
  } catch (e) {
    console.error('settings.json illisible, rien n\'a été modifié : ' + e.message);
    process.exit(1);
  }
}

const hooks = settings.hooks || {};
const ours = (h) => Array.isArray(h.args) && (h.args[0] === script || h.args[0] === permScript);
// on retire d'abord nos anciennes entrées (relancer le script ne crée pas de doublons)
for (const event of Object.keys(hooks)) {
  hooks[event] = hooks[event]
    .map((group) => {
      const kept = (group.hooks || []).filter((h) => !ours(h));
      return kept.length === (group.hooks || []).length ? group : kept.length ? { ...group, hooks: kept } : null;
    })
    .filter(Boolean);
  if (!hooks[event].length) delete hooks[event];
}

const remove = process.argv.includes('--retirer');
if (!remove) {
  fs.mkdirSync(hookDir, { recursive: true });
  fs.copyFileSync(path.join(__dirname, 'ile-hook.js'), script);
  fs.copyFileSync(path.join(__dirname, 'ile-permission.js'), permScript);
  const add = (event, state, matcher) => {
    const group = { hooks: [{ type: 'command', command: 'node', args: [script, state], timeout: 5 }] };
    if (matcher) group.matcher = matcher;
    (hooks[event] = hooks[event] || []).push(group);
  };
  add('UserPromptSubmit', 'travail');
  add('PostToolUse', 'travail');
  add('Notification', 'attente', 'permission_prompt|elicitation_dialog');
  add('Notification', 'termine', 'idle_prompt');
  add('Stop', 'termine');
  add('SessionEnd', 'fin');
  if (process.argv.includes('--autorisations')) {
    // optionnel : accepter / refuser les demandes d'autorisation depuis l'île (aucune réponse par défaut)
    (hooks.PermissionRequest = hooks.PermissionRequest || []).push({ hooks: [{ type: 'command', command: 'node', args: [permScript], timeout: 110 }] });
  }
}
settings.hooks = hooks;

fs.mkdirSync(settingsDir, { recursive: true });
if (exists) {
  const backup = file + '.avant-ile-' + Date.now();
  fs.copyFileSync(file, backup);
  console.log('Sauvegarde : ' + backup);
}
fs.writeFileSync(file, JSON.stringify(settings, null, 2) + '\n');
console.log((remove ? 'Hooks de l\'île retirés de ' : 'Hooks de l\'île installés dans ') + file);
