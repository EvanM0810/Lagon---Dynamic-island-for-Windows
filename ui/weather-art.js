/* Scènes SVG des animations météo (dessinées en 210 x 58, comme events-art.js). Une scène par condition de weather.js.
   Les animations CSS correspondantes sont dans style.css (#island.evt-playing). */
window.LAGON_WEATHER_SCENES = {

  /* === METEO : grand_soleil === */
  grand_soleil: `
    <svg class="scene-svg" viewBox="0 0 210 58" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="gsSkyGlow" cx="105" cy="29" r="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.55"/>
          <stop offset="55%" stop-color="#0284c7" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <g class="scene-root">
        <!-- Halo chaud bleu/doré -->
        <rect x="0" y="0" width="210" height="58" fill="url(#gsSkyGlow)"/>

        <!-- Petits éclats de lumière sur les côtés -->
        <g class="gs-sparkle-1">
          <circle cx="48" cy="22" r="2.2" fill="#fef08a"/>
          <circle cx="62" cy="40" r="1.6" fill="#fde047"/>
        </g>
        <g class="gs-sparkle-2">
          <circle cx="162" cy="20" r="2.2" fill="#fef08a"/>
          <circle cx="148" cy="39" r="1.6" fill="#fde047"/>
        </g>

        <!-- Soleil principal au centre -->
        <g class="gs-sun-enter">
          <!-- Halo pulsant -->
          <circle class="gs-sun-halo" cx="105" cy="29" r="22" fill="#facc15" opacity="0.25"/>
          <!-- 8 rayons épais et arrondis en rotation -->
          <g class="gs-sun-rays">
            <line x1="105" y1="6" x2="105" y2="12" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
            <line x1="105" y1="46" x2="105" y2="52" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
            <line x1="82" y1="29" x2="88" y2="29" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
            <line x1="122" y1="29" x2="128" y2="29" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
            <line x1="89" y1="13" x2="93" y2="17" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
            <line x1="117" y1="41" x2="121" y2="45" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
            <line x1="121" y1="13" x2="117" y2="17" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
            <line x1="93" y1="41" x2="89" y2="45" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
          </g>
          <!-- Disque solaire -->
          <circle cx="105" cy="29" r="12.5" fill="#facc15"/>
          <circle cx="105" cy="29" r="9" fill="#fef08a"/>
        </g>
      </g>
    </svg>
  `,

  /* === METEO : soleil_couvert === */
  soleil_couvert: `
    <svg class="scene-svg" viewBox="0 0 210 58" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="scGlow" cx="95" cy="24" r="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35"/>
          <stop offset="65%" stop-color="#0369a1" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <g class="scene-root">
        <!-- Halo ciel clair discret -->
        <rect x="0" y="0" width="210" height="58" fill="url(#scGlow)"/>

        <!-- Petit nuage d'arrière-plan à droite -->
        <g class="sc-cloud-back">
          <path d="M148 31 H176 C180 31 182 28 182 25 C182 22 179.5 19.5 176.5 19.5 C175.5 15.5 171.5 13 167 13 C162 13 158 16.5 157.5 21 C154 21 151.5 23.2 151.5 26 C151.5 28.8 153.8 31 148 31 Z" fill="#94a3b8" opacity="0.6"/>
        </g>

        <!-- Soleil qui dépasse au-dessus du nuage -->
        <g class="sc-sun-bob">
          <g class="sc-sun-rays">
            <line x1="92" y1="6" x2="92" y2="11" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
            <line x1="92" y1="37" x2="92" y2="42" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
            <line x1="74" y1="24" x2="79" y2="24" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
            <line x1="105" y1="24" x2="110" y2="24" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
            <line x1="79" y1="11" x2="82.5" y2="14.5" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
            <line x1="101.5" y1="33.5" x2="105" y2="37" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
            <line x1="105" y1="11" x2="101.5" y2="14.5" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
            <line x1="82.5" y1="33.5" x2="79" y2="37" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
          </g>
          <circle cx="92" cy="24" r="10.5" fill="#facc15"/>
          <circle cx="92" cy="24" r="7.5" fill="#fef08a"/>
        </g>

        <!-- Gros nuage blanc au premier plan qui voile partiellement le soleil -->
        <g class="sc-cloud-front">
          <path d="M84 46 H134 C140.5 46 145 41.5 145 36 C145 31 141 26.8 136 26.2 C134 19.5 127.8 15 120.5 15 C112.5 15 106 20.5 104.8 27.8 C103 27 101 26.5 98.8 26.5 C92.5 26.5 87.5 31 87.5 36.8 C83 37.5 80 40.5 80 43.2 C80 45 81.8 46 84 46 Z" fill="#f8fafc"/>
          <path d="M84 46 H134 C139.5 46 143.8 42.5 144.6 38 C140 41.5 135 42.5 128 42.5 H88 C84 42.5 81.2 43.8 80.5 44.8 C81.3 45.6 82.5 46 84 46 Z" fill="#cbd5e1"/>
        </g>
      </g>
    </svg>
  `,

  /* === METEO : nuageux === */
  nuageux: `
    <svg class="scene-svg" viewBox="0 0 210 58" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="nuSky" x1="0" y1="0" x2="0" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#334155" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0.15"/>
        </linearGradient>
      </defs>
      <g class="scene-root">
        <!-- Fond ciel gris-bleu -->
        <rect x="0" y="0" width="210" height="58" fill="url(#nuSky)"/>

        <!-- Nuage 1 : Arrière-plan sombre (gauche) -->
        <g class="nu-cloud-1">
          <path d="M24 38 H74 C79.5 38 83.5 34.2 83.5 29.5 C83.5 25 80 21.5 75.5 21 C73.5 15.2 68 11.5 61.5 11.5 C54.5 11.5 48.8 16.5 48 23 C43.5 23 39.8 26.2 39.8 30.2 C35.5 30.8 32.5 33.5 32.5 36 C32.5 37.2 28 38 24 38 Z" fill="#475569"/>
        </g>

        <!-- Nuage 2 : Plan intermédiaire (droite) -->
        <g class="nu-cloud-2">
          <path d="M124 36 H178 C184 36 188 32 188 27 C188 22.2 184.2 18.5 179.5 18 C177.2 12 171.2 8 164.2 8 C156.5 8 150.2 13.5 149.2 20.5 C144.2 20.5 140 24 140 28.5 C135.2 29 132 31.8 132 34.2 C132 35.5 128 36 124 36 Z" fill="#94a3b8"/>
        </g>

        <!-- Nuage 3 : Premier plan clair (centre) -->
        <g class="nu-cloud-3">
          <path d="M68 48 H134 C141.5 48 147 42.8 147 36.2 C147 30 142.2 25 136 24.5 C133.5 17 126.2 12 117.8 12 C108.5 12 100.8 18.5 99.5 27 C97.5 26.2 95 25.8 92.5 25.8 C85.2 25.8 79.5 31 79.5 37.5 C74 38.2 70 41.5 70 44.8 C70 46.8 66 48 68 48 Z" fill="#e2e8f0"/>
          <path d="M71 48 H134 C140.5 48 145.5 44 146.5 39 C141.5 43 135 44.2 127 44.2 H78 C73.5 44.2 70.8 45.5 70.2 46.8 C70.5 47.6 70.8 48 71 48 Z" fill="#cbd5e1"/>
        </g>
      </g>
    </svg>
  `,

  /* === METEO : pluie === */
  pluie: `
    <svg class="scene-svg" viewBox="0 0 210 58" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="plSky" x1="0" y1="0" x2="0" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#1e293b" stop-opacity="0.65"/>
          <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0.18"/>
        </linearGradient>
      </defs>
      <g class="scene-root">
        <!-- Ambiance pluvieuse -->
        <rect x="0" y="0" width="210" height="58" fill="url(#plSky)"/>

        <!-- Petites ondes de gouttes au sol -->
        <ellipse class="pl-ripple-1" cx="68" cy="52" rx="8" ry="2" stroke="#38bdf8" stroke-width="1.8" opacity="0"/>
        <ellipse class="pl-ripple-2" cx="136" cy="52" rx="9" ry="2" stroke="#7dd3fc" stroke-width="1.8" opacity="0"/>

        <!-- Gouttes de pluie en 3 vagues décalées -->
        <g class="pl-drops-1">
          <line x1="58" y1="28" x2="55" y2="36" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="102" y1="26" x2="99" y2="34" stroke="#7dd3fc" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="146" y1="28" x2="143" y2="36" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <g class="pl-drops-2">
          <line x1="74" y1="26" x2="71" y2="34" stroke="#7dd3fc" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="118" y1="28" x2="115" y2="36" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="160" y1="26" x2="157" y2="34" stroke="#7dd3fc" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <g class="pl-drops-3">
          <line x1="88" y1="28" x2="85" y2="36" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="132" y1="26" x2="129" y2="34" stroke="#7dd3fc" stroke-width="2.4" stroke-linecap="round"/>
        </g>

        <!-- Nuages de pluie en haut -->
        <g class="pl-cloud-bob">
          <!-- Nuage arrière droit -->
          <path d="M116 28 H164 C169 28 173 24.5 173 20 C173 16 170 12.8 166 12.2 C164 7.5 159 4.5 153 4.5 C146.5 4.5 141.5 9 140.5 15 C136 15 132.5 18 132.5 21.8 C128 22.2 125 24.5 125 26.5 C125 27.5 121 28 116 28 Z" fill="#64748b"/>
          <!-- Nuage principal centre-gauche -->
          <path d="M48 30 H126 C133 30 138 25.5 138 19.8 C138 14.5 133.5 10.2 128 9.8 C125.5 4.5 119.5 1.5 112.5 1.5 C105 1.5 98.8 6.2 97.5 12.8 C94.8 11.2 91.5 10.5 88 10.5 C80.5 10.5 74.5 15.8 74 22.5 C69.2 22.8 65.5 25.5 65.5 28 C65.5 29.2 58 30 48 30 Z" fill="#94a3b8"/>
        </g>
      </g>
    </svg>
  `,

  /* === METEO : orage === */
  orage: `
    <svg class="scene-svg" viewBox="0 0 210 58" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="orSky" x1="0" y1="0" x2="0" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#312e81" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0.2"/>
        </linearGradient>
      </defs>
      <g class="scene-root">
        <!-- Ambiance électrique sombre -->
        <rect x="0" y="0" width="210" height="58" fill="url(#orSky)"/>

        <!-- Flash lumineux dans le ciel lors des éclairs -->
        <rect class="or-flash" x="0" y="0" width="210" height="58" fill="#fef08a" opacity="0"/>

        <!-- Pluie battante en diagonale -->
        <g class="or-rain-1">
          <line x1="56" y1="26" x2="50" y2="36" stroke="#60a5fa" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="154" y1="26" x2="148" y2="36" stroke="#60a5fa" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="84" y1="28" x2="78" y2="38" stroke="#93c5fd" stroke-width="2.2" stroke-linecap="round"/>
        </g>
        <g class="or-rain-2">
          <line x1="70" y1="26" x2="64" y2="36" stroke="#93c5fd" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="138" y1="26" x2="132" y2="36" stroke="#60a5fa" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="168" y1="28" x2="162" y2="38" stroke="#93c5fd" stroke-width="2.2" stroke-linecap="round"/>
        </g>

        <!-- Éclair 1 (principal au centre) -->
        <g class="or-bolt-1" opacity="0">
          <path d="M108 24 L98 38 H106 L100 53 L116 35 H108 L113 24 Z" fill="#facc15"/>
          <path d="M108 26 L101 37 H107 L103 49 L113 36 H107 L111 26 Z" fill="#fef9c3"/>
        </g>

        <!-- Éclair 2 (secondaire légèrement à droite) -->
        <g class="or-bolt-2" opacity="0">
          <path d="M126 24 L117 37 H124 L119 52 L134 35 H127 L131 24 Z" fill="#facc15"/>
          <path d="M126 26 L120 36 H125 L121 48 L131 36 H126 L129 26 Z" fill="#fef9c3"/>
        </g>

        <!-- Gros nuages d'orage sombres -->
        <g class="or-cloud-shake">
          <path d="M112 28 H168 C173.5 28 178 24.2 178 19.5 C178 15 174.5 11.5 170 11 C167.8 6.2 162.5 3.5 156.5 3.5 C150 3.5 144.5 8 143.5 14 C138.8 14 135 17.2 135 21.2 C130 21.8 126.5 24.2 126.5 26.5 C126.5 27.5 118 28 112 28 Z" fill="#334155"/>
          <path d="M44 29 H132 C139 29 144.5 24.5 144.5 18.8 C144.5 13.5 140 9.2 134 8.8 C131.5 3.8 125.5 1 118.5 1 C110.5 1 104 5.8 102.8 12.2 C99.8 10.5 96.2 9.8 92.5 9.8 C84.8 9.8 78.5 15 78 21.8 C73 22.2 69 25 69 27.5 C69 28.5 55 29 44 29 Z" fill="#475569"/>
        </g>
      </g>
    </svg>
  `,

  /* === METEO : vent === */
  vent: `
    <svg class="scene-svg" viewBox="0 0 210 58" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="vtSky" x1="0" y1="0" x2="210" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.1"/>
          <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0.08"/>
        </linearGradient>
      </defs>
      <g class="scene-root">
        <!-- Souffle d'air discret -->
        <rect x="0" y="0" width="210" height="58" fill="url(#vtSky)"/>

        <!-- 3 rubans de vent avec boucles arrondies -->
        <path class="vt-gust-1" d="M18 19 H138 C147 19 151 12 145 9 C140 6.5 134 10 135 14.5" stroke="#e0f2fe" stroke-width="2.8" stroke-linecap="round"/>
        <path class="vt-gust-2" d="M36 31 H172 C181 31 185 24 179 21 C174 18.5 168 22 169 26.5" stroke="#7dd3fc" stroke-width="2.8" stroke-linecap="round"/>
        <path class="vt-gust-3" d="M24 43 H146 C155 43 159 50 153 53 C148 55.5 142 52 143 47.5" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>

        <!-- Feuille 1 (verte) qui tourbillonne -->
        <g class="vt-leaf-track-1">
          <g class="vt-leaf-wave">
            <g class="vt-leaf-spin">
              <path d="M0 16 C4 12 10 12 12 16 C10 20 4 20 0 16 Z" fill="#4ade80"/>
            </g>
          </g>
        </g>

        <!-- Feuille 2 (dorée) -->
        <g class="vt-leaf-track-2">
          <g class="vt-leaf-wave">
            <g class="vt-leaf-spin">
              <path d="M0 32 C4 28.5 9.5 28.5 11.5 32 C9.5 35.5 4 35.5 0 32 Z" fill="#facc15"/>
            </g>
          </g>
        </g>

        <!-- Feuille 3 (orange automnale) -->
        <g class="vt-leaf-track-3">
          <g class="vt-leaf-wave">
            <g class="vt-leaf-spin">
              <path d="M0 44 C3.5 40.5 8.5 40.5 10.5 44 C8.5 47.5 3.5 47.5 0 44 Z" fill="#fb923c"/>
            </g>
          </g>
        </g>
      </g>
    </svg>
  `
};
