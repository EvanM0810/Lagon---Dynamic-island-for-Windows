/* Polices proposées pour l'heure de l'île. Partagé par l'île (index.html) et les réglages (settings.html).
   Le réglage enregistré est soit une clé ci-dessous, soit le nom libre d'une police installée sur le PC. */
window.CLOCK_FONTS = {
  "": ["Par défaut", '"Segoe UI Variable Display", "Segoe UI", sans-serif'],
  mono: ["Machine", '"Cascadia Mono", Consolas, monospace'],
  serif: ["Classique", 'Georgia, "Times New Roman", serif'],
  techno: ["Techno", 'Bahnschrift, "Segoe UI", sans-serif'],
  script: ["Écriture", '"Segoe Script", "Ink Free", cursive'],
  black: ["Épais", '"Segoe UI Black", "Arial Black", sans-serif'],
};
/* Valeur du réglage -> pile CSS ("" = police d'origine). Un nom libre est nettoyé (lettres, chiffres, espace . _ -). */
window.clockFontCss = function (v) {
  v = String(v || "");
  if (Object.prototype.hasOwnProperty.call(window.CLOCK_FONTS, v)) return v ? window.CLOCK_FONTS[v][1] : "";
  const n = v.replace(/[^\p{L}\p{N} ._-]/gu, "").trim().slice(0, 40);
  return n ? '"' + n + '", "Segoe UI", sans-serif' : "";
};
