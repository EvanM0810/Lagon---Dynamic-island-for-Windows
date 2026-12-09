/* Faux backend Tauri pour la démo du site.
   L'interface chargée est la vraie (ui/ de Lagon) ; ici on ne simule que ce que Rust fournit :
   musique, notifications, mails, autorisations Claude Code, presse-papiers, réglages.
   Rien ne sort du navigateur. */
(function () {
  "use strict";
  var qs = new URLSearchParams(location.search);
  var LANG = qs.get("lang") === "en" ? "en" : "fr";
  try { localStorage.setItem("island-lang", LANG); } catch (e) {}
  var T = function (fr, en) { return LANG === "en" ? en : fr; };
  var IS_SETTINGS = /settings\.html/.test(location.pathname);

  var listeners = {};
  function listen(name, fn) { (listeners[name] = listeners[name] || []).push(fn); return Promise.resolve(function () {}); }
  function emit(name, payload) {
    (listeners[name] || []).forEach(function (f) { try { f({ payload: payload }); } catch (e) { console.error(e); } });
  }
  function post(msg) { try { parent.postMessage(Object.assign({ lagon: true }, msg), "*"); } catch (e) {} }
  function toast(fr, en) { post({ t: "toast", text: T(fr, en) }); }

  /* ---------- pochettes générées ---------- */
  function cover(c1, c2, c3) {
    var cv = document.createElement("canvas");
    cv.width = cv.height = 120;
    var g = cv.getContext("2d");
    var gr = g.createLinearGradient(0, 0, 120, 120);
    gr.addColorStop(0, c1); gr.addColorStop(0.6, c2); gr.addColorStop(1, c3);
    g.fillStyle = gr; g.fillRect(0, 0, 120, 120);
    g.fillStyle = "rgba(255,255,255,.18)"; g.beginPath(); g.arc(84, 40, 26, 0, 7); g.fill();
    g.fillStyle = "rgba(0,0,0,.18)"; g.fillRect(0, 84, 120, 36);
    return cv.toDataURL("image/png");
  }
  function icon(color, letter) {
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64'><rect width='64' height='64' rx='16' fill='" + color +
      "'/><text x='32' y='43' font-family='Segoe UI,Arial' font-size='32' font-weight='700' fill='#fff' text-anchor='middle'>" + letter + "</text></svg>";
    return "data:image/svg+xml;base64," + btoa(svg);
  }

  /* ---------- musique ---------- */
  var TRACKS = [
    { id: "spotify", app: "Spotify", title: T("Marée basse", "Low Tide"), artist: "Les Atolls", album: "Lagon", duration: 196, art: cover("#f79c59", "#c2456b", "#3b2a7a") },
    { id: "spotify", app: "Spotify", title: T("Sable chaud", "Warm Sand"), artist: "Les Atolls", album: "Lagon", duration: 224, art: cover("#4fd1c5", "#3b7f95", "#1b2a52") },
    { id: "spotify", app: "Spotify", title: T("Cap sur l'île", "Heading to the Island"), artist: "Nora Vega", album: "Archipel", duration: 181, art: cover("#ffbf80", "#f47c7c", "#5b2a86") }
  ];
  var ti = 0, playing = true, pos = 42, posAt = Date.now();
  function curPos() { return Math.min(TRACKS[ti].duration, pos + (playing ? (Date.now() - posAt) / 1000 : 0)); }
  function mediaPayload() {
    var t = TRACKS[ti];
    return [{ id: t.id, app: t.app, title: t.title, artist: t.artist, album: t.album, duration: t.duration,
              position: curPos(), playing: playing, art: t.art, shuffle: false, repeat: "off" }];
  }
  function pushMedia() { emit("media", mediaPayload()); }
  function setTrack(i) { ti = (i + TRACKS.length) % TRACKS.length; pos = 0; posAt = Date.now(); pushMedia(); }
  setInterval(function () { if (playing && curPos() >= TRACKS[ti].duration - 0.5) setTrack(ti + 1); }, 1000);

  /* ---------- presse-papiers ---------- */
  var clipSeq = 10;
  var clips = [
    { id: 1, kind: "text", text: "npm install --save lagon-ui", at: Date.now() - 90000, pinned: false },
    { id: 2, kind: "text", text: "https://lagon.evanm0810.com", at: Date.now() - 600000, pinned: true },
    { id: 3, kind: "text", text: T("Rendez-vous jeudi 14 h, salle B", "Meeting Thursday 2 pm, room B"), at: Date.now() - 1500000, pinned: false },
    { id: 4, kind: "text", text: "git commit -m \"Ajoute la démo\"", at: Date.now() - 2400000, pinned: false }
  ];
  function pushClips() { emit("clipboard", clips.slice()); }

  /* ---------- Claude Code ---------- */
  var permSeq = 0, session = null;
  function pushSessions() { emit("sessions", session ? [session] : []); }
  function setSession(state) { session = { id: "s1", state: state, project: "lagon-demo", at: Date.now() }; pushSessions(); }
  var pending = {};
  function askPermission() {
    var id = "perm" + (++permSeq);
    var detail = "npm install --save lagon-ui";
    pending[id] = detail;
    setSession("attente");
    post({ t: "term", cls: "ask", text: T("Claude demande : Bash — " + detail, "Claude asks: Bash — " + detail) });
    emit("permissions", [{ id: id, tool: "Bash", project: "lagon-demo", detail: detail, until: Date.now() + 120000 }]);
  }

  /* ---------- scénarios déclenchés par la page ---------- */
  var demo = {
    mail: function () {
      emit("mail", { account: "demo@exemple.com", from: "Camille Martin",
        subject: T("Rendu du projet de vendredi", "Friday project hand-in"), snippet: "" });
    },
    notif: function () {
      emit("notification", { app: "Discord", title: "Léa", body: T("T'as vu le nouveau site ?", "Did you see the new site?"),
        icon: icon("#5865f2", "D"), id: Date.now() });
    },
    code: function () { emit("secret", { code: "482913", from: "GitHub", source: "gmail" }); },
    perm: askPermission,
    music: function () { setTrack(ti + 1); },
    clip: function () {
      var samples = [T("Mot de passe wifi : lagon-2026", "Wifi password: lagon-2026"), "SELECT * FROM iles WHERE calme = 1;", "https://github.com/EvanM0810"];
      clips.unshift({ id: ++clipSeq, kind: "text", text: samples[clipSeq % samples.length], at: Date.now(), pinned: false });
      pushClips();
    }
  };
  /* ---------- scènes choisies par les onglets du site ----------
     S, setHover, dismiss, render et hoverTimer sont les variables globales de la vraie interface (ui/app.js). */
  var sceneT = null;
  function resetIsland() {
    if (typeof S === "undefined") return false;
    clearTimeout(hoverTimer);
    S.queue = [];
    if (S.current) dismiss();
    if (Object.keys(pending).length) { pending = {}; emit("permissions", []); }
    if (session) { session = null; pushSessions(); }
    setHover(false);
    return true;
  }
  var SCENES = {
    idle: function () {},
    music: function () {},
    launchers: function () { setHover(true); },
    notifs: demo.notif,
    code: demo.code,
    clip: function () { setHover(true); S.clipOpen = true; render(); },
    perm: askPermission
  };
  function playScene(name) {
    if (!SCENES[name] || !resetIsland()) return;
    clearTimeout(sceneT);
    // laisse l'île se refermer avant d'afficher la scène suivante
    sceneT = setTimeout(SCENES[name], 420);
  }
  window.addEventListener("message", function (e) {
    var d = e.data;
    if (d && d.lagonCmd && demo[d.lagonCmd]) demo[d.lagonCmd]();
    if (d && d.lagonScene) playScene(d.lagonScene);
  });

  /* ---------- réglages (pour settings.html) ---------- */
  var settings = {
    lang: LANG, launchers: [{ name: "VS Code", target: "code" }, { name: "Chrome", target: "chrome" }, { name: "Spotify", target: "spotify" }],
    tool_color: "", clock_font: "", clock_color: "", island_color: "", events: true, events_freq: "normal", events_off: [], bg: false, bg_media: "", bg_vignette: "none", bg_pos: "center", weather: false, weather_city: "", weather_lat: 0, weather_lon: 0, weather_freq: "normal", weather_off: [], home_cards: ["weather", "clocks"], home_clocks: ["America/New_York", "Asia/Tokyo"], accounts: ["demo@exemple.com"], hidden_tools: [], notif_blocklist: [], music_app: "spotify", music_custom: "",
    autostart: true, osd: true, show_timer: true, claude_dir: "", yt_cookies: ""
  };

  /* ---------- commandes Tauri ---------- */
  var RECTS = [];
  var bgData = "", bgRev = 0; // fond personnalisé de la démo : gardé en mémoire seulement
  var BG_MIME = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", mp4: "video/mp4", webm: "video/webm" };
  var handlers = {
    get_ui_config: function () {
      return { lang: LANG, hide_in_fullscreen: false, show_timer: true, music_app: "", tool_color: "", clock_font: settings.clock_font, clock_color: settings.clock_color, island_color: settings.island_color, events: settings.events, events_freq: settings.events_freq, events_off: settings.events_off, bg: !!bgData, bg_media: bgData ? "demo-bg" + bgRev : "", bg_vignette: settings.bg_vignette, bg_pos: settings.bg_pos, weather: settings.weather, weather_city: settings.weather_city, weather_lat: settings.weather_lat, weather_lon: settings.weather_lon, weather_freq: settings.weather_freq, weather_off: settings.weather_off, home_cards: settings.home_cards, home_clocks: settings.home_clocks, spotify: false, lyrics_compact: false, center_tools: settings.center_tools,
        launchers: settings.launchers, hidden_tools: ["region", "full", "volume", "grab", "music", "claude"] };
    },
    get_settings: function () { return settings; },
    save_background: function (a) {
      var ext = String(a.name || "").split(".").pop().toLowerCase();
      if (!BG_MIME[ext]) throw "Format non pris en charge (png, jpg, gif, webp, mp4 ou webm).";
      bgData = "data:" + BG_MIME[ext] + ";base64," + a.data; bgRev++;
      emit("settings-changed", null); return null;
    },
    clear_background: function () { bgData = ""; bgRev++; emit("settings-changed", null); return null; },
    get_background: function () { return bgData || null; },
    save_settings: function (a) {
      if (a && a.s) {
        settings = Object.assign(settings, a.s);
        // changement de langue depuis les réglages : la page entière suit (et le rechargement garde la nouvelle langue)
        if ((a.s.lang === "fr" || a.s.lang === "en") && a.s.lang !== LANG) {
          try { history.replaceState(null, "", "?lang=" + a.s.lang); } catch (e) {}
          post({ t: "lang", lang: a.s.lang });
        }
      }
      emit("settings-changed", null);
      return null;
    },
    gmail_status: function () { return [{ account: "demo@exemple.com", ok: true, message: "" }]; },
    set_island_rects: function (a) { RECTS = (a && a.rects) || []; post({ t: "rects", rects: RECTS }); return null; },
    clip_list: function () { return clips.slice(); },
    clip_copy: function () { toast("Copié dans le presse-papiers (démo)", "Copied to clipboard (demo)"); return null; },
    clip_pin: function (a) { clips.forEach(function (c) { if (c.id === a.id) c.pinned = !!a.on; }); pushClips(); return null; },
    clip_remove: function (a) { clips = clips.filter(function (c) { return c.id !== a.id; }); pushClips(); return null; },
    clip_clear: function () { clips = clips.filter(function (c) { return c.pinned; }); pushClips(); return null; },
    copy_text: function () { toast("Copié (démo)", "Copied (demo)"); return null; },
    media_control: function (a) {
      var act = a && a.action;
      if (act === "play_pause") { pos = curPos(); posAt = Date.now(); playing = !playing; pushMedia(); }
      else if (act === "next") setTrack(ti + 1);
      else if (act === "prev") { if (curPos() > 4) setTrack(ti); else setTrack(ti - 1); }
      return null;
    },
    media_seek: function (a) {
      var p = a && (a.position != null ? a.position : a.pos != null ? a.pos : a.seconds);
      if (typeof p === "number") { pos = Math.max(0, Math.min(TRACKS[ti].duration, p)); posAt = Date.now(); pushMedia(); }
      return null;
    },
    perm_answer: function (a) {
      var detail = pending[a.id] || "";
      delete pending[a.id];
      emit("permissions", []);
      var ok = a.decision === "allow";
      post({ t: "term", cls: ok ? "ok" : "no", text: ok ? T("✓ Autorisé : ", "✓ Allowed: ") + detail : T("✗ Refusé : ", "✗ Denied: ") + detail });
      if (ok) {
        setSession("travail");
        setTimeout(function () { post({ t: "term", cls: "out", text: T("added 1 package in 2s", "added 1 package in 2s") }); }, 700);
        setTimeout(function () { setSession("termine"); post({ t: "term", cls: "done", text: T("● Terminé.", "● Done.") }); }, 2600);
        setTimeout(function () { session = null; pushSessions(); }, 9000);
      } else {
        setSession("termine");
        setTimeout(function () { session = null; pushSessions(); }, 6000);
      }
      return null;
    },
    open_settings: function () { toast("Les réglages s'ouvrent dans l'application (pas dans la démo)", "Settings open in the app (not in the demo)"); return null; },
    open_url: function (a) { toast("Ouverture de " + (a && a.url) + " (démo)", "Opening " + (a && a.url) + " (demo)"); return null; },
    open_launcher: function (a) {
      var l = settings.launchers[(a && a.index) || 0];
      toast("Ouverture de " + (l ? l.name : "l'appli") + " (démo)", "Opening " + (l ? l.name : "the app") + " (demo)");
      return null;
    },
    open_spotify: function () { toast("Ouverture de Spotify (démo)", "Opening Spotify (demo)"); return null; },
    open_music_app: function () { toast("Ouverture de ta musique (démo)", "Opening your music (demo)"); return null; },
    open_notification_settings: function () { toast("Réglages Windows (démo)", "Windows settings (demo)"); return null; },
    update_pending: function () { return { version: "démo", update: null }; },
    discord_state: function () { return null; },
    spotify_state: function () { return null; },
    iphone_diag: function () { return null; },
    phone_device: function () { return null; },
    music_volume: function () { return 0.6; }
  };
  function invoke(name, args) {
    var h = handlers[name];
    if (h) { try { return Promise.resolve(h(args || {})); } catch (e) { return Promise.reject(String(e)); } }
    return Promise.resolve(null);
  }
  // emit : depuis la fenêtre des réglages, le message est transmis à l'île par la page parente
  function emitOut(name, payload) { if (IS_SETTINGS) { post({ t: "evt", name: name, payload: payload }); } else { emit(name, payload); } return Promise.resolve(); }
  window.__TAURI__ = { demo: true, core: { invoke: invoke }, event: { listen: listen, emit: emitOut } };

  /* ---------- survol : à la place de Rust (hit-test sur les zones de l'île) ---------- */
  function inRects(x, y) {
    for (var i = 0; i < RECTS.length; i++) {
      var r = RECTS[i];
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return true;
    }
    return false;
  }
  var wasIn = false;
  document.addEventListener("mousemove", function (e) {
    var inside = inRects(e.clientX, e.clientY);
    if (inside !== wasIn) { wasIn = inside; emit("hover", inside); }
    if (!inside) post({ t: "leave" });
  }, true);
  document.addEventListener("mouseleave", function () { if (wasIn) { wasIn = false; emit("hover", false); } post({ t: "leave" }); });
  // le parent (qui fait le hit-test quand l'iframe laisse passer les clics) peut aussi imposer l'état
  window.addEventListener("message", function (e) {
    var d = e.data;
    if (d && d.lagonHover != null && d.lagonHover !== wasIn) { wasIn = !!d.lagonHover; emit("hover", wasIn); }
    if (d && d.lagonEvt) emit(d.lagonEvt.name, d.lagonEvt.payload);
  });

  if (IS_SETTINGS) {
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") post({ t: "closeSettings" }); });
  }
  if (!IS_SETTINGS) {
    window.addEventListener("load", function () {
      setTimeout(function () { pushMedia(); pushClips(); }, 400);
    });
  }
})();
