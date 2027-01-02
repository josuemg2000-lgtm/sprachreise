// Portada, mini juegos, retos y logros.
const allPhrases = () => UNITS.flatMap(u => u.phrases);
const mix = () => ({id:'mix', name:'Mezcla', words: shuffle(ALL).slice(0, 12), phrases: shuffle(allPhrases()).slice(0, 4)});

// ---------- retos y logros ----------
function stats() {
  if (S.daily?.date !== day()) S.daily = {date: day(), games: 0, combo: 0};
  S.total ||= {games: 0, combo: 0};
  return S;
}
let combo = 0;
function toast(msg) {
  document.querySelector('.toast')?.remove();
  const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg;
  document.body.append(d); setTimeout(() => d.remove(), 1600);
}
function hit(ok) {
  stats();
  combo = ok ? combo + 1 : 0;
  S.daily.combo = Math.max(S.daily.combo, combo);
  S.total.combo = Math.max(S.total.combo, combo);
  if (combo && combo % 5 === 0) { toast(`🔥 ¡Combo x${combo}! +10`); addXP(10); }
  save();
}
function played() { stats(); S.daily.games++; S.total.games++; save(); }

const CHALLENGES = () => [
  ['🎯', 'Cumple tu meta diaria', S.last === day() ? S.today : 0, S.goal],
  ['🎮', 'Termina 3 juegos', S.daily.games, 3],
  ['🔥', 'Haz un combo de 5', S.daily.combo, 5],
];
const MEDALS = () => [
  ['🌱', 'Primer paso', 'Gana tu primer punto', S.xp, 1],
  ['📚', 'Coleccionista', 'Aprende 25 palabras', learned(ALL), 25],
  ['🧠', 'Cerebrito', 'Aprende 100 palabras', learned(ALL), 100],
  ['🔥', 'En racha', '7 días seguidos', S.streak, 7],
  ['☄️', 'Imparable', '30 días seguidos', S.streak, 30],
  ['⚡', 'Combo maestro', 'Combo de 15', S.total.combo, 15],
  ['🎮', 'Jugón', 'Termina 25 juegos', S.total.games, 25],
  ['⭐', 'Mil puntos', 'Consigue 1000 puntos', S.xp, 1000],
  ['👑', 'Leyenda', 'Consigue 5000 puntos', S.xp, 5000],
];

// ---------- portada ----------
let tab = 'home';
function nav() {
  return `<nav>${[['home','🏠','Aprender'],['games','🎮','Juegos'],['awards','🏆','Logros'],['me',S.avatar,'Perfil']]
    .map(([k,i,n]) => `<button data-t="${k}" class="${k === tab ? 'sel' : ''}"><span>${i}</span>${n}</button>`).join('')}</nav>`;
}
function wireNav() {
  on('nav button', b => {
    if (b.dataset.t === 'me') { push('profile'); return profile(); }
    tab = b.dataset.t; home();
  });
}
const streakNow = () => S.last === day() || S.last === day(-1) ? S.streak : 0;
function topBar() {
  return `<div class="top"><button class="flagbtn" id="flag">${LANGS[S.lang].flag} ${LANGS[S.lang].name} ▾</button>
    <span class="pill">🔥 ${streakNow()}</span><span class="pill">⭐ ${S.xp}</span><button class="gear" id="gear" aria-label="Ajustes">⚙️</button></div>`;
}
function wireTop() {
  el('flag').onclick = () => { push('lang'); languages(); };
  el('gear').onclick = () => { push('account'); account(); };
}

function languages() {
  current = null;
  show(`${bar('¿Qué quieres aprender?')}<div class="grid">${Object.entries(LANGS).map(([k,l]) => {
    const n = ALL.filter(w => (S.boxes[k + ':' + w.es]?.n || 0) >= 2).length;
    return `<button class="card lang ${k === S.lang ? 'sel' : ''}" data-l="${k}"><span class="ic">${l.flag}</span><b>${l.name}</b><small>${n} palabras</small></button>`;
  }).join('')}</div>`);
  wireBack();
  on('.lang', b => { S.lang = b.dataset.l; save(); back(); });
}

