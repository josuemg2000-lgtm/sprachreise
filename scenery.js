// El mapa se viste del país que estudias. Los paisajes se encienden al superar cada ciudad.
// Cada pieza lleva encima una capa de luz (sol a la izquierda, sombra a la derecha): da volumen.
const R = (x, y, w, h, c, r = 0) => { const box = f => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`; return box(c) + box('url(#lit)'); };
const P = (points, c) => `<polygon points="${points}" fill="${c}"/><polygon points="${points}" fill="url(#lit)"/>`;
const C = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#ball)"/>`;
// Ventanas: se encienden de noche.
const W = (x, y, cols, rows, dx = 9, dy = 11) => times(cols * rows, i => `<rect class="win" x="${x + i % cols * dx}" y="${y + Math.floor(i / cols) * dy}" width="4" height="6" rx="1"/>`);
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <linearGradient id="lit" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#120826" stop-opacity=".38"/></linearGradient>
  <radialGradient id="ball" cx=".32" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#120826" stop-opacity=".4"/></radialGradient>
</defs></svg>`);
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
  return `<div class="goalcard">${PHOTOS[S.lang] ? `<img src="${PHOTOS[S.lang][s % PHOTOS[S.lang].length]}" alt="">` : scene(S.lang, passed(s))}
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
// Segunda tanda de monumentos, para que el paisaje no se repita.
const MORE = {
  de: R(22,44,26,56,'#8a8178')+R(62,44,26,56,'#8a8178')+P('22,44 35,0 48,44','#5f5a57')+P('62,44 75,0 88,44','#5f5a57')+R(44,62,22,38,'#9a9087')+C(55,70,7,'#ffd36b')+W(27,54,2,3)+W(67,54,2,3)
    + R(128,56,74,44,'#fbf1de')+P('122,56 165,24 208,56','#b23a2e')+R(128,74,74,4,'#6b3f22')+R(146,56,4,44,'#6b3f22')+R(180,56,4,44,'#6b3f22')+W(133,62,2,1,44)+W(154,82,3,1,9)
    + R(224,50,24,50,'#b5563c')+R(262,50,24,50,'#b5563c')+P('222,50 236,18 250,50','#3f6f62')+P('260,50 274,18 288,50','#3f6f62')+R(246,66,18,34,'#c8684a')+W(229,58,2,3)+W(267,58,2,3),
  en: R(26,30,20,70,'#d8c7a0')+R(104,30,20,70,'#d8c7a0')+P('24,30 36,8 48,30','#4b6f93')+P('102,30 114,8 126,30','#4b6f93')+R(46,46,58,7,'#3f7fc0')+R(8,78,134,7,'#3f7fc0')+W(31,40,2,4)+W(109,40,2,4)
    + times(4,i=>R(158+i*24,62,11,38,'#a8a29a'))+R(156,54,38,9,'#bdb7ae')+R(204,54,38,9,'#bdb7ae')
    + R(256,48,38,52,'#cbb08a')+times(4,i=>R(256+i*10.5,40,7,9,'#cbb08a'))+W(262,56,3,3,11,13),
  fr: R(20,40,22,60,'#d9cdb4')+R(70,40,22,60,'#d9cdb4')+R(42,56,28,44,'#cbbd9f')+C(56,66,9,'#6a7fd0')+W(27,48,2,3)+W(77,48,2,3)
    + P('112,100 150,52 188,100','#7d8a6a')+R(134,56,32,22,'#e8dcc0')+P('140,56 150,6 160,56','#c9bb98')+W(139,62,3,1)
    + R(216,62,44,38,'#c8102e',3)+P('212,62 238,42 264,62','#8f0c20')+`<g class="spin" style="transform-origin:238px 52px">${R(235,22,6,60,'#ffe9e0')}${R(208,49,60,6,'#ffe9e0')}</g>`+W(224,72,4,2),
  it: R(34,54,66,46,'#f0e0c8')+`<path d="M36 54a31 34 0 0 1 62 0z" fill="#c4532f"/><path d="M36 54a31 34 0 0 1 62 0z" fill="url(#lit)"/>`+R(63,10,8,12,'#f0e0c8')+R(104,24,18,76,'#f7ead2')+W(42,62,6,2,10,14)
    + `<path d="M136 100V74q34-22 68 0v26h-18a16 16 0 0 0-32 0z" fill="#e8d5ae"/>` + `<path class="boat" d="M210 90q30 12 62-4l-8 12h-44z" fill="#1d1d2b"/>`+R(236,66,3,26,'#3a2a20')
    + P('232,100 274,46 300,86 300,100','#6f5a78')+C(276,36,7,'#d8d2da')+C(286,26,9,'#d8d2da'),
  pt: R(20,56,34,44,'#f2b33d')+R(54,44,30,56,'#d8432a')+R(84,62,28,38,'#8b6fc0')+P('18,56 37,38 56,56','#c98a1f')+R(58,32,22,12,'#d8432a')+W(26,64,3,3)+W(60,54,2,4)+W(90,70,2,2)
    + P('148,100 154,34 174,34 180,100','#fbf7ee')+R(150,56,29,9,'#d8232a')+R(152,78,26,9,'#d8232a')+R(155,22,18,12,'#ffe27a')+P('153,22 164,10 175,22','#c8262c')
    + `<path d="M196 100V58h104v42h-12a14 20 0 0 0-28 0h-10a14 20 0 0 0-28 0z" fill="#e2cfa6"/>`+R(196,52,104,8,'#c9b283'),
  nl: R(16,28,18,72,'#c98d63')+R(92,28,18,72,'#c98d63')+P('14,28 25,10 36,28','#4a5d52')+P('90,28 101,10 112,28','#4a5d52')+P('34,70 92,56 92,62 34,76','#f2f2f2')+R(8,82,112,6,'#8a5a3a')+W(21,40,2,4)+W(97,40,2,4)
    + times(20,i=>R(132+i*5.4,76+(i%3)*3,1.5,24,'#2f9e55')+C(133+i*5.4,74+(i%3)*3,4,['#ff4d6d','#ffd23f','#b05cff'][i%3]))
    + windmill(252),
  sv: R(30,30,28,70,'#a4452f')+P('28,30 44,8 60,30','#2f5d50')+C(44,6,5,'#ffd23f')+R(58,58,58,42,'#b9563b')+W(36,40,2,5)+W(66,66,5,3,10)
    + times(6,i=>P(`${150+i*3},${88-i*12} ${170+i*3},${88-i*12} ${168+i*3},${76-i*12} ${150+i*3},${76-i*12}`, i%2?'#eef3f7':'#cfdbe6'))
    + R(236,30,4,70,'#3f7d3a')+R(218,42,40,4,'#3f7d3a')+`<circle cx="224" cy="56" r="9" fill="none" stroke="#54a84a" stroke-width="4"/><circle cx="252" cy="56" r="9" fill="none" stroke="#54a84a" stroke-width="4"/>`+pine(268),
  no: P('10,100 70,62 134,100','#f4f7fb')+P('34,100 70,74 110,100','#dfe7ef')+W(62,86,3,1)
    + `<path class="boat" d="M140 80q8 20 46 20t50-22q-6 6-14 4-34 10-68 0-8 0-14-2z" fill="#7a4a22"/>`+R(186,30,4,56,'#5a3a22')+P('190,34 218,44 218,66 190,70','#f4e9d0')+R(196,38,6,30,'#c0392b')
    + pine(248)+pine(272),
  da: P('10,100 40,82 72,100','#7b8794')+C(42,62,8,'#3f8f7a')+P('32,82 40,66 52,78 62,84','#3f8f7a')
    + R(104,58,80,42,'#c9b08c')+R(132,28,22,30,'#c9b08c')+P('130,28 143,4 156,28','#3f8f7a')+P('100,58 112,40 124,58','#3f8f7a')+P('164,58 176,40 188,58','#3f8f7a')+W(112,68,7,2,10,14)
    + R(222,36,40,64,'#b5563c',10)+times(5,i=>R(226,46+i*11,32,3,'#7c3526'))+R(220,28,44,8,'#d9d2c5'),
};

// Tres momentos del día que se van turnando al bajar por el camino.
const MOMENTS = [
  {sky:['#1c6fd6','#7cc8ff','#ffe9c4'], hills:['#9fc3e8','#5ea9a0','#3b9560','#1f6b3c'], orb:'#fff3b0', water:'#2f86c9', night:false},
  {sky:['#4b2a7b','#ff6a75','#ffd27a'], hills:['#c98bb5','#8a5590','#56406f','#2e2a4f'], orb:'#ffd98a', water:'#b4587f', night:false},
  {sky:['#070b2a','#1d2670','#5a48a8'], hills:['#4a4f95','#2d3570','#1c2a55','#0f1a36'], orb:'#f4f1de', water:'#1b2c66', night:true},
];
const PANEL = 520;

function panel(lang, i) {
  const m = MOMENTS[i % 3], look = LOOK[lang], icons = SCENES[lang].icons, id = 'p' + i;
  const art = i % 2 ? MORE[lang] : SCENES[lang].art, sun = i % 2 ? 66 : 292;
  const grad = (name, top, bottom) => `<linearGradient id="${id}${name}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`;
  const cloud = (x, y, s, dur) => `<g class="cloud" style="animation-duration:${dur}s;animation-delay:${-x / 8}s"><g transform="translate(${x} ${y}) scale(${s})" opacity="${m.night ? .3 : .92}" fill="url(#${id}cl)"><ellipse cx="24" cy="8" rx="46" ry="14"/><circle cx="6" cy="0" r="17"/><circle cx="28" cy="-10" r="23"/><circle cx="50" cy="2" r="15"/></g></g>`;
  const balloon = (x, y, c, d) => { const body = f => `<path d="M${x} ${y - 24}c15 0 21 11 19 22-2 10-11 16-14 22h-10c-3-6-12-12-14-22-2-11 4-22 19-22z" fill="${f}"/>`;
    return `<g class="balloon" style="animation-delay:${d}s">${body(c)}${body('url(#ball)')}<path d="M${x} ${y - 24}q-11 20-4 44M${x} ${y - 24}q11 20 4 44" fill="none" stroke="#fff" stroke-opacity=".55"/><path d="M${x - 5} ${y + 20}l1 10M${x + 5} ${y + 20}l-1 10" stroke="#4a3020"/>${R(x - 6, y + 29, 12, 9, '#8a5a2b', 2)}</g>`; };
  const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="6" cy="17" rx="20" ry="4" fill="#000" opacity=".3"/>${R(-3, 0, 6, 17, '#7a4a24')}<g class="sway">${C(0, -10, 15, '#2c9c4e')}${C(-10, 0, 11, '#1f7f3f')}${C(10, 0, 11, '#38b35c')}${C(2, -20, 9, '#4cc46a')}</g></g>`;
  const bunting = times(12, k => P(`${k * 30 + 2},${6 + Math.sin(k / 11 * Math.PI) * 14} ${k * 30 + 28},${6 + Math.sin((k + 1) / 11 * Math.PI) * 14} ${k * 30 + 15},${30 + Math.sin((k + .5) / 11 * Math.PI) * 14}`, look.flag[k % 3]));
  const bird = (x, y, d) => `<g class="bird" style="animation-delay:${d}s"><path class="wing" d="M${x} ${y}q6-7 11 0q5-7 11 0" fill="none" stroke="${m.night ? '#cdd3ff' : '#22304f'}" stroke-width="2" stroke-linecap="round"/></g>`;
  const firework = (x, y, c, d) => `<g class="boom" style="animation-delay:${d}s;transform-origin:${x}px ${y}px" stroke="${c}" stroke-width="2.5" stroke-linecap="round">${times(10, k => `<path d="M${x + 7 * Math.cos(k * .628)} ${y + 7 * Math.sin(k * .628)}L${x + 24 * Math.cos(k * .628)} ${y + 24 * Math.sin(k * .628)}"/>`)}</g>`;
  const monuments = `<g transform="translate(6 254) scale(1.16)">${art}</g>`;
  return `<div class="panel ${m.night ? 'night' : ''}" style="top:${i * PANEL}px"><svg viewBox="0 0 360 ${PANEL}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m.sky[0]}"/><stop offset=".38" stop-color="${m.sky[1]}"/><stop offset=".66" stop-color="${m.sky[2]}"/></linearGradient>
      ${grad('h0', m.hills[0], m.sky[2])}${grad('h1', m.hills[1], m.hills[2])}${grad('h2', m.hills[2], m.hills[3])}${grad('h3', m.hills[3], '#07140d')}${grad('cl', '#ffffff', m.night ? '#7d86c4' : '#c9d9f5')}
      ${grad('wa', m.water, '#0d2550')}${grad('fog', 'rgba(255,255,255,0)', `rgba(255,255,255,${m.night ? .12 : .45})`)}
      <radialGradient id="${id}g"><stop offset="0" stop-color="${m.orb}" stop-opacity=".95"/><stop offset=".3" stop-color="${m.orb}" stop-opacity=".45"/><stop offset="1" stop-color="${m.orb}" stop-opacity="0"/></radialGradient>
      <clipPath id="${id}c"><path d="M0 390Q90 378 180 392T360 386V436H0z"/></clipPath>
    </defs>
    <rect width="360" height="${PANEL}" fill="url(#${id}s)"/>
    ${m.night ? times(46, k => `<circle class="star" style="animation-delay:${-k * .23}s" cx="${(k * 137) % 355}" cy="${36 + (k * 71) % 250}" r="${.6 + k % 3 * .6}" fill="#fff"/>`) : ''}
    <circle cx="${sun}" cy="98" r="130" fill="url(#${id}g)"/>
    ${m.night ? '' : `<g class="rays" style="transform-origin:${sun}px 98px" fill="${m.orb}" opacity=".2">${times(9, k => `<path d="M${sun} 98L${sun + 230 * Math.cos(k * .698)} ${98 + 230 * Math.sin(k * .698)}L${sun + 230 * Math.cos(k * .698 + .17)} ${98 + 230 * Math.sin(k * .698 + .17)}z"/>`)}</g>`}
    <circle cx="${sun}" cy="98" r="27" fill="${m.orb}"/>${m.night ? `<circle cx="${sun - 8}" cy="92" r="6" fill="#d8d4bf"/><circle cx="${sun + 9}" cy="106" r="4" fill="#d8d4bf"/>` : ''}
    ${cloud(20, 74, .95, 28)}${cloud(190, 156, .62, 38)}${cloud(100, 222, .42, 34)}
    ${bird(40, 130, -i)}${bird(68, 144, -i - .4)}${bird(52, 160, -i - .8)}
    ${m.night ? firework(110, 120, look.flag[2], 0) + firework(236, 178, '#ff5d8f', -.9) + firework(176, 84, '#7fe0ff', -1.7) : balloon(i % 2 ? 302 : 56, 178, look.flag[1 + i % 2 * 1] === '#fff' ? look.flag[2] : look.flag[1], -i) + balloon(i % 2 ? 254 : 108, 232, look.flag[0], -i - 1.6)}
    <path d="M0 322L46 268 88 306 140 244 196 312 244 262 300 308 332 280 360 300V520H0z" fill="url(#${id}h0)"/>
    ${times(18, k => `<rect x="${k * 20 + 3}" y="${318 - (k * 7) % 22}" width="${9 + k % 3 * 3}" height="60" fill="${m.hills[1]}" opacity=".55"/>`)}
    <rect y="270" width="360" height="90" fill="url(#${id}fog)"/>
    <path d="M0 352Q70 312 150 348T360 332V520H0z" fill="url(#${id}h1)"/>
    <ellipse cx="180" cy="372" rx="170" ry="9" fill="#000" opacity=".25"/>
    ${monuments}
    <path d="M0 374Q100 362 200 376T360 368V520H0z" fill="url(#${id}h2)"/>
    <path d="M0 390Q90 378 180 392T360 386V436H0z" fill="url(#${id}wa)"/>
    <g clip-path="url(#${id}c)" opacity=".28"><g transform="translate(0 758) scale(1 -1)">${monuments}</g></g>
    <g stroke="#fff" stroke-linecap="round" stroke-width="2">${times(14, k => `<path class="glint" style="animation-delay:${-k * .31}s" d="M${(k * 79) % 340 + 6} ${398 + (k * 13) % 34}h${8 + k % 4 * 4}"/>`)}</g>
    <path d="M0 436Q120 418 220 440T360 432V520H0z" fill="url(#${id}h3)"/>
    <path d="M0 450Q120 430 220 452T360 444V478Q240 492 130 472T0 482z" fill="${m.night ? '#232745' : '#565b69'}"/>
    <path d="M0 466Q120 446 220 468T360 461" fill="none" stroke="#ffe9a8" stroke-width="2.5" stroke-dasharray="14 12"/>
    <g class="ride" style="animation-delay:${-i * 2.3}s"><ellipse cx="17" cy="473" rx="19" ry="4" fill="#000" opacity=".4"/><text x="0" y="470" font-size="34">${look.ride}</text></g>
    ${tree(24, 410, 1.15)}${tree(338, 420, 1.05)}${tree(304, 494, 1.3)}${tree(56, 496, 1.4)}
    ${times(46, k => `<path d="M${k * 8} 521q${k % 2 ? 2 : -2}-${9 + k % 5 * 3} ${k % 3 - 1}-${14 + k % 4 * 4}" stroke="${m.hills[2]}" stroke-width="2.2" fill="none"/>`)}
    ${times(16, k => C((k * 89) % 350 + 6, 494 + (k * 23) % 22, 2.6 + k % 3 * .6, ['#ff5d8f','#ffd23f','#fff','#ff8c42'][k % 4]))}
    ${m.night ? times(12, k => `<circle class="fly" style="animation-delay:${-k * .5}s" cx="${(k * 97) % 340 + 10}" cy="${400 + (k * 37) % 100}" r="2.2" fill="#eaff7a"/>`) : ''}
    ${bunting}
    <text class="bobbing" x="${i % 2 ? 20 : 312}" y="262" font-size="34">${icons[i % icons.length]}</text>
  </svg></div>`;
}

// ---------- mapas con imagen: el camino es el río ----------
// Tres o más escenas distintas por país, con el río en el mismo sitio. La última es de noche.
const scenes3 = l => [1, 2, 3].map(n => `bg-${l}-${n}.jpg`);
const PHOTOS = {de: ['de-day.jpg', 'bg-de-3.jpg', 'bg-de-4.jpg', 'de-night.jpg'], en: scenes3('en'), fr: scenes3('fr'), it: scenes3('it'),
  pt: scenes3('pt'), nl: scenes3('nl'), sv: scenes3('sv'), no: scenes3('no'), da: scenes3('da')};
const isNight = src => /night|-3\.jpg/.test(src) && src !== 'bg-de-3.jpg';
// Centro del río en la imagen (x, y de 0 a 1), de lejos a cerca.
const RIVER = [[.73,.17], [.6,.315], [.45,.465], [.42,.615], [.24,.76], [.36,.905]];
const OVERLAP = .94;

function riverMap(map) {
  const stops = [...map.querySelectorAll('.stop')], W = map.clientWidth || 375, H = W * 2;
  const panels = Math.ceil(stops.length / RIVER.length);
  const pos = stops.map((_, i) => {
    const [x, y] = RIVER[i % RIVER.length];
    return [x * W, Math.floor(i / RIVER.length) * H * OVERLAP + y * H];
  });
  const height = (panels - 1) * H * OVERLAP + H;
  map.classList.add('river');
  map.style.height = height + 'px';
  stops.forEach((stop, i) => { stop.style.left = pos[i][0] / W * 100 + '%'; stop.style.top = pos[i][1] + 'px'; });
  const curve = pts => pts.map(([x, y], i) => {
    if (!i) return `M${x} ${y}`;
    const [px, py] = pts[i - 1], half = (y - py) / 2;
    return `C${px} ${py + half} ${x} ${y - half} ${x} ${y}`;
  }).join('');
  const here = stops.findIndex(s => s.classList.contains('here'));
  const svg = map.querySelector(':scope > svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${height}`);
  svg.innerHTML = `<path class="road" d="${curve(pos)}"/><path class="walked" d="${curve(pos.slice(0, Math.max(0, here) + 1))}"/>`;
  const spot = (i, k, a, b) => ((i * a + k * b) % 100);
  map.insertAdjacentHTML('afterbegin', times(panels, p => {
    const src = PHOTOS[S.lang][p % PHOTOS[S.lang].length], night = isNight(src);
    // Brillos en el agua, a lo largo del río; estrellas o pájaros en el cielo.
    const glints = times(16, k => { const [x, y] = RIVER[k % RIVER.length]; return `<i class="shine" style="left:${x * 100 + (k * 37) % 17 - 8}%;top:${y * 100 + (k * 13) % 9 - 4}%;animation-delay:${-k * .37}s"></i>`; });
    const sky = times(night ? 14 : 0, k => `<i class="twinkle" style="left:${spot(p, k, 7, 29)}%;top:${1 + (k * 7) % 11}%;animation-delay:${-k * .29}s"></i>`);
    const fireflies = night ? times(12, k => `<i class="firefly" style="left:${spot(p, k, 3, 43)}%;top:${55 + (k * 17) % 42}%;animation-delay:${-k * .6}s"></i>`) : '';
    return `<div class="photo" style="top:${p * H * OVERLAP}px;height:${H}px"><img src="${src}" alt="" loading="${p ? 'lazy' : 'eager'}">
      ${glints}${sky}${fireflies}
      <span class="flyer" style="top:13%;animation-delay:${-p * 3}s">${night ? '✨' : '🕊️'}</span>
      <span class="drifter" style="left:${p % 2 ? 68 : 8}%;top:${p % 2 ? 40 : 56}%">🎈</span>
      <span class="sailer" style="top:${p % 2 ? 52 : 66}%;animation-delay:${-p * 5}s">⛵</span></div>`;
  }));
}

const tabWithMap = learnTab;
learnTab = () => {
  tabWithMap();
  const map = $.querySelector('.map');
  if (!map) return;
  if (PHOTOS[S.lang]) riverMap(map);
  else map.insertAdjacentHTML('afterbegin', times(Math.ceil(parseFloat(map.style.height) / PANEL), i => panel(S.lang, i)));
  map.previousElementSibling.insertAdjacentHTML('afterend', goalCard());
};
if (el('flag')) home();
