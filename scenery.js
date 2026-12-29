// El mapa se viste del país que estudias. Los paisajes se encienden al superar cada ciudad.
const R = (x, y, w, h, c, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const P = (points, c) => `<polygon points="${points}" fill="${c}"/>`;
const C = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const times = (n, fn) => Array.from({length: n}, (_, i) => fn(i)).join('');
const house = (x, w, h, wall, roof) => R(x, 100 - h, w, h, wall) + P(`${x - 3},${100 - h} ${x + w / 2},${86 - h} ${x + w + 3},${100 - h}`, roof) + R(x + w / 2 - 4, 108 - h, 8, 9, '#fff');
const pine = x => P(`${x},100 ${x + 12},62 ${x + 24},100`, '#1f7a4d') + P(`${x + 3},80 ${x + 12},50 ${x + 21},80`, '#2a9660');
const windmill = x => P(`${x},100 ${x + 8},52 ${x + 28},52 ${x + 36},100`, '#b5651d') + `<g class="spin" style="transform-origin:${x + 18}px 50px">${R(x + 15, 16, 6, 68, '#fff')}${R(x - 16, 47, 68, 6, '#fff')}</g>` + C(x + 18, 50, 5, '#5a3a22');

const SCENES = {
  de: { // Puerta de Brandeburgo, torre de televisión y castillo
    sky: ['#2b2b2b', '#a11616', '#c9a100'], icons: ['🥨','🏰','🚗','🌭','⚽','🎻'],
    art: R(20, 46, 90, 10, '#e8d9a8') + R(34, 34, 62, 12, '#d9c58c') + times(6, i => R(24 + i * 16, 56, 6, 44, '#e8d9a8')) + P('55,34 65,18 75,34', '#6fbf9f')
      + R(148, 20, 5, 80, '#cfd6e6') + C(150.5, 38, 13, '#9fb4d8') + R(149.5, 4, 2, 18, '#ff5a5a')
      + R(196, 62, 74, 38, '#f3ead8') + times(3, i => R(196 + i * 29, 40 - (i % 2) * 12, 16, 60 + (i % 2) * 12, '#fff6e2') + P(`${193 + i * 29},${40 - (i % 2) * 12} ${204 + i * 29},${14 - (i % 2) * 12} ${215 + i * 29},${40 - (i % 2) * 12}`, '#3b6fb5')) },
  en: { // Big Ben, noria, autobús y cabina
    sky: ['#0b2a6f', '#b3122f', '#e8e8f0'], icons: ['☕','💂','👑','🎸','🌧️','📮'],
    art: R(30, 22, 28, 78, '#c9a45c') + P('28,22 44,2 60,22', '#3d6b4f') + C(44, 38, 9, '#fff') + R(43, 32, 2, 7, '#222')
      + `<g class="spin" style="transform-origin:140px 54px"><circle cx="140" cy="54" r="40" fill="none" stroke="#dfe8ff" stroke-width="4"/>${times(8, i => C(140 + 40 * Math.cos(i * Math.PI / 4), 54 + 40 * Math.sin(i * Math.PI / 4), 5, '#7fd0ff'))}</g>` + P('126,100 140,54 154,100', '#8fa0c8')
      + R(196, 56, 62, 36, '#d8232a', 6) + times(4, i => R(201 + i * 14, 61, 10, 9, '#cfeaff') + R(201 + i * 14, 76, 10, 9, '#cfeaff')) + C(208, 93, 7, '#111') + C(246, 93, 7, '#111')
      + R(268, 54, 20, 46, '#e0222a', 3) + R(272, 62, 12, 24, '#cfeaff') },
  fr: { // Torre Eiffel, Arco del Triunfo y casas
    sky: ['#0a2f8a', '#f2f2f5', '#c81e2c'], icons: ['🥐','🥖','🎨','🧀','🚲','🌹'],
    art: P('118,100 143,38 147,4 151,4 155,38 180,100 165,100 149,66 133,100', '#c58b4e') + R(132, 66, 34, 5, '#a66f36') + R(139, 40, 20, 4, '#a66f36')
      + R(28, 44, 62, 56, '#e9dcc0') + R(24, 36, 70, 10, '#d9c9a4') + `<path d="M46 100V72a13 13 0 0 1 26 0v28z" fill="#6b5a3e"/>`
      + house(206, 34, 46, '#f4e3c8', '#5b6b8c') + house(248, 34, 56, '#f7d9c4', '#5b6b8c') },
  it: { // Coliseo, torre de Pisa y cipreses
    sky: ['#0f7a3d', '#f5f1e8', '#c8262c'], icons: ['🍕','🍝','🛵','🍦','🎭','🍋'],
    art: `<path d="M20 100V46q62-26 124 0v54z" fill="#e3b877"/>` + times(6, i => `<path d="M${28 + i * 19} 72v-10a6 6 0 0 1 12 0v10z" fill="#7a5530"/><path d="M${28 + i * 19} 98v-12a6 6 0 0 1 12 0v12z" fill="#7a5530"/>`)
      + `<g transform="rotate(8 207 100)">${R(194, 14, 26, 86, '#fbf3df')}${times(5, i => R(192, 24 + i * 15, 30, 4, '#cbbd9a'))}</g>`
      + times(3, i => `<ellipse cx="${246 + i * 18}" cy="70" rx="7" ry="30" fill="#2f7d46"/>`) },
  pt: { // Torre de Belém, tranvía y puente rojo
    sky: ['#0b6b3a', '#c8262c', '#f4b400'], icons: ['🐟','⚓','🌊','⛵','🥮','🎶'],
    art: R(24, 58, 70, 42, '#efe2c4') + R(40, 26, 36, 34, '#f6ecd4') + times(6, i => R(24 + i * 12.5, 50, 8, 8, '#efe2c4')) + P('40,26 58,10 76,26', '#d9c9a4')
      + R(120, 52, 68, 40, '#ffcf1f', 8) + times(4, i => R(126 + i * 15, 59, 11, 14, '#cfeaff')) + C(134, 93, 7, '#222') + C(174, 93, 7, '#222') + R(150, 40, 3, 12, '#ddd')
      + R(198, 72, 102, 5, '#d8432a') + R(214, 30, 6, 70, '#d8432a') + R(274, 30, 6, 70, '#d8432a') + `<path d="M198 66Q217 30 217 30Q247 90 277 30Q277 30 300 66" fill="none" stroke="#d8432a" stroke-width="3"/>` },
  nl: { // Molino, casas del canal y tulipanes
    sky: ['#a81e2c', '#f2f2f5', '#1d4a9e'], icons: ['🌷','🚲','🧀','⛵','🌬️','🌼'],
    art: windmill(32) + times(4, i => house(108 + i * 34, 28, 48 + (i % 2) * 14, ['#c0563b','#e8b04b','#7a9e7e','#8c5a9e'][i], '#4a3b36'))
      + times(6, i => R(252 + i * 8, 80, 2, 20, '#2f9e55') + C(253 + i * 8, 78, 4.5, ['#ff4d6d','#ffd23f','#ff8c42'][i % 3])) },
  sv: { // Casas rojas, caballo de Dalecarlia y pinos
    sky: ['#06457f', '#0a6fb8', '#f4c300'], icons: ['🫎','🌲','❄️','🛶','🫐','🏒'],
    art: pine(8) + pine(34) + house(72, 44, 48, '#b0302b', '#3b2b28') + house(128, 36, 38, '#b0302b', '#3b2b28')
      + `<path d="M188 100v-20q-2-18 18-20h20V42q2-12 16-12l12 10-10 8v24q10 4 10 18v30h-9V80h-30v20h-9V82l-8 18z" fill="#e2411f"/>` + R(208, 60, 22, 8, '#ffd23f') + C(246, 38, 2.5, '#fff')
      + pine(268) },
  no: { // Fiordo, montañas nevadas, iglesia de madera y barco
    sky: ['#0b1f4d', '#b3122f', '#0d7f8c'], icons: ['🏔️','❄️','🐟','🛷','🌌','🚢'],
    art: P('0,100 62,24 124,100', '#4d6a94') + P('46,44 62,24 78,44 68,40 62,48 55,40', '#fff') + P('80,100 138,40 196,100', '#3c5880') + P('125,54 138,40 151,54 143,51 138,58 132,51', '#fff')
      + times(3, i => P(`${204 + i * 6},${82 - i * 22} ${233},${54 - i * 22} ${262 - i * 6},${82 - i * 22}`, '#5a3522') + R(214 + i * 5, 80 - i * 22, 38 - i * 10, i ? 8 : 20, '#8a5a3a'))
      + R(0, 90, 300, 10, '#1f86b8') + P('150,88 194,88 186,98 158,98', '#c0392b') + R(170, 70, 3, 18, '#ddd') + P('173,70 190,84 173,84', '#fff') },
  da: { // Casas de colores de Nyhavn y veleros
    sky: ['#8f1024', '#c8102e', '#f2f2f5'], icons: ['🚲','🧜‍♀️','🧱','⛵','🥐','🏰'],
    art: times(6, i => house(10 + i * 32, 28, 46 + (i % 3) * 10, ['#e2703a','#f2c14e','#3f88c5','#d1495b','#66a182','#f4a3a3'][i], '#5c3d2e'))
      + R(204, 88, 96, 12, '#2c7da0') + times(2, i => R(228 + i * 40, 30, 3, 58, '#7a5230') + P(`${231 + i * 40},32 ${252 + i * 40},80 ${231 + i * 40},80`, '#fff') + P(`${214 + i * 40},88 ${256 + i * 40},88 ${248 + i * 40},96 ${222 + i * 40},96`, '#8c3b2e')) },
};

const scene = (lang, on) => `<svg class="scene ${on ? 'on' : ''}" viewBox="0 0 300 100" aria-hidden="true">${SCENES[lang].art}</svg>`;

// Lo que falta para la siguiente ciudad: el empujón para seguir.
function goalCard() {
  const s = currentStage(), city = ROUTES[S.lang][s], units = stageUnits(s), need = units.length * 8;
  const have = units.reduce((n, u) => n + Math.min(8, learned(u.words)), 0);
  const all = STAGES.every((_, i) => passed(i));
  return `<div class="goalcard">${scene(S.lang, passed(s))}
    <b>${all ? '🏆 ¡Viaje completado!' : `📍 Próxima postal: ${city}`}</b>
    <small>${all ? 'Has encendido todas las ciudades.' : have < need ? `Te faltan ${need - have} palabras y aprobar su llamada.` : '¡Ya puedes hacer la llamada para encenderla!'}</small>
    <progress max="${need}" value="${have}"></progress></div>`;
}

// ---------- paisajes a todo color, en movimiento ----------
// Cada idioma: vehículo que cruza y colores de la bandera para banderines y globos.
const LOOK = {
  de:{ride:'🚆', flag:['#222','#dd2b2b','#ffce00']}, en:{ride:'🚌', flag:['#1b3f94','#fff','#d3172e']},
  fr:{ride:'🚲', flag:['#1f4fc4','#fff','#ef3340']}, it:{ride:'🛵', flag:['#0b9a4b','#fff','#d52b3a']},
  pt:{ride:'🚋', flag:['#0c7a43','#e0242f','#ffd21f']}, nl:{ride:'🚲', flag:['#c1272d','#fff','#21468b']},
  sv:{ride:'🛷', flag:['#0a68a8','#fecc02','#0a68a8']}, no:{ride:'🚢', flag:['#ba0c2f','#fff','#00205b']},
  da:{ride:'⛵', flag:['#c8102e','#fff','#c8102e']},
};
// Tres momentos del día que se van turnando al bajar por el camino.
const MOMENTS = [
  {sky:['#35a7ff','#aee4ff'], far:'#8fd0a8', mid:'#56b870', front:'#2f9d57', orb:'#ffe14d', night:false},
  {sky:['#ff6a88','#ffc371'], far:'#c987b8', mid:'#8e6bb0', front:'#4f8a5b', orb:'#fff0a8', night:false},
  {sky:['#191654','#5b3fb0'], far:'#3b4a8c', mid:'#2c6e6a', front:'#1f5b46', orb:'#f4f1de', night:true},
];
const PANEL = 520;

function panel(lang, i) {
  const m = MOMENTS[i % 3], look = LOOK[lang], icons = SCENES[lang].icons, id = 'sky' + i;
  const cloud = (x, y, s, dur) => `<g class="cloud" style="animation-duration:${dur}s;animation-delay:${-x / 8}s"><g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity="${m.night ? .35 : .95}"><circle cx="0" cy="0" r="18"/><circle cx="22" cy="-8" r="24"/><circle cx="48" cy="0" r="18"/><rect x="0" y="0" width="48" height="18"/></g></g>`;
  const balloon = (x, y, c, d) => `<g class="balloon" style="animation-delay:${d}s"><ellipse cx="${x}" cy="${y}" rx="17" ry="21" fill="${c}" stroke="#fff" stroke-width="2"/><path d="M${x - 8} ${y + 18}L${x - 4} ${y + 31}M${x + 8} ${y + 18}L${x + 4} ${y + 31}" stroke="#5a3a22" stroke-width="1.5"/><rect x="${x - 6}" y="${y + 30}" width="12" height="9" rx="2" fill="#8a5a2b"/></g>`;
  const bunting = times(12, k => `<polygon class="flagp" style="animation-delay:${-k * .12}s" points="${k * 30 + 2},${8 + Math.sin(k / 11 * Math.PI) * 14} ${k * 30 + 28},${8 + Math.sin((k + 1) / 11 * Math.PI) * 14} ${k * 30 + 15},${34 + Math.sin((k + .5) / 11 * Math.PI) * 14}" fill="${look.flag[k % 3]}"/>`);
  const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="0" width="6" height="16" fill="#7a4a24"/><g class="sway"><circle cx="0" cy="-8" r="15" fill="#2fae57"/><circle cx="-8" cy="0" r="10" fill="#27984b"/><circle cx="9" cy="1" r="10" fill="#3cc466"/></g></g>`;
  return `<div class="panel" style="top:${i * PANEL}px"><svg viewBox="0 0 360 ${PANEL}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m.sky[0]}"/><stop offset=".75" stop-color="${m.sky[1]}"/></linearGradient></defs>
    <rect width="360" height="${PANEL}" fill="url(#${id})"/>
    ${m.night ? times(26, k => `<circle class="star" style="animation-delay:${-k * .23}s" cx="${(k * 137) % 355}" cy="${40 + (k * 71) % 210}" r="${1 + k % 3 * .7}" fill="#fff"/>`) : ''}
    <g class="orb"><circle cx="${i % 2 ? 62 : 298}" cy="92" r="34" fill="${m.orb}"/><circle cx="${i % 2 ? 62 : 298}" cy="92" r="46" fill="${m.orb}" opacity=".25"/></g>
    ${cloud(20, 70, .9, 26)}${cloud(190, 150, .65, 34)}${cloud(100, 230, .5, 30)}
    ${balloon(i % 2 ? 300 : 52, 165, look.flag[i % 3 === 1 ? 1 : 0], -i)}${balloon(i % 2 ? 250 : 112, 220, look.flag[2], -i - 1.5)}
    <path d="M0 330Q70 250 150 312T360 280V520H0z" fill="${m.far}"/>
    <path d="M0 380Q100 320 200 370T360 350V520H0z" fill="${m.mid}"/>
    <g transform="translate(6 ${i % 2 ? 290 : 276}) scale(1.16)">${SCENES[lang].art}</g>
    <path d="M0 418Q90 388 180 408T360 400V520H0z" fill="${m.front}"/>
    <path d="M0 446Q120 424 220 448T360 440V478Q240 492 130 472T0 482z" fill="${m.night ? '#2b2f55' : '#6b6f7a'}"/>
    <path d="M0 464Q120 444 220 466T360 459" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="14 12"/>
    <text class="ride" style="animation-delay:${-i * 2.3}s" x="0" y="468" font-size="34">${look.ride}</text>
    ${tree(26, 412, 1.1)}${tree(336, 420, 1)}${tree(300, 494, 1.25)}${tree(60, 496, 1.35)}
    ${times(14, k => `<circle cx="${(k * 89) % 350 + 6}" cy="${492 + (k * 23) % 24}" r="3.5" fill="${['#ff5d8f','#ffd23f','#fff','#ff8c42'][k % 4]}"/>`)}
    ${bunting}
    <text class="bobbing" x="${i % 2 ? 24 : 300}" y="262" font-size="42">${icons[i % icons.length]}</text>
    <text class="bobbing" style="animation-delay:-1.4s" x="${i % 2 ? 296 : 30}" y="340" font-size="36">${icons[(i + 3) % icons.length]}</text>
  </svg></div>`;
}

const tabWithMap = learnTab;
learnTab = () => {
  tabWithMap();
  const map = $.querySelector('.map');
  if (!map) return;
  const panels = Math.ceil(parseFloat(map.style.height) / PANEL);
  map.insertAdjacentHTML('afterbegin', times(panels, i => panel(S.lang, i)));
  map.previousElementSibling.insertAdjacentHTML('afterend', goalCard());
};
if (el('flag')) home();