function home() {
  if (!S.name) return profile(true);
  current = null; combo = 0; theme(); stats();
  ({home: learnTab, games: gamesTab, awards: awardsTab})[tab]();
  $.insertAdjacentHTML('beforeend', nav());
  wireNav();
}

function learnTab() {
  const today = S.last === day() ? S.today : 0;
  const level = Math.floor(S.xp / 200), pct = Math.min(100, today / S.goal * 100);
  const hour = new Date().getHours(), due = dueWords().length;
  const path = (from, to) => `<div class="path">${UNITS.slice(from, to).map((u, i) => {
    const n = learned(u.words), p = n / u.words.length * 100;
    return `<button class="node" data-u="${from + i}" style="--x:${[0, 62, 0, -62][i % 4]}px;--h:${(from + i) * 47 % 360};--p:${p}">
      <span class="orb"><i>${p === 100 ? '👑' : u.icon}</i></span><b>${u.name}</b><small>${n}/${u.words.length}</small></button>`;
  }).join('')}</div>`;
  show(`${topBar()}
  <header class="hero">
    <div class="who"><span class="avatar">${S.avatar}</span><div><small>${LANGS[S.lang].hello[hour < 12 ? 0 : hour < 19 ? 1 : 2]},</small><h1 id="name"></h1>
    <small>Nivel ${level + 1} · ${RANKS[Math.min(level, RANKS.length - 1)]}</small></div>
    <div class="ring" style="--p:${pct}"><b>${today >= S.goal ? '✅' : Math.round(pct) + '%'}</b></div></div>
    <div class="xp"><i style="width:${S.xp % 200 / 2}%"></i></div><small>${200 - S.xp % 200} puntos para el siguiente nivel</small>
  </header>
  ${installButton()}
  ${due ? `<button class="wide" id="review">🔁 Repasar ${due} palabras</button>` : ''}
  <h3>Retos de hoy</h3>
  <ul class="list">${CHALLENGES().map(([i, n, v, max]) => `<li class="${v >= max ? 'won' : ''}"><span class="ic">${v >= max ? '✅' : i}</span><div><b>${n}</b><progress max="${max}" value="${v}"></progress></div></li>`).join('')}</ul>
  <h3>Conversaciones</h3>
  <div class="strip">${TALKS.map(c => `<button class="card talk"><span class="ic">${c.icon}</span><b>${c.name}</b></button>`).join('')}</div>
  <h3 class="level">🌱 Nivel básico</h3>${path(0, FIRST_ADVANCED)}
  <h3 class="level">🚀 Nivel avanzado</h3>${path(FIRST_ADVANCED, UNITS.length)}`);
  el('name').textContent = S.name;
  wireTop(); wireInstall();
  on('.node', b => { push('unit'); unit(UNITS[b.dataset.u]); });
  on('.talk', (_, i) => { push('game'); talk(TALKS[i]); });
  if (due) el('review').onclick = () => { push('game'); quiz(shuffle(dueWords()).slice(0, 15), 'Repaso'); };
}

function gamesTab() {
  const games = GAMES.filter(g => !g[3] || g[3] === S.lang);
  show(`${topBar()}<h2>Sala de juegos 🎮</h2><p class="hint">Palabras mezcladas de todas las lecciones</p>
  <div class="grid">${games.map((g, i) => `<button class="card arcade" style="--h:${i * 53 % 360}"><span class="ic">${g[0]}</span><b>${g[1]}</b></button>`).join('')}</div>`);
  wireTop();
  on('.arcade', (_, i) => { push('game'); games[i][2](mix()); });
}

