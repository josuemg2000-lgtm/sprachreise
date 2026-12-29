const $ = document.getElementById('app');
const KEY = 'sprachreise-v1';
const LANGS = {de:{name:'Alemán',flag:'🇩🇪',voice:'de-DE'}, en:{name:'Inglés',flag:'🇬🇧',voice:'en-GB'}};
const GOAL = 50;

let S = {lang:'de', xp:0, streak:0, last:'', today:0, boxes:{}, best:{}};
try { S = {...S, ...JSON.parse(localStorage.getItem(KEY) || '{}')}; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

const day = (offset = 0) => { const d = new Date(); d.setDate(d.getDate() + offset); return d.toLocaleDateString('sv'); };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ALL = UNITS.flatMap(u => u.words);
const t = w => w[S.lang];
const wkey = w => S.lang + ':' + w.es;

function addXP(n) {
  if (S.last !== day()) { S.streak = S.last === day(-1) ? S.streak + 1 : 1; S.last = day(); S.today = 0; }
  S.xp += n; S.today += n; save();
}
// Repaso espaciado (cajas de Leitner): acertar aleja el repaso, fallar lo trae a hoy.
function mark(w, ok) {
  const b = S.boxes[wkey(w)] || {n:0};
  b.n = ok ? Math.min(b.n + 1, 5) : 0;
  b.due = day([0,1,2,4,8,16][b.n]);
  S.boxes[wkey(w)] = b; save();
}
const dueWords = () => ALL.filter(w => S.boxes[wkey(w)] && S.boxes[wkey(w)].due <= day());
const learned = words => words.filter(w => (S.boxes[wkey(w)]?.n || 0) >= 2).length;

function speak(text, rate = .9) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = LANGS[S.lang].voice; u.rate = rate;
  speechSynthesis.speak(u);
}

// --- pantallas ---
let gen = 0; // cambia en cada pantalla; los temporizadores viejos se ignoran
let current = null; // unidad abierta, o null en inicio
const later = (fn, ms) => { const g = gen; setTimeout(() => g === gen && fn(), ms); };
function show(html) { gen++; $.innerHTML = html; window.scrollTo(0, 0); }
const el = id => document.getElementById(id);
const on = (sel, fn) => $.querySelectorAll(sel).forEach((b, i) => b.onclick = () => fn(b, i));

history.replaceState({v:'home'}, '');
const push = v => history.pushState({v}, '');
window.onpopstate = e => { if (e.state?.v === 'unit' && current) unit(current); else home(); };
const back = () => history.back();

function bar(title) {
  return `<header><button class="back" id="back" aria-label="Volver">‹</button><h2>${title}</h2></header>`;
}
const wireBack = () => el('back').onclick = back;

function home() {
  current = null;
  const today = S.last === day() ? S.today : 0;
  const streak = S.last === day() || S.last === day(-1) ? S.streak : 0;
  const due = dueWords().length;
  show(`
  <header class="home"><h1>SprachReise</h1><p>Tu viaje al alemán y al inglés · 100% gratis</p></header>
  <div class="langs">${Object.entries(LANGS).map(([k,l]) => `<button data-l="${k}" class="${k===S.lang?'sel':''}">${l.flag} ${l.name}</button>`).join('')}</div>
  <div class="stats"><div><b>🔥 ${streak}</b>días seguidos</div><div><b>⭐ ${S.xp}</b>puntos</div><div><b>📚 ${learned(ALL)}</b>palabras</div></div>
  <div class="goal"><span>Meta de hoy: ${Math.min(today,GOAL)} / ${GOAL}${today>=GOAL?' ✅':''}</span><progress max="${GOAL}" value="${today}"></progress></div>
  <button class="wide" id="review" ${due?'':'disabled'}>🔁 ${due?`Repasar ${due} palabras`:'Nada que repasar hoy'}</button>
  <h3>Lecciones</h3>
  <div class="grid">${UNITS.map(u => `<button class="card"><span class="ic">${u.icon}</span><b>${u.name}</b><progress max="${u.words.length}" value="${learned(u.words)}"></progress></button>`).join('')}</div>
  <p class="note">Instalar: en Android, menú ⋮ → «Instalar aplicación». En iPhone, botón Compartir → «Añadir a pantalla de inicio».</p>`);
  on('.langs button', b => { S.lang = b.dataset.l; save(); home(); });
  on('.card', (_, i) => { push('unit'); unit(UNITS[i]); });
  el('review').onclick = () => { push('game'); quiz(shuffle(dueWords()).slice(0, 15), 'Repaso'); };
}

