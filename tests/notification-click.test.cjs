// Exécuter avec : node --test tests/notification-click.test.cjs
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function setup({ failOpen = false } = {}) {
  const calls = [], alerts = [], listeners = {}, handlers = {};
  const S = { notifs: [], unread: 0, view: "mini", notifExpanded: new Set() };
  const ctx = vm.createContext({
    S, I: { gmail: "" },
    listen: (event, fn) => { listeners[event] = fn; },
    appColor: async () => null,
    invoke: async (name, args) => {
      calls.push({ name, args });
      if (failOpen && name === "open_notification") throw new Error("Non disponible");
    },
    pushTransient: (kind, data) => alerts.push(data),
    render() {},
    $: () => ({ addEventListener: (event, fn) => { handlers[event] = fn; } }),
  });
  const app = fs.readFileSync(path.join(__dirname, "../ui/app.js"), "utf8");
  const start = app.indexOf('listen("notification",');
  const end = app.indexOf("function updNotifBadge()", start);
  assert.ok(start >= 0 && end > start);
  vm.runInContext(app.slice(start, end), ctx);
  const click = (dataset) => handlers.click({
    target: { closest: () => ({ dataset }) },
    stopPropagation() {},
  });
  return { calls, alerts, listeners, S, click };
}

test("une notification Windows ouvre son expéditeur depuis le toast et le centre", async () => {
  const { calls, alerts, listeners, S, click } = setup();
  await listeners.notification({ payload: { id: 8, open_id: 29, app: "Teams", title: "Message" } });
  assert.equal(S.notifs.length, 1);
  await alerts[0].onClick();
  click({ nitem: String(S.notifs[0].uid) });
  assert.equal(calls.length, 2);
  assert.ok(calls.every(c => c.name === "open_notification" && c.args.id === 29));
  assert.equal(S.notifs.length, 1); // ouvrir ne supprime pas
});

test("une notification sans identifiant d'ouverture reste non cliquable", async () => {
  const { alerts, listeners, S } = setup();
  await listeners.notification({ payload: { id: 8, app: "Notification", title: "Message" } });
  assert.equal(alerts[0].onClick, undefined);
  assert.equal(S.notifs[0].onClick, undefined);
});

test("effacer ne déclenche pas l'ouverture", async () => {
  const { calls, listeners, S, click } = setup();
  await listeners.notification({ payload: { id: 8, open_id: 29, app: "Teams" } });
  click({ nrm: String(S.notifs[0].uid) });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].name, "clear_notifications");
  assert.equal(calls[0].args.ids[0], 8);
  assert.equal(S.notifs.length, 0);
});

test("une ouverture refusée affiche un message et conserve la notification", async () => {
  const { alerts, listeners, S } = setup({ failOpen: true });
  await listeners.notification({ payload: { id: 8, open_id: 29, app: "Teams" } });
  await alerts[0].onClick();
  assert.equal(alerts[1].title, "Ouverture impossible");
  assert.equal(S.notifs.length, 1);
});

test("Gmail conserve l'ouverture du bon compte depuis les deux vues", async () => {
  const { calls, alerts, listeners, S, click } = setup();
  listeners.mail({ payload: { account: "test@example.com", from: "Test", subject: "Objet" } });
  await alerts[0].onClick();
  click({ nitem: String(S.notifs[0].uid) });
  assert.equal(calls.length, 2);
  assert.ok(calls.every(c => c.name === "open_url" && c.args.url.includes("authuser=test%40example.com")));
});
