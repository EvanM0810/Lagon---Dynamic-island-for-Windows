/* Événements de l'année (animations de fête de l'île). Partagé par l'île (index.html) et les réglages (settings.html).
   sprites = [centre, gauche, droite] : sortent de l'île ; fall = ce qui tombe doucement autour. */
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
    { key: "paques", label: "Pâques", dates: "Du vendredi au lundi de Pâques", icon: "🐰", sprites: ["🐰", "🥚", "🐣"], fall: ["🥚", "🌷"],
      when: (t) => { const p = day(easter(t.getFullYear())); return day(t) >= day(addDays(new Date(p), -2)) && day(t) <= day(addDays(new Date(p), 1)); } },
    { key: "noel", label: "Noël", dates: "20 → 26 décembre", icon: "🎄", sprites: ["🎅", "🎄", "🎁"], fall: ["❄️"], when: (t) => between(t, 12, 20, 12, 26) },
    { key: "nouvelan", label: "Nouvel An", dates: "31 décembre → 2 janvier", icon: "🎆", sprites: ["🥂", "🎆", "🎉"], fall: ["🎊", "✨"], when: (t) => between(t, 12, 31, 1, 2) },
    { key: "valentin", label: "Saint-Valentin", dates: "13 et 14 février", icon: "💘", sprites: ["💘", "🌹", "💕"], fall: ["❤️"], when: (t) => between(t, 2, 13, 2, 14) },
    { key: "poisson", label: "Poisson d'avril", dates: "1er avril", icon: "🐟", sprites: ["🐟", "🐠", "😜"], fall: ["💧"], when: (t) => between(t, 4, 1, 4, 1) },
    { key: "travail", label: "Fête du travail", dates: "1er mai", icon: "💐", sprites: ["💐", "🌿", "🌼"], fall: ["🌼"], when: (t) => between(t, 5, 1, 5, 1) },
    { key: "musique", label: "Fête de la musique", dates: "21 juin", icon: "🎶", sprites: ["🎸", "🎶", "🥁"], fall: ["🎵"], when: (t) => between(t, 6, 21, 6, 21) },
    { key: "fete", label: "Fête nationale", dates: "13 et 14 juillet", icon: "🎇", sprites: ["🇫🇷", "🎆", "🎇"], fall: ["✨"], when: (t) => between(t, 7, 13, 7, 14) },
    { key: "halloween", label: "Halloween", dates: "28 → 31 octobre", icon: "🎃", sprites: ["🎃", "👻", "🦇"], fall: ["🦇"], when: (t) => between(t, 10, 28, 10, 31) },
  ];
  window.activeEvents = (t) => window.LAGON_EVENTS.filter((e) => e.when(t || new Date()));
})();