const GAMES = [
  ['🃏','Tarjetas', u => cards(u)],
  ['✅','Elige', u => quiz(shuffle(u.words), 'Elige')],
  ['🧩','Parejas', u => pairs(u)],
  ['🎧','Escucha', u => quiz(shuffle(u.words), 'Escucha', true)],
  ['⌨️','Escribe', u => write(u)],
  ['🔤','Ordena la frase', u => order(u)],
  ['⏱️','Contrarreloj', u => timed(u)],
  ['🎯','der · die · das', () => articles(), 'de'],
];

function unit(u) {
  current = u;
  const games = GAMES.filter(g => !g[3] || g[3] === S.lang);
  show(`${bar(u.icon + ' ' + u.name)}
  <p class="tip">💡 ${u.tip[S.lang]}</p>
  <div class="grid">${games.map(g => `<button class="card game"><span class="ic">${g[0]}</span><b>${g[1]}</b></button>`).join('')}</div>
  <h3>Frases útiles</h3>
  <ul class="list">${u.phrases.map(p => `<li><div><b>${t(p)}</b><small>${p.es}</small></div><button class="say">🔊</button></li>`).join('')}</ul>`);
  wireBack();
  on('.game', (_, i) => { push('game'); games[i][2](u); });
  on('.say', (_, i) => speak(t(u.phrases[i])));
}

function done(title, score, total, again) {
  show(`${bar(title)}<div class="done"><div class="big">${score === total ? '🏆' : score >= total/2 ? '🎉' : '💪'}</div>
  <h2>${score} de ${total}</h2><p>${score === total ? '¡Perfecto!' : '¡Sigue así!'}</p>
  <button class="wide" id="again">Otra vez</button><button class="wide alt" id="out">Volver</button></div>`);
  wireBack(); el('again').onclick = again; el('out').onclick = back;
}

const options = (w, pool) => shuffle([w, ...shuffle(pool.filter(x => x.es !== w.es && t(x) !== t(w))).slice(0, 3)]);

function quiz(words, title, listen = false) {
  let i = 0, score = 0;
  const next = () => {
    if (i === words.length) return done(title, score, words.length, () => quiz(shuffle(words), title, listen));
    const w = words[i], opts = options(w, ALL.length > 4 ? (current?.words || ALL) : ALL);
    show(`${bar(title)}<progress max="${words.length}" value="${i}"></progress>
    <div class="prompt">${listen ? '<button class="bigsay" id="say">🔊</button><button class="link" id="slow">🐢 más lento</button>' : `<b>${w.es}</b>`}</div>
    <div class="opts">${opts.map(o => `<button>${listen ? o.es : t(o)}</button>`).join('')}</div><p id="fb" class="fb"></p>`);
    wireBack();
    if (listen) { speak(t(w)); el('say').onclick = () => speak(t(w)); el('slow').onclick = () => speak(t(w), .5); }
    let answered = false;
    on('.opts button', (b, k) => {
      if (answered) return; answered = true;
      const ok = opts[k] === w;
      b.classList.add(ok ? 'ok' : 'bad');
      $.querySelectorAll('.opts button')[opts.indexOf(w)].classList.add('ok');
      mark(w, ok); if (ok) { score++; addXP(5); }
      el('fb').textContent = `${t(w)} = ${w.es}`;
      if (!listen) speak(t(w));
      i++; later(next, ok ? 900 : 2200);
    });
  };
  next();
}