function awardsTab() {
  const m = MEDALS();
  show(`${topBar()}<h2>Tus logros 🏆</h2><p class="hint">${m.filter(x => x[3] >= x[4]).length} de ${m.length} conseguidos</p>
  <div class="grid">${m.map(([i, n, d, v, max]) => `<div class="medal ${v >= max ? 'won' : ''}"><span class="ic">${i}</span><b>${n}</b><small>${d}</small><progress max="${max}" value="${Math.min(v, max)}"></progress></div>`).join('')}</div>
  <p class="note">© 2026 SprachReise. Todos los derechos reservados. Versión 42.</p>`);
  wireTop();
}

// ---------- mini juegos ----------
function result(title, icon, points, key, again) {
  const record = points > (S.best[key] || 0);
  if (record) { S.best[key] = points; confetti(); beep(523, 659, 784, 1047); window.react?.('reward', 600); }
  played();
  show(`${bar(title)}<div class="done"><div class="big">${record ? '🏆' : icon}</div><h2>${points} aciertos</h2>
  <p>${record ? '¡Nuevo récord!' : 'Tu récord: ' + (S.best[key] || 0)}</p><button class="wide" id="again">Otra vez</button><button class="wide alt" id="out">Salir</button></div>`);
  wireBack(); el('again').onclick = again; el('out').onclick = back;
}

function memory(u) {
  const set = shuffle(u.words).slice(0, 6);
  const tiles = shuffle(set.flatMap(w => [{w, text: w.es}, {w, text: t(w), foreign: true}]));
  let open = [], found = 0, moves = 0;
  show(`${bar('Memoria')}<p class="hint">Movimientos: <b id="moves">0</b></p><div class="memo">${tiles.map(() => '<button>❓</button>').join('')}</div>`);
  wireBack();
  on('.memo button', (b, k) => {
    if (open.length === 2 || b.classList.contains('up')) return;
    b.classList.add('up'); b.textContent = tiles[k].text; beep(520);
    if (tiles[k].foreign) speak(tiles[k].text);
    open.push({b, w: tiles[k].w});
    if (open.length < 2) return;
    el('moves').textContent = ++moves;
    const [a, c] = open;
    if (a.w === c.w) {
      [a.b, c.b].forEach(x => x.classList.add('ok')); open = []; mark(a.w, true); hit(true); addXP(4);
      if (++found === set.length) later(() => done('Memoria', Math.max(1, set.length - Math.max(0, moves - 9)), set.length, () => memory(u)), 800);
    } else later(() => { [a.b, c.b].forEach(x => { x.classList.remove('up'); x.textContent = '❓'; }); open = []; }, 1000);
  });
}

function rain(u) {
  let lives = 3, points = 0, y = 0, w, opts;
  show(`${bar('Lluvia de palabras')}<p class="hint"><span id="lives">❤️❤️❤️</span> · <b id="pts">0</b> aciertos</p>
  <div class="sky"><div id="drop"></div></div><div class="row drops"><button></button><button></button><button></button></div>`);
  wireBack();
  const btns = [...$.querySelectorAll('.drops button')];
  const spawn = () => {
    const prev = w;
    do { w = u.words[Math.random() * u.words.length | 0]; } while (w === prev);
    opts = shuffle([w, ...shuffle(u.words.filter(x => x !== w && t(x) !== t(w))).slice(0, 2)]);
    y = 0; el('drop').textContent = w.es; el('drop').style.left = 5 + Math.random() * 45 + '%';
    btns.forEach((b, k) => b.textContent = t(opts[k]));
  };
  const miss = () => {
    lives--; hit(false); mark(w, false); el('lives').textContent = '❤️'.repeat(lives) + '🖤'.repeat(3 - lives);
    if (!lives) return result('Lluvia de palabras', '🌧️', points, S.lang + ':rain:' + u.id, () => rain(u));
    spawn();
  };
  on('.drops button', (_, k) => {
    if (opts[k] !== w) return miss();
    points++; el('pts').textContent = points; speak(t(w)); mark(w, true); hit(true); addXP(3); spawn();
  });
  const fall = () => {
    y += .9 + points * .06; el('drop').style.top = y + '%';
    if (y >= 85) { miss(); if (!lives) return; }
    later(fall, 80);
  };
  spawn(); later(fall, 600);
}

