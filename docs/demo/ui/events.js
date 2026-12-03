/* Événements de l'année (animations de fête de l'île). Partagé par l'île (index.html) et les réglages (settings.html).
   Animation jouée DANS l'île quand elle n'affiche que l'heure : l'heure s'efface, une colline monte avec deux décors,
   un personnage la traverse en sautant, puis tout redescend.
   sprites = [personnage qui traverse, décor gauche, décor droit] (emoji, sauf si art:"easter" : dessin maison) ;
   hill = [colline du fond, colline de devant]. */
(function () {
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const day = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  /* dimanche de Pâques (calcul de Meeus/Jones/Butcher) */
  function easter(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, mo - 1, da);
  }
  /* du jour (m1, d1) au jour (m2, d2) inclus, même à cheval sur le nouvel an ; mois de 1 à 12 */
  const between = (t, m1, d1, m2, d2) => {
    const md = (t.getMonth() + 1) * 100 + t.getDate(), a = m1 * 100 + d1, b = m2 * 100 + d2;
    return a <= b ? md >= a && md <= b : md >= a || md <= b;
  };
  window.LAGON_EVENTS = [
    { key: "paques", label: "Pâques", dates: "Du vendredi au lundi de Pâques", icon: "🐰", sprites: ["🐰", "🥚", "🐣"], hill: ["#229944", "#34C759"], art: "easter",
      when: (t) => { const p = day(easter(t.getFullYear())); return day(t) >= day(addDays(new Date(p), -2)) && day(t) <= day(addDays(new Date(p), 1)); } },
    { key: "noel", label: "Noël", dates: "20 → 26 décembre", icon: "🎄", sprites: ["🎅", "🎄", "🎁"], hill: ["#c3d3ea", "#f3f7ff"], when: (t) => between(t, 12, 20, 12, 26) },
    { key: "nouvelan", label: "Nouvel An", dates: "31 décembre → 2 janvier", icon: "🎆", sprites: ["🥂", "🎆", "🎉"], hill: ["#1b2554", "#3347a8"], when: (t) => between(t, 12, 31, 1, 2) },
    { key: "valentin", label: "Saint-Valentin", dates: "13 et 14 février", icon: "💘", sprites: ["💘", "🌹", "💕"], hill: ["#7a1f45", "#d23f79"], when: (t) => between(t, 2, 13, 2, 14) },
    { key: "poisson", label: "Poisson d'avril", dates: "1er avril", icon: "🐟", sprites: ["🐟", "🐠", "😜"], hill: ["#0b5170", "#1f9cc2"], when: (t) => between(t, 4, 1, 4, 1) },
    { key: "travail", label: "Fête du travail", dates: "1er mai", icon: "💐", sprites: ["💐", "🌿", "🌼"], hill: ["#229944", "#34C759"], when: (t) => between(t, 5, 1, 5, 1) },
    { key: "musique", label: "Fête de la musique", dates: "21 juin", icon: "🎶", sprites: ["🎸", "🎶", "🥁"], hill: ["#4a2373", "#a84fd1"], when: (t) => between(t, 6, 21, 6, 21) },
    { key: "fete", label: "Fête nationale", dates: "13 et 14 juillet", icon: "🎇", sprites: ["🇫🇷", "🎆", "🎇"], hill: ["#1c3a8c", "#e8ecf8"], when: (t) => between(t, 7, 13, 7, 14) },
    { key: "halloween", label: "Halloween", dates: "28 → 31 octobre", icon: "🎃", sprites: ["🎃", "👻", "🦇"], hill: ["#25133f", "#4b2a78"], when: (t) => between(t, 10, 28, 10, 31) },
  ];
  window.activeEvents = (t) => window.LAGON_EVENTS.filter((e) => e.when(t || new Date()));
})();