function cards(u) {
  let queue = shuffle(u.words), known = 0;
  const next = () => {
    if (!queue.length) return done('Tarjetas', known, u.words.length, () => cards(u));
    const w = queue[0];
    show(`${bar('Tarjetas')}<progress max="${u.words.length}" value="${known}"></progress>
    <button class="flash" id="card"><b>${w.es}</b><small>Toca para ver</small></button><div id="btns" class="row"></div>`);
    wireBack();
    el('card').onclick = () => {
      el('card').innerHTML = `<b>${t(w)}</b><small>${w.es} · 🔊 toca para oír</small>`;
      speak(t(w));
      el('btns').innerHTML = '<button class="bad" id="no">No la sabía</button><button class="ok" id="yes">La sabía</button>';
      el('no').onclick = () => { mark(w, false); queue.push(queue.shift()); next(); };
      el('yes').onclick = () => { mark(w, true); addXP(2); known++; queue.shift(); next(); };
    };
  };
  next();
}

function pairs(u) {
  const set = shuffle(u.words).slice(0, 6);
  const tiles = shuffle(set.flatMap(w => [{w, text:w.es}, {w, text:t(w), foreign:true}]));
  let first = null, found = 0, errors = 0, busy = false;
  show(`${bar('Parejas')}<p class="hint">Une cada palabra con su traducción</p><div class="pairs">${tiles.map(x => `<button>${x.text}</button>`).join('')}</div>`);
  wireBack();
  on('.pairs button', (b, k) => {
    const x = tiles[k];
    if (busy || b.disabled || first?.b === b) return;
    if (x.foreign) speak(x.text);
    if (!first) { first = {b, x}; b.classList.add('sel'); return; }
    const a = first; first = null; a.b.classList.remove('sel');
    if (a.x.w === x.w) {
      [a.b, b].forEach(e => { e.disabled = true; e.classList.add('ok'); });
      mark(x.w, true); addXP(4);
      if (++found === set.length) later(() => done('Parejas', Math.max(0, set.length - errors), set.length, () => pairs(u)), 700);
    } else {
      errors++; busy = true; [a.b, b].forEach(e => e.classList.add('bad'));
      later(() => { [a.b, b].forEach(e => e.classList.remove('bad')); busy = false; }, 700);
    }
  });
}

