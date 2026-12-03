/* Scènes SVG des animations de fête (dessinées en 210 x 58). Une scène par événement de events.js (clé = clé de l'événement).
   Les animations CSS correspondantes sont dans style.css (#island.evt-playing). Pâques a son propre dessin dans app.js. */
window.LAGON_SCENES = {

  /* === FETE : noel === */
  noel: `
    <svg class="scene-svg" viewBox="0 0 210 58" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g class="scene-root">
        <!-- Étoiles scintillantes -->
        <circle class="noel-star" cx="38" cy="12" r="1.6" fill="#fef08a"/>
        <circle class="noel-star" cx="112" cy="9" r="1.8" fill="#ffffff"/>
        <circle class="noel-star" cx="172" cy="14" r="1.5" fill="#fef08a"/>

        <!-- Flocons de neige doux -->
        <g class="noel-snow-1">
          <circle cx="56" cy="8" r="1.7" fill="#e0f2fe"/>
          <circle cx="145" cy="12" r="1.5" fill="#ffffff"/>
        </g>
        <g class="noel-snow-2">
          <circle cx="94" cy="6" r="1.5" fill="#ffffff"/>
          <circle cx="186" cy="10" r="1.7" fill="#e0f2fe"/>
        </g>

        <!-- Sol enneigé doux en bas -->
        <g class="noel-ground">
          <path d="M-4 58 V49 Q52 43 108 49 T214 48 V58 Z" fill="#bfdbfe"/>
          <path d="M-4 58 V52 Q64 47 132 52 T214 51 V58 Z" fill="#f8fafc"/>
        </g>

        <!-- Traîneau du Père Noël + Renne (traverse de gauche à droite) -->
        <g class="noel-sleigh-track">
          <g class="noel-sleigh-bob">
            <!-- Traînée d'étincelles dorées -->
            <circle class="noel-sparkle" cx="2" cy="28" r="2" fill="#facc15"/>
            <circle class="noel-sparkle" cx="10" cy="34" r="1.6" fill="#fde047"/>
            <circle class="noel-sparkle" cx="12" cy="22" r="1.5" fill="#ffffff"/>

            <!-- Sac de cadeaux -->
            <circle cx="24" cy="25" r="5.5" fill="#22c55e"/>
            <rect x="20" y="21" width="5" height="5" rx="1.2" fill="#38bdf8"/>

            <!-- Père Noël -->
            <circle cx="34" cy="20" r="4.5" fill="#fed7aa"/>
            <path d="M29.8 21.2 C30.5 25.5 37.5 25.5 38.2 21.2 Z" fill="#ffffff"/>
            <path d="M29.5 18 C30 13 36 12 39 16 L29.5 18 Z" fill="#ef4444"/>
            <circle cx="39.5" cy="15.5" r="2.1" fill="#ffffff"/>

            <!-- Corps du traîneau rouge -->
            <path d="M18 27 H43 C47 27 48 33 44 36 H22 C18 36 17 31 18 27 Z" fill="#dc2626"/>
            <!-- Patin doré -->
            <path d="M16 40 H45 C49 40 51 37 50 34" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M24 36 V40 M39 36 V40" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/>

            <!-- Rênes dorées -->
            <path d="M44 29 Q56 32 68 27" stroke="#facc15" stroke-width="2" stroke-linecap="round"/>

            <!-- Renne minimaliste marron + nez rouge lumineux -->
            <g transform="translate(65, 16)">
              <!-- Pattes -->
              <path d="M6 19 L3 25 M16 19 L19 25" stroke="#92400e" stroke-width="2.6" stroke-linecap="round"/>
              <!-- Corps -->
              <ellipse cx="11" cy="15" rx="8.5" ry="5" fill="#b45309"/>
              <!-- Tête & cou -->
              <circle cx="19" cy="9.5" r="4.5" fill="#b45309"/>
              <!-- Bois -->
              <path d="M18 5 L16 1 M18 5 L21 1.5" stroke="#fcd34d" stroke-width="2.2" stroke-linecap="round"/>
              <!-- Nez rouge brillant -->
              <circle cx="24" cy="10" r="2.2" fill="#ef4444"/>
            </g>
          </g>
        </g>
      </g>
    </svg>
  `,

  /* === FETE : fete_nationale === */
  fete: `
    <svg class="scene-svg" viewBox="0 0 210 58" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fnHorizon" x1="0" y1="36" x2="0" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#1e3a8a" stop-opacity="0"/>
          <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0.45"/>
        </linearGradient>
      </defs>
      <g class="scene-root">
        <!-- Halo bleu nuit discret à l'horizon -->
        <rect x="0" y="34" width="210" height="24" fill="url(#fnHorizon)"/>

        <!-- FEU 1 : Gauche (Bleu + Or) -->
        <line class="fw-rocket-1" x1="48" y1="24" x2="48" y2="33" stroke="#60a5fa" stroke-width="2.6" stroke-linecap="round"/>
        <g class="fw-burst-1">
          <path d="M48 11 V37 M35 24 H61" stroke="#3b82f6" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M39 15 L57 33 M57 15 L39 33" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="48" cy="24" r="3" fill="#ffffff"/>
        </g>

        <!-- FEU 2 : Droite (Rouge + Blanc) -->
        <line class="fw-rocket-2" x1="162" y1="22" x2="162" y2="31" stroke="#f87171" stroke-width="2.6" stroke-linecap="round"/>
        <g class="fw-burst-2">
          <path d="M162 9 V35 M149 22 H175" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M153 13 L171 31 M171 13 L153 31" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="162" cy="22" r="3" fill="#facc15"/>
        </g>

        <!-- FEU 3 : Centre (Grand bouquet Bleu / Blanc / Rouge / Or) -->
        <line class="fw-rocket-3" x1="105" y1="26" x2="105" y2="36" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
        <g class="fw-burst-3">
          <path d="M105 9 V43" stroke="#3b82f6" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M88 26 H122" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M93 14 L117 38 M117 14 L93 38" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="105" cy="26" r="4" fill="#facc15"/>
          <circle cx="96" cy="17" r="2" fill="#facc15"/>
          <circle cx="114" cy="17" r="2" fill="#facc15"/>
          <circle cx="96" cy="35" r="2" fill="#facc15"/>
          <circle cx="114" cy="35" r="2" fill="#facc15"/>
        </g>

        <!-- FEU 4 : Final Mi-droite (Or + Bleu) -->
        <line class="fw-rocket-4" x1="134" y1="19" x2="134" y2="28" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
        <g class="fw-burst-4">
          <path d="M134 9 V29 M124 19 H144" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M127 12 L141 26 M141 12 L127 26" stroke="#3b82f6" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="134" cy="19" r="2.6" fill="#ffffff"/>
        </g>
      </g>
    </svg>
  `,

  /* === FETE : halloween === */
  halloween: `
    <svg class="scene-svg" viewBox="0 0 210 58" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g class="scene-root">
        <!-- Bande de sol violet très sombre (ligne de sol à y=47) -->
        <rect x="0" y="47" width="210" height="11" fill="#2e1065"/>
        <line x1="0" y1="47" x2="210" y2="47" stroke="#581c87" stroke-width="2"/>

        <!-- Porte en bois cintrée tout à droite (x=176 à 202, posée à y=48) -->
        <g class="hw-door-group">
          <!-- Lueur ambre chaude quand la porte s'illumine -->
          <path class="hw-door-glow" d="M174 48 V22 C174 12 204 12 204 22 V48 Z" fill="#f59e0b" opacity="0"/>
          <!-- Cadre sombre -->
          <path d="M177 48 V24 C177 15 201 15 201 24 V48 Z" fill="#451a03" stroke="#92400e" stroke-width="2.2"/>
          <!-- Panneau de porte -->
          <path d="M180 48 V25 C180 18.5 198 18.5 198 25 V48 Z" fill="#78350f"/>
          <!-- Petite fenêtre lumineuse -->
          <rect x="186" y="24" width="6" height="6" rx="1.5" fill="#fbbf24" opacity="0.85"/>
          <!-- Poignée jaune vif -->
          <circle cx="184" cy="36" r="2.2" fill="#facc15"/>
        </g>

        <!-- Traits comiques "TOC TOC" -->
        <g class="hw-knock-1">
          <path d="M172 24 L166 20 M171 29 L164 29 M172 34 L166 38" stroke="#fef08a" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <g class="hw-knock-2">
          <path d="M172 24 L166 20 M171 29 L164 29 M172 34 L166 38" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
        </g>

        <!-- File de 3 petits monstres posés AU SOL (y=47) arrivant de la gauche -->
        <g class="hw-monsters-parade">
          <!-- Monstre 3 (arrière) : Petit fantôme blanc flottant près du sol -->
          <g transform="translate(26, 0)">
            <g class="hw-monster-float">
              <path d="M2 46 V34 C2 27.5 18 27.5 18 34 V46 L14.5 43 L10 46 L5.5 43 Z" fill="#f8fafc"/>
              <circle cx="8" cy="34.5" r="1.7" fill="#09090b"/>
              <circle cx="13.5" cy="34.5" r="1.7" fill="#09090b"/>
            </g>
          </g>

          <!-- Monstre 2 (milieu) : Petit Frankenstein vert (pieds à y=47) -->
          <g transform="translate(56, 0)">
            <g class="hw-monster-hop-2">
              <rect x="3" y="27" width="14" height="15" rx="3" fill="#4ade80"/>
              <path d="M3 31 H17" stroke="#18181b" stroke-width="3.5" stroke-linecap="round"/>
              <circle cx="8" cy="36" r="1.6" fill="#09090b"/>
              <circle cx="13.5" cy="36" r="1.6" fill="#09090b"/>
              <rect x="5" y="42" width="10" height="5" rx="2" fill="#4c1d95"/>
            </g>
          </g>

          <!-- Monstre 1 (tête de file) : Enfant citrouille orange (pieds à y=47) -->
          <g transform="translate(86, 0)">
            <g class="hw-monster-hop-1">
              <path d="M10 26 V29" stroke="#22c55e" stroke-width="2.6" stroke-linecap="round"/>
              <ellipse cx="10" cy="36" rx="8.5" ry="7" fill="#f97316"/>
              <circle cx="7.5" cy="35" r="1.5" fill="#fef08a"/>
              <circle cx="12.5" cy="35" r="1.5" fill="#fef08a"/>
              <path d="M7.5 38.8 Q10 40.5 12.5 38.8" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/>
              <rect x="6" y="42.5" width="8" height="4.5" rx="2" fill="#1e293b"/>
            </g>
          </g>
        </g>
      </g>
    </svg>
  `,

  /* === FETE : saint-valentin === */
  valentin: `
    <svg class="scene-svg" viewBox="0 0 210 58" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="svGlow" cx="105" cy="30" r="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ec4899" stop-opacity="0.62"/>
          <stop offset="60%" stop-color="#9d174d" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <g class="scene-root">
        <!-- Ambiance rose radiale romantique -->
        <rect x="0" y="0" width="210" height="58" fill="url(#svGlow)"/>
        <!-- Sol rose/magenta doux (ligne de sol à y=46) -->
        <path d="M-4 58 V46 Q105 43 214 46 V58 Z" fill="#9d174d"/>
        <path d="M-4 58 V49 Q105 46 214 49 V58 Z" fill="#db2777" opacity="0.7"/>

        <!-- Petits cœurs d'ambiance qui flottent doucement -->
        <g class="sv-bg-heart-1">
          <path d="M36 40 C36 40 31 36.5 31 33.5 C31 31.8 32.5 30.8 34 30.8 C35 30.8 35.6 31.4 36 32.2 C36.4 31.4 37 30.8 38 30.8 C39.5 30.8 41 31.8 41 33.5 C41 36.5 36 40 36 40 Z" fill="#f472b6"/>
        </g>
        <g class="sv-bg-heart-2">
          <path d="M174 42 C174 42 169 38.5 169 35.5 C169 33.8 170.5 32.8 172 32.8 C173 32.8 173.6 33.4 174 34.2 C174.4 33.4 175 32.8 176 32.8 C177.5 32.8 179 33.8 179 35.5 C179 38.5 174 42 174 42 Z" fill="#fda4af"/>
        </g>

        <!-- Personne de gauche (centrée en local à x=0, pieds à y=46, translateX -25px -> 92px) -->
        <g class="val-left-move">
          <g class="val-walk-bob">
            <circle cx="0" cy="28" r="5" fill="#fdf2f8"/>
            <path d="M-6 46 V38 C-6 34.5 6 34.5 6 38 V46 Z" fill="#fbcfe8"/>
          </g>
        </g>

        <!-- Personne de droite (centrée en local à x=0, pieds à y=46, translateX 235px -> 118px) -->
        <g class="val-right-move">
          <g class="val-walk-bob-r">
            <circle cx="0" cy="28" r="5" fill="#ffe4e6"/>
            <path d="M-6 46 V38 C-6 34.5 6 34.5 6 38 V46 Z" fill="#fb7185"/>
          </g>
        </g>

        <!-- Grand cœur central qui apparaît à la rencontre (x=105) -->
        <g class="sv-main-heart">
          <path d="M105 24 C105 24 94 17.5 94 11 C94 7.5 96.8 5 100 5 C102.2 5 103.8 6.3 105 8 C106.2 6.3 107.8 5 110 5 C113.2 5 116 7.5 116 11 C116 17.5 105 24 105 24 Z" fill="#f43f5e"/>
        </g>

        <!-- Petits cœurs étincelants autour -->
        <g class="sv-mini-hearts">
          <circle cx="88" cy="13" r="2.1" fill="#fde047"/>
          <circle cx="122" cy="13" r="2.1" fill="#fde047"/>
          <circle cx="105" cy="3" r="1.8" fill="#fbcfe8"/>
        </g>
      </g>
    </svg>
  `,

  /* === FETE : musique === */
  musique: `
    <svg class="scene-svg" viewBox="0 0 210 58" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g class="scene-root">
        <!-- Ligne de sol violette vibrante + petit égaliseur discret (sol à y=46) -->
        <rect x="0" y="46" width="210" height="12" fill="#3b0764"/>
        <line x1="0" y1="46" x2="210" y2="46" stroke="#a855f7" stroke-width="2.2"/>
        <g opacity="0.45">
          <rect class="fm-eq-bar" x="28" y="38" width="4" height="8" rx="1.5" fill="#38bdf8"/>
          <rect class="fm-eq-bar" x="36" y="34" width="4" height="12" rx="1.5" fill="#f472b6" style="animation-delay:0.15s"/>
          <rect class="fm-eq-bar" x="170" y="36" width="4" height="10" rx="1.5" fill="#facc15" style="animation-delay:0.1s"/>
          <rect class="fm-eq-bar" x="178" y="33" width="4" height="13" rx="1.5" fill="#4ade80" style="animation-delay:0.25s"/>
        </g>

        <!-- Fanfare / Orchestre de 3 musiciens défilant de gauche à droite (-115px à 235px) -->
        <g class="music-parade-track">
          <!-- Musicien 1 (arrière, x=0) : Guitariste (pieds à y=46) -->
          <g class="fm-march-3">
            <g class="fm-note-3">
              <path d="M12 18 V10 L17 9" stroke="#f472b6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="10" cy="18" r="2.4" fill="#f472b6"/>
            </g>
            <circle cx="10" cy="29" r="4.5" fill="#f8fafc"/>
            <path d="M5 46 V37 C5 34 15 34 15 37 V46 Z" fill="#a855f7"/>
            <ellipse cx="14" cy="40" rx="4.2" ry="3.2" fill="#f97316"/>
            <path d="M17 38 L24 33" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
          </g>

          <!-- Musicien 2 (milieu, x=36) : Trompettiste (pieds à y=46) -->
          <g class="fm-march-2">
            <g class="fm-note-2">
              <path d="M50 18 V10 L55 9" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="48" cy="18" r="2.4" fill="#38bdf8"/>
            </g>
            <circle cx="46" cy="29" r="4.5" fill="#f8fafc"/>
            <path d="M41 46 V37 C41 34 51 34 51 37 V46 Z" fill="#38bdf8"/>
            <path d="M50 31 H59 L63 28 V34 L59 31" fill="#facc15" stroke="#facc15" stroke-width="2" stroke-linejoin="round"/>
          </g>

          <!-- Musicien 3 (tête de cortège, x=72) : Tambour (pieds à y=46) -->
          <g class="fm-march-1">
            <g class="fm-note-1">
              <path d="M84 18 V10 L89 9" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="82" cy="18" r="2.4" fill="#4ade80"/>
            </g>
            <circle cx="82" cy="29" r="4.5" fill="#f8fafc"/>
            <path d="M77 46 V37 C77 34 87 34 87 37 V46 Z" fill="#f43f5e"/>
            <rect x="85" y="36" width="11" height="8" rx="2.5" fill="#facc15" stroke="#ffffff" stroke-width="2"/>
            <path d="M86 33 L90 36 M95 33 L91 36" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
          </g>
        </g>
      </g>
    </svg>
  `
};
