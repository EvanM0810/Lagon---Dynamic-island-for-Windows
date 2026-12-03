/* Météo : conditions affichées par l'île et correspondance avec les codes de l'API Open-Meteo.
   Partagé par l'île (index.html) et les réglages (settings.html). */
window.LAGON_WX = [
  { key: "grand_soleil", label: "Grand soleil", desc: "Ciel dégagé, de jour", icon: "☀️" },
  { key: "soleil_couvert", label: "Soleil couvert", desc: "Éclaircies et passages nuageux", icon: "🌤️" },
  { key: "nuageux", label: "Nuageux", desc: "Ciel couvert ou brouillard", icon: "☁️" },
  { key: "pluie", label: "Pluie", desc: "Bruine, pluie et averses", icon: "🌧️" },
  { key: "orage", label: "Orage", desc: "Orages, avec ou sans grêle", icon: "⛈️" },
  { key: "vent", label: "Vent", desc: "Vent fort (40 km/h ou plus) sans pluie", icon: "💨" },
];
/* Code météo WMO d'Open-Meteo + vent (km/h) + jour/nuit -> clé d'animation (null = pas d'animation : neige, nuit dégagée…) */
window.wxKey = function (code, wind, isDay) {
  code = Number(code); wind = Number(wind) || 0;
  if (code >= 95) return "orage";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "pluie";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return null;
  if (wind >= 40) return "vent";
  if (code === 3 || code === 45 || code === 48) return "nuageux";
  if (code === 2) return isDay ? "soleil_couvert" : "nuageux";
  if (code === 0 || code === 1) return isDay ? "grand_soleil" : null;
  return null;
};