const norm = s => s.toLowerCase().replace(/ß/g, 'ss').replace(/[¿?¡!.,']/g, '').replace(/\s+/g, ' ').trim();

function write(u) {
  const words = shuffle(u.words).slice(0, 8);
  let i = 0, score = 0;
  const next = () => {
    if (i === words.length) return done('Escribe', score, words.length, () => write(u));
    const w = words[i];
    show(`${bar('Escribe')}<progress max="${words.length}" value="${i}"></progress>
    <div class="prompt"><small>En ${LANGS[S.lang].name.toLowerCase()}:</small><b>${w.es}</b></div>
    <form id="f"><input id="in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">
    ${S.lang === 'de' ? `<div class="row keys">${['ä','ö','ü','ß'].map(c => `<button type="button">${c}</button>`).join('')}</div>` : ''}
    <button class="wide">Comprobar</button></form><p id="fb" class="fb"></p>`);
    wireBack(); el('in').focus();
    on('.keys button', b => { el('in').value += b.textContent; el('in').focus(); });
    let answered = false;
    el('f').onsubmit = e => {
      e.preventDefault();
      if (answered || !el('in').value.trim()) return; answered = true;
      const ok = norm(el('in').value) === norm(t(w));
      mark(w, ok); if (ok) { score++; addXP(8); }
      el('in').className = ok ? 'ok' : 'bad';
      el('fb').textContent = ok ? '¡Correcto!' : 'Era: ' + t(w);
      speak(t(w)); i++; later(next, ok ? 1000 : 2500);
    };
  };
  next();
}

function order(u) {
  const list = shuffle(u.phrases);
  let i = 0, score = 0;
  const next = () => {
    if (i === list.length) return done('Ordena la frase', score, list.length, () => order(u));
    const p = list[i], target = t(p).split(' ');
    let bank = shuffle(target.map((w, id) => ({w, id}))), line = [];
    if (bank.map(x => x.w).join(' ') === t(p)) bank.reverse();
    show(`${bar('Ordena la frase')}<progress max="${list.length}" value="${i}"></progress>
    <div class="prompt"><b>${p.es}</b></div><div class="line" id="line"></div><div class="bank" id="bank"></div>
    <button class="wide" id="check">Comprobar</button><p id="fb" class="fb"></p>`);
    wireBack();
    let answered = false;
    const chips = (box, items, move) => {
      el(box).innerHTML = items.map(x => `<button class="chip">${x.w}</button>`).join('');
      el(box).querySelectorAll('button').forEach((b, k) => b.onclick = () => { if (!answered) { move(k); draw(); } });
    };
    const draw = () => {
      chips('line', line, k => bank.push(...line.splice(k, 1)));
      chips('bank', bank, k => line.push(...bank.splice(k, 1)));
    };
    draw();
    el('check').onclick = () => {
      if (answered || bank.length) return; answered = true;
      const ok = line.map(x => x.w).join(' ') === t(p);
      if (ok) { score++; addXP(10); }
      el('line').classList.add(ok ? 'ok' : 'bad');
      el('fb').textContent = ok ? '¡Muy bien!' : 'Correcto: ' + t(p);
      speak(t(p)); i++; later(next, ok ? 1500 : 3500);
    };
  };
  next();
}

function timed(u) {
  let score = 0, left = 60;
  const bestKey = S.lang + ':' + u.id;
  show(`${bar('Contrarreloj')}<div class="stats"><div><b id="time">60</b>segundos</div><div><b id="pts">0</b>aciertos</div><div><b>${S.best[bestKey] || 0}</b>récord</div></div>
  <div class="prompt"><b id="word"></b></div><div class="opts">${'<button></button>'.repeat(4)}</div>`);
  wireBack();
  let w, opts;
  const btns = [...$.querySelectorAll('.opts button')];
  const next = () => {
    const prev = w;
    do { w = u.words[Math.random() * u.words.length | 0]; } while (w === prev);
    opts = options(w, u.words);
    el('word').textContent = w.es;
    btns.forEach((b, k) => { b.textContent = t(opts[k]); b.className = ''; b.disabled = false; });
  };
  on('.opts button', (b, k) => {
    if (opts[k] === w) { score++; addXP(2); el('pts').textContent = score; next(); }
    else { b.classList.add('bad'); b.disabled = true; left = Math.max(1, left - 3); el('time').textContent = left; }
  });
  const tick = () => {
    el('time').textContent = --left;
    if (left > 0) return later(tick, 1000);
    const record = score > (S.best[bestKey] || 0);
    if (record) { S.best[bestKey] = score; save(); }
    show(`${bar('Contrarreloj')}<div class="done"><div class="big">${record ? '🏆' : '⏱️'}</div><h2>${score} aciertos</h2>
    <p>${record ? '¡Nuevo récord!' : 'Récord: ' + S.best[bestKey]}</p><button class="wide" id="again">Otra vez</button></div>`);
    wireBack(); el('again').onclick = () => timed(u);
  };
  next(); later(tick, 1000);
}

function articles() {
  const nouns = shuffle(ALL.filter(w => /^(der|die|das) \S+$/.test(w.de) && w.es !== 'las vacaciones')).slice(0, 12);
  let i = 0, score = 0;
  const next = () => {
    if (i === nouns.length) return done('der · die · das', score, nouns.length, articles);
    const w = nouns[i], [art, noun] = w.de.split(' ');
    show(`${bar('der · die · das')}<progress max="${nouns.length}" value="${i}"></progress>
    <div class="prompt"><b>___ ${noun}</b><small>${w.es}</small></div>
    <div class="row arts"><button>der</button><button>die</button><button>das</button></div><p id="fb" class="fb"></p>`);
    wireBack();
    let answered = false;
    on('.arts button', b => {
      if (answered) return; answered = true;
      const ok = b.textContent === art;
      b.classList.add(ok ? 'ok' : 'bad'); if (ok) { score++; addXP(4); }
      el('fb').textContent = w.de; speak(w.de); i++; later(next, ok ? 900 : 2200);
    });
  };
  next();
}

home();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
