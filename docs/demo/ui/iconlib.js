// Banque d'icônes pour les boutons de lancement rapide : même style que celles de l'île
// (traits arrondis de 1,8, une forme principale légèrement teintée). Elles prennent la couleur choisie.
const _F = ' fill="currentColor" fill-opacity=".2"';
const ICONLIB = {
  home: ["Maison", `<path d="M4 11 12 4l8 7v8.5a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"${_F}/>`],
  globe: ["Web", `<circle cx="12" cy="12" r="8.5"${_F}/><path d="M3.5 12h17M12 3.5c2.4 2.5 3.4 5.4 3.4 8.5s-1 6-3.4 8.5c-2.4-2.5-3.4-5.4-3.4-8.5s1-6 3.4-8.5"/>`],
  mail: ["Mail", `<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"${_F}/><path d="m4 7.5 8 6 8-6"/>`],
  calendar: ["Agenda", `<rect x="4" y="5.5" width="16" height="15" rx="2.5"${_F}/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>`],
  folder: ["Dossier", `<path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h4l2 2.5h8a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18z"${_F}/>`],
  file: ["Document", `<path d="M7 3.5h6.5L19 9v10.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1z"${_F}/><path d="M13.5 3.5V9H19"/>`],
  code: ["Code", `<path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.5 5.5l-3 13"/>`],
  terminal: ["Terminal", `<rect x="3.5" y="5" width="17" height="14" rx="2.5"${_F}/><path d="m7.5 10 3 2.5-3 2.5M13 15h3.5"/>`],
  gamepad: ["Jeux", `<rect x="2.5" y="7" width="19" height="11" rx="5.5"${_F}/><path d="M7.5 10.5v4M5.5 12.5h4"/><path d="M15.5 11.5h.01M17.8 13.8h.01" stroke-width="2.8"/>`],
  camera: ["Photo", `<path d="M4.5 8h2.8l1.4-2.5h6.6L16.7 8h2.8A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-8A1.5 1.5 0 0 1 4.5 8z"${_F}/><circle cx="12" cy="13.2" r="3.3"/>`],
  video: ["Vidéo", `<rect x="3" y="6.5" width="12" height="11" rx="2.5"${_F}/><path d="m15 11 6-3.5v9L15 13z"/>`],
  play: ["Lecture", `<circle cx="12" cy="12" r="8.5"${_F}/><path d="M10.2 8.8v6.4l5.2-3.2z"/>`],
  note: ["Musique", `<path d="M9 17.5V6l9-2v11.5"/><circle cx="6.5" cy="17.5" r="2.5"${_F}/><circle cx="15.5" cy="15.5" r="2.5"${_F}/>`],
  headphones: ["Casque", `<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6.5" rx="1.5"${_F}/><rect x="17" y="14" width="4" height="6.5" rx="1.5"${_F}/>`],
  chat: ["Messages", `<path d="M5 5.5h14A1.5 1.5 0 0 1 20.5 7v8a1.5 1.5 0 0 1-1.5 1.5h-8L6.5 20v-3.5H5A1.5 1.5 0 0 1 3.5 15V7A1.5 1.5 0 0 1 5 5.5z"${_F}/>`],
  phone: ["Téléphone", `<rect x="7" y="3" width="10" height="18" rx="2.6"${_F}/><path d="M11 18h2"/>`],
  pin: ["Lieu", `<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 0 0-13 0c0 5.4 6.5 11 6.5 11z"${_F}/><circle cx="12" cy="10" r="2.3"/>`],
  cart: ["Panier", `<path d="M3.5 4.5h2.3l2 10h9.5l1.7-7H7"${_F}/><circle cx="9.5" cy="19" r="1.4"/><circle cx="16.5" cy="19" r="1.4"/>`],
  book: ["Livre", `<path d="M3.5 5.5A1.5 1.5 0 0 1 5 4h6.5v15.5H5a1.5 1.5 0 0 0-1.5 1.5z"${_F}/><path d="M20.5 5.5A1.5 1.5 0 0 0 19 4h-6.5v15.5H19a1.5 1.5 0 0 1 1.5 1.5z"/>`],
  pencil: ["Notes", `<path d="M4 20l1-4.5L16.5 4a1.8 1.8 0 0 1 2.5 0l1 1a1.8 1.8 0 0 1 0 2.5L8.5 19z"${_F}/><path d="m14.5 6 3.5 3.5"/>`],
  image: ["Image", `<rect x="3.5" y="5" width="17" height="14" rx="2.5"${_F}/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4.5 3.5 3 3-2.5 4.5 3.5"/>`],
  cloud: ["Cloud", `<path d="M7 18.5a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 9.5a4.5 4.5 0 0 1 .5 9z"${_F}/>`],
  lock: ["Sécurité", `<rect x="5" y="10.5" width="14" height="10" rx="2.5"${_F}/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>`],
  star: ["Favori", `<path d="m12 3.8 2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6 1-5.6-4-3.9 5.5-.8z"${_F}/>`],
  heart: ["Cœur", `<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"${_F}/>`],
  bolt: ["Éclair", `<path d="M13 3.5 5.5 13.5H11l-1 7 7.5-10H12z"${_F}/>`],
  chip: ["Système", `<rect x="6.5" y="6.5" width="11" height="11" rx="2"${_F}/><path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3"/>`],
  wifi: ["Réseau", `<path d="M3.5 9.5a12.5 12.5 0 0 1 17 0M6.5 12.8a8 8 0 0 1 11 0M9.5 16a3.5 3.5 0 0 1 5 0"/><path d="M12 19.5h.01" stroke-width="2.8"/>`],
  chart: ["Stats", `<path d="M4.5 4.5v15h15"/><path d="M8.5 15v-3.5M12.5 15V8M16.5 15v-5"/>`],
  briefcase: ["Travail", `<rect x="3.5" y="8" width="17" height="11.5" rx="2.5"${_F}/><path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8M3.5 13h17"/>`],
  link: ["Lien", `<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>`],
  cube: ["Boîte", `<path d="m12 3.5 8 4.2v8.6l-8 4.2-8-4.2V7.7z"${_F}/><path d="m4.5 8 7.5 4 7.5-4M12 12v8.5"/>`],
  shield: ["Protection", `<path d="M12 3.5 19 6v5.5c0 4.2-2.9 7.5-7 9-4.1-1.5-7-4.8-7-9V6z"${_F}/>`],
  monitor: ["Écran", `<rect x="3" y="5" width="18" height="12" rx="2.5"${_F}/><path d="M9 20.5h6M12 17v3.5"/>`],
  clock: ["Horloge", `<circle cx="12" cy="12" r="8.5"${_F}/><path d="M12 7.5V12l3 2"/>`],
};
function libIcon(key) {
  const d = ICONLIB[key];
  return d ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d[1]}</svg>` : "";
}