function guess(u) {
  const list = shuffle(u.words).slice(0, 6);
  let i = 0, score = 0;
  const next = () => {
    if (i === list.length) return done('Adivina', score, list.length, () => guess(u));
    const w = list[i], word = t(w).toLowerCase(), letters = [...new Set(word.match(/\p{L}/gu))];
    const extra = shuffle([...'abcdefghijklmnoprstuvwz'].filter(c => !letters.includes(c))).slice(0, 6);
    const got = new Set(); let lives = 5, over = false;
    const masked = () => [...word].map(c => /\p{L}/u.test(c) && !got.has(c) ? '_' : c).join('');
    show(`${bar('Adivina la palabra')}<progress max="${list.length}" value="${i}"></progress>
    <div class="prompt"><small>${w.es}</small><b class="mask" id="mask">${masked()}</b><p id="lives">${'❤️'.repeat(lives)}</p></div>
    <div class="letters">${shuffle([...letters, ...extra]).map(c => `<button>${c}</button>`).join('')}</div><p id="fb" class="fb"></p>`);
    wireBack();
    on('.letters button', b => {
      if (over || b.disabled) return;
      const c = b.textContent; b.disabled = true;
      if (letters.includes(c)) { got.add(c); b.classList.add('ok'); el('mask').textContent = masked(); beep(600); }
      else { lives--; b.classList.add('bad'); el('lives').textContent = '❤️'.repeat(lives) + '🖤'.repeat(5 - lives); beep(220); }
      const won = got.size === letters.length;
      if (!won && lives) return;
      over = true; mark(w, won); hit(won); if (won) { score++; addXP(8); }
      el('mask').textContent = word; el('fb').textContent = won ? '¡Bien!' : 'Era: ' + t(w);
      speak(t(w)); i++; later(next, won ? 1200 : 2500);
    });
  };
  next();
}

function truth(u) {
  let left = 45, points = 0, w, shown;
  show(`${bar('¿Verdad o mentira?')}<p class="hint">⏱️ <b id="time">45</b> s · <b id="pts">0</b> aciertos</p>
  <div class="bubble big-card"><b id="a"></b><small>significa</small><b id="b"></b></div>
  <div class="row yn"><button class="bad">✖ Mentira</button><button class="ok">✔ Verdad</button></div>`);
  wireBack();
  const spawn = () => {
    w = u.words[Math.random() * u.words.length | 0];
    shown = Math.random() < .5 ? w : shuffle(u.words.filter(x => t(x) !== t(w)))[0];
    el('a').textContent = w.es; el('b').textContent = t(shown);
  };
  on('.yn button', (_, k) => {
    const ok = (k === 1) === (shown === w);
    if (ok) { points++; addXP(2); beep(660); } else { left = Math.max(1, left - 3); beep(220); toast('✖ −3 segundos'); }
    hit(ok); el('pts').textContent = points; el('time').textContent = left; spawn();
  });
  const tick = () => {
    el('time').textContent = --left;
    if (left > 0) return later(tick, 1000);
    result('¿Verdad o mentira?', '⏱️', points, S.lang + ':truth:' + u.id, () => truth(u));
  };
  spawn(); later(tick, 1000);
}

setTimeout(() => document.getElementById('intro')?.remove(), 5100);

GAMES.splice(3, 0,
  ['🧠','Memoria', u => memory(u)],
  ['🌧️','Lluvia', u => rain(u)],
  ['🕵️','Adivina', u => guess(u)],
  ['⚖️','¿Verdad?', u => truth(u)]);

window.onpopstate = e => { theme(); if (e.state?.v === 'unit' && current) unit(current); else home(); };
home();
