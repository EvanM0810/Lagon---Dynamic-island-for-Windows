/* Widgets de l'accueil : noms et tailles autorisées (colonnes × lignes) sur la grille de 6 colonnes.
   Partagé entre l'île (rendu) et les réglages (mise en page). */
window.LAGON_WIDGETS = {
  game: { label: "Dernier jeu", sizes: [[6, 1]] },
  weather: { label: "Météo", sizes: [[3, 1], [6, 1], [6, 2]] },
  bitcoin: { label: "Bitcoin", sizes: [[3, 1], [6, 1]] },
  clocks: { label: "Horloges", sizes: [[3, 1], [6, 1]] },
};
window.LAGON_COLS = 6;
/* Place les widgets sans chevauchement : celui qu'on bouge (fixedKey) garde sa place, les autres remontent au plus haut possible. */
window.lagonLayout = function (tiles, fixedKey) {
  const hit = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  const fixed = tiles.filter((t) => t.k === fixedKey), placed = fixed.map((t) => ({ ...t }));
  tiles.filter((t) => t.k !== fixedKey).sort((a, b) => a.y - b.y || a.x - b.x).forEach((t) => {
    const n = { ...t }; n.y = 0;
    while (placed.some((p) => hit(n, p))) n.y++;
    placed.push(n);
  });
  return placed;
};
