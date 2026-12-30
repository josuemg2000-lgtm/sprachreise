const $ = document.getElementById('app');
const KEY = 'sprachreise-v1';
// order: orden de las columnas en las conversaciones.
const LANGS = {
  de:{name:'Alemán',flag:'🇩🇪',voice:'de-DE',hello:['Guten Morgen','Guten Tag','Guten Abend'],keys:'äöüß'},
  en:{name:'Inglés',flag:'🇬🇧',voice:'en-GB',hello:['Good morning','Good afternoon','Good evening'],keys:''},
  fr:{name:'Francés',flag:'🇫🇷',voice:'fr-FR',hello:['Bonjour','Bonjour','Bonsoir'],keys:'éèêàçù',tip:'Muchas letras finales no se pronuncian: escucha siempre cada palabra.'},
  it:{name:'Italiano',flag:'🇮🇹',voice:'it-IT',hello:['Buongiorno','Buon pomeriggio','Buonasera'],keys:'àèéìòù',tip:'Las consonantes dobles se pronuncian más largas: "nonno" no suena como "nono".'},
  pt:{name:'Portugués',flag:'🇵🇹',voice:'pt-PT',hello:['Bom dia','Boa tarde','Boa noite'],keys:'ãõçáéê',tip:'Es portugués de Portugal. En Brasil cambian algunas palabras: "trem" en vez de "comboio".'},
  sv:{name:'Sueco',flag:'🇸🇪',voice:'sv-SE',hello:['God morgon','God dag','God kväll'],keys:'åäö',tip:'El artículo determinado va pegado al final: "ett hus" (una casa), "huset" (la casa).'},
  no:{name:'Noruego',flag:'🇳🇴',voice:'nb-NO',hello:['God morgen','God dag','God kveld'],keys:'æøå',tip:'Es noruego "bokmål". Los verbos no cambian según la persona: jeg er, du er, han er.'},
  da:{name:'Danés',flag:'🇩🇰',voice:'da-DK',hello:['Godmorgen','Goddag','Godaften'],keys:'æøå',tip:'Se escribe parecido al noruego, pero se pronuncia muy distinto: escucha cada palabra.'},
  nl:{name:'Neerlandés',flag:'🇳🇱',voice:'nl-NL',hello:['Goedemorgen','Goedemiddag','Goedenavond'],keys:'',tip:'La "g" suena parecida a la "j" española.'},
};
const AVATARS = ['🦊','🐼','🦁','🐸','🐨','🦉','🐯','🐙','🦄','🐺'];
const COLORS = {violeta:['#6d4aff','#c04bf2'], azul:['#1668e3','#12b5cb'], verde:['#0f8a5f','#6cbf2a'], naranja:['#e8590c','#f5a300'], rosa:['#d6336c','#ff7aa2']};
const RANKS = ['Turista','Viajero','Explorador','Residente','Vecino','Experto','Maestro'];

let S = {lang:'de', xp:0, streak:0, last:'', today:0, boxes:{}, best:{}, name:'', avatar:'🦊', color:'violeta', goal:50, sound:true};
try { S = {...S, ...JSON.parse(localStorage.getItem(KEY) || '{}')}; } catch {}
let onSave = () => {}; // la nube se engancha aquí (cloud.js)
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} onSave(); };

const day = (offset = 0) => { const d = new Date(); d.setDate(d.getDate() + offset); return d.toLocaleDateString('sv'); };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ALL = UNITS.flatMap(u => u.words);
const t = w => w[S.lang];
const wkey = w => S.lang + ':' + w.es;

function theme() {
  const [a, b] = COLORS[S.color] || COLORS.violeta;
  document.documentElement.style.setProperty('--main', a);
  document.documentElement.style.setProperty('--main2', b);
}

// Sonidos generados en el propio móvil: no hacen falta archivos.
let audio;
function beep(...notes) {
  if (!S.sound) return;
  try {
    audio ||= new AudioContext(); audio.resume();
    notes.forEach((f, i) => {
      const o = audio.createOscillator(), g = audio.createGain(), at = audio.currentTime + i * .09;
      o.frequency.value = f; g.gain.setValueAtTime(.12, at); g.gain.exponentialRampToValueAtTime(.001, at + .18);
      o.connect(g).connect(audio.destination); o.start(at); o.stop(at + .2);
    });
  } catch {}
}
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 40; i++) {
    const c = document.createElement('i'); c.className = 'confetti';
    c.style.cssText = `left:${Math.random()*100}vw;background:hsl(${Math.random()*360} 85% 60%);animation-delay:${Math.random()*.4}s`;
    document.body.append(c); setTimeout(() => c.remove(), 2600);
  }
}

function addXP(n) {
  beep(660, 880);
  if (S.last !== day()) { S.streak = S.last === day(-1) ? S.streak + 1 : 1; S.last = day(); S.today = 0; }
  S.xp += n; S.today += n; save();
}
// Repaso espaciado (cajas de Leitner): acertar aleja el repaso, fallar lo trae a hoy.
function mark(w, ok) {
  if (!ok) beep(220, 180);
  const b = S.boxes[wkey(w)] || {n:0};
  b.n = ok ? Math.min(b.n + 1, 5) : 0;
  b.due = day([0,1,2,4,8,16][b.n]);
  b.t = Date.now();
  S.boxes[wkey(w)] = b; save();
}
const dueWords = () => ALL.filter(w => S.boxes[wkey(w)] && S.boxes[wkey(w)].due <= day());
const learned = words => words.filter(w => (S.boxes[wkey(w)]?.n || 0) >= 2).length;

// Voz: se elige la más clara del móvil. Las voces "de broma" y robóticas se descartan.
const BAD_VOICES = /eloquence|eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|compact/i;
const GOOD_VOICES = /premium|enhanced|mejorada|natural|neural|siri|google|anna|petra|markus|daniel|kate|samantha|thomas|audrey|amélie|alice|federica|joana|catarina|xander|ellen|alva|klara|nora|sara/i;
let voices = [];
if ('speechSynthesis' in window) {
  const load = () => voices = speechSynthesis.getVoices();
  load(); speechSynthesis.addEventListener?.('voiceschanged', load);
}
function bestVoice(lang) {
  const tag = v => v.lang.replace('_', '-').toLowerCase(), want = lang.toLowerCase();
  const score = v => (tag(v) === want ? 4 : 0) + (GOOD_VOICES.test(v.name) ? 2 : 0) + (/premium|enhanced|mejorada|natural|neural/i.test(v.name + v.voiceURI) ? 3 : 0)
    - (BAD_VOICES.test(v.name) ? 10 : 0) - (/eloquence|compact/i.test(v.voiceURI || '') ? 8 : 0);
  return voices.filter(v => tag(v).startsWith(want.slice(0, 2)) || (want.startsWith('nb') && tag(v).startsWith('no')))
    .sort((x, y) => score(y) - score(x))[0];
}
let speakTimer;
function speak(text, rate = 1) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  clearTimeout(speakTimer);
  // Se espera a que acabe el pitido de acierto o fallo: así no se pisan y no se corta la primera sílaba.
  speakTimer = setTimeout(() => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = LANGS[S.lang].voice;
    // Solo se impone una voz si es de las mejoradas; si no, el móvil usa la suya, que suena menos robótica.
    const v = bestVoice(u.lang);
    if (v && /premium|enhanced|mejorada|natural|neural/i.test(v.name + v.voiceURI)) u.voice = v;
    u.rate = rate;
    speechSynthesis.speak(u);
  }, 380);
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
const back = () => history.back();

function bar(title) {
  return `<header><button class="back" id="back" aria-label="Volver">‹</button><h2>${title}</h2></header>`;
}
const wireBack = () => el('back').onclick = back;

// Botón «Instalar app»: Android ofrece un diálogo propio; en iPhone solo se puede a mano.
let installEvent = null;
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; });
addEventListener('appinstalled', () => { installEvent = null; el('install')?.remove(); el('how')?.remove(); });
const installButton = () => installed() ? '' : '<button type="button" class="wide" id="install">📲 Instalar app</button><p id="how" class="tip" hidden></p>';
function wireInstall() {
  const b = el('install');
  if (!b) return;
  b.onclick = async () => {
    if (installEvent) { const e = installEvent; installEvent = null; e.prompt(); return; }
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    el('how').textContent = ios
      ? 'En iPhone (Safari): pulsa ••• abajo a la derecha, luego Compartir, baja (o pulsa «Ver más») y elige «Añadir a pantalla de inicio» → «Añadir».'
      : 'En Android: abre esta página en Chrome (no dentro de WhatsApp u otra app), pulsa el menú ⋮ y luego «Instalar aplicación» o «Añadir a pantalla de inicio».';
    el('how').hidden = false;
  };
}

function profile(first = false) {
  current = null; theme();
  const pick = {avatar: S.avatar, color: S.color, goal: S.goal, sound: S.sound};
  show(`${first ? '<div class="done"><div class="big">✈️</div><h2>¡Bienvenido a SprachReise!</h2><p>Hazla tuya en un momento.</p></div>' : bar('Tu perfil')}
  <form id="f">
  <h3>¿Cómo te llamas?</h3><input id="in" maxlength="20" autocomplete="given-name" placeholder="Tu nombre">
  <h3>Elige tu compañero</h3><div class="choices" data-k="avatar">${AVATARS.map(x => `<button type="button" data-v="${x}">${x}</button>`).join('')}</div>
  <h3>Tu color</h3><div class="choices" data-k="color">${Object.entries(COLORS).map(([k, c]) => `<button type="button" data-v="${k}" aria-label="${k}" style="background:linear-gradient(135deg,${c[0]},${c[1]})"></button>`).join('')}</div>
  <h3>Meta diaria</h3><div class="choices" data-k="goal">${[[30,'Tranquila'],[50,'Normal'],[100,'Intensa']].map(([v, n]) => `<button type="button" data-v="${v}">${n}<small>${v} pts</small></button>`).join('')}</div>
  <h3>Sonidos</h3><div class="choices" data-k="sound"><button type="button" data-v="true">🔔 Sí</button><button type="button" data-v="false">🔕 No</button></div>
  <button class="wide">${first ? 'Empezar mi viaje' : 'Guardar'}</button></form>${installButton()}`);
  wireInstall();
  if (!first) wireBack();
  el('in').value = S.name;
  const paint = () => $.querySelectorAll('.choices button').forEach(b => b.classList.toggle('sel', String(pick[b.parentNode.dataset.k]) === b.dataset.v));
  on('.choices button', b => {
    const k = b.parentNode.dataset.k, v = b.dataset.v;
    pick[k] = k === 'goal' ? +v : k === 'sound' ? v === 'true' : v;
    if (k === 'color') { const old = S.color; S.color = v; theme(); S.color = old; }
    paint();
  });
  paint();
  el('f').onsubmit = e => {
    e.preventDefault();
    Object.assign(S, pick, {name: el('in').value.trim() || 'Viajero'}); save();
    first ? home() : back();
  };
}

function talk(c) {
  let i = 0, score = 0;
  const line = s => { const [es, de, en, fr, it, pt, nl, sv, no, da] = s.split('|'); return {es, de, en, fr, it, pt, nl, sv, no, da}; };
  const next = () => {
    if (i === c.turns.length) return done(c.name, score, c.turns.length, () => talk(c));
    const [q, ...answers] = c.turns[i].map(line), right = answers[0], opts = shuffle(answers);
    show(`${bar(c.icon + ' ' + c.name)}<progress max="${c.turns.length}" value="${i}"></progress>
    <button class="bubble" id="q"><b>${t(q)} 🔊</b><small>${q.es}</small></button><p class="hint">¿Qué contestas?</p>
    <div class="opts">${opts.map(o => `<button>${t(o)}</button>`).join('')}</div><p id="fb" class="fb"></p>`);
    wireBack(); speak(t(q)); el('q').onclick = () => speak(t(q));
    let answered = false;
    on('.opts button', (b, k) => {
      if (answered) return; answered = true;
      const ok = opts[k] === right;
      b.classList.add(ok ? 'ok' : 'bad');
      $.querySelectorAll('.opts button')[opts.indexOf(right)].classList.add('ok');
      if (ok) { score++; addXP(10); } else beep(220, 180);
      el('fb').textContent = right.es; speak(t(right)); i++; later(next, ok ? 2000 : 3500);
    });
  };
  next();
}

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
function talkAloud(u) {
  const list = shuffle([...u.words, ...u.phrases]).slice(0, 8);
  let i = 0, score = 0, rec = null;
  const next = () => {
    if (i === list.length) return done('Habla', score, list.length, () => talkAloud(u));
    const w = list[i];
    show(`${bar('Habla')}<progress max="${list.length}" value="${i}"></progress>
    <div class="prompt"><b>${t(w)}</b><small>${w.es}</small></div>
    <button class="wide alt" id="say">🔊 Escuchar</button>
    ${Recognition ? '<button class="wide" id="mic">🎤 Hablar</button>' : ''}
    <p id="fb" class="fb"></p>
    <div class="row"><button id="no">Me cuesta</button><button id="yes">Lo dije bien</button></div>
    <p class="note">El micrófono usa el reconocimiento de voz de Apple o Google, que puede enviar el audio a sus servidores. Si no funciona, repite en voz alta y puntúate tú.</p>`);
    wireBack();
    let answered = false;
    const finish = (ok, msg) => {
      if (answered) return; answered = true;
      rec?.abort(); el('fb').textContent = msg;
      if (ok) { score++; addXP(6); } i++; later(next, 1200);
    };
    el('say').onclick = () => speak(t(w), .8);
    el('yes').onclick = () => finish(true, '¡Bien!');
    el('no').onclick = () => { speak(t(w), .5); finish(false, 'La repasaremos'); };
    if (!Recognition) return;
    el('mic').onclick = () => {
      rec?.abort(); speechSynthesis?.cancel();
      const g = gen;
      rec = new Recognition(); rec.lang = LANGS[S.lang].voice; rec.maxAlternatives = 3;
      rec.onresult = e => {
        if (g !== gen || answered) return;
        const heard = [...e.results[0]].map(r => r.transcript);
        if (heard.some(h => norm(h) === norm(t(w)))) finish(true, '¡Perfecto!');
        else el('fb').textContent = `He entendido «${heard[0]}». Prueba otra vez.`;
      };
      rec.onerror = () => { if (g === gen && !answered) el('fb').textContent = 'El micrófono no está disponible. Puntúate tú abajo.'; };
      try { rec.start(); el('fb').textContent = 'Te escucho…'; } catch { el('fb').textContent = 'El micrófono no está disponible.'; }
    };
  };
  next();
}

const GAMES = [
  ['🃏','Tarjetas', u => cards(u)],
  ['✅','Elige', u => quiz(shuffle(u.words), 'Elige')],
  ['🧩','Parejas', u => pairs(u)],
  ['🎧','Escucha', u => quiz(shuffle(u.words), 'Escucha', true)],
  ['⌨️','Escribe', u => write(u)],
  ['🔤','Ordena la frase', u => order(u)],
  ['⏱️','Contrarreloj', u => timed(u)],
  ['🎤','Habla', u => talkAloud(u)],
  ['🎯','der · die · das', () => articles(), 'de'],
];

function unit(u) {
  current = u;
  const games = GAMES.filter(g => !g[3] || g[3] === S.lang);
  show(`${bar(u.icon + ' ' + u.name)}
  <p class="tip">💡 ${u.tip[S.lang] || LANGS[S.lang].tip}</p>
  <div class="grid">${games.map(g => `<button class="card game"><span class="ic">${g[0]}</span><b>${g[1]}</b></button>`).join('')}</div>
  <h3>Frases útiles</h3>
  <ul class="list">${u.phrases.map(p => `<li><div><b>${t(p)}</b><small>${p.es}</small></div><button class="say">🔊</button></li>`).join('')}</ul>`);
  wireBack();
  on('.game', (_, i) => { push('game'); games[i][2](u); });
  on('.say', (_, i) => speak(t(u.phrases[i])));
}

function done(title, score, total, again) {
  played();
  if (score >= total / 2) { confetti(); beep(523, 659, 784, 1047); }
  const stars = score === total ? 3 : score >= total * .7 ? 2 : score >= total * .4 ? 1 : 0;
  show(`${bar(title)}<div class="done"><div class="big">${score === total ? '🏆' : score >= total/2 ? '🎉' : '💪'}</div><div class="stars">${'⭐'.repeat(stars)}<span>${'⭐'.repeat(3 - stars)}</span></div>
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
      mark(w, ok); hit(ok); if (ok) { score++; addXP(5); }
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
      mark(x.w, true); hit(true); addXP(4);
      if (++found === set.length) later(() => done('Parejas', Math.max(0, set.length - errors), set.length, () => pairs(u)), 700);
    } else {
      errors++; busy = true; [a.b, b].forEach(e => e.classList.add('bad'));
      later(() => { [a.b, b].forEach(e => e.classList.remove('bad')); busy = false; }, 700);
    }
  });
}

// En francés, italiano y portugués no se penaliza olvidar un acento.
const norm = s => (['fr','it','pt'].includes(S.lang) ? s.normalize('NFD').replace(/\p{M}/gu, '') : s).toLowerCase().replace(/ß/g, 'ss').replace(/[¿?¡!.,'’]/g, '').replace(/\s+/g, ' ').trim();

function write(u) {
  const words = shuffle(u.words).slice(0, 8);
  let i = 0, score = 0;
  const next = () => {
    if (i === words.length) return done('Escribe', score, words.length, () => write(u));
    const w = words[i];
    show(`${bar('Escribe')}<progress max="${words.length}" value="${i}"></progress>
    <div class="prompt"><small>En ${LANGS[S.lang].name.toLowerCase()}:</small><b>${w.es}</b></div>
    <form id="f"><input id="in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">
    ${LANGS[S.lang].keys ? `<div class="row keys">${[...LANGS[S.lang].keys].map(c => `<button type="button">${c}</button>`).join('')}</div>` : ''}
    <button class="wide">Comprobar</button></form><p id="fb" class="fb"></p>`);
    wireBack(); el('in').focus();
    on('.keys button', b => { el('in').value += b.textContent; el('in').focus(); });
    let answered = false;
    el('f').onsubmit = e => {
      e.preventDefault();
      if (answered || !el('in').value.trim()) return; answered = true;
      const ok = norm(el('in').value) === norm(t(w));
      mark(w, ok); hit(ok); if (ok) { score++; addXP(8); }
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
    if (record) { S.best[bestKey] = score; save(); confetti(); }
    played();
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

// Cuando llega una versión nueva se recarga sola, y se comprueba al volver a la app.
if ('serviceWorker' in navigator) {
  const sw = navigator.serviceWorker;
  if (sw.controller) sw.addEventListener('controllerchange', () => location.reload(), {once: true});
  sw.register('sw.js').then(r => document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') r.update().catch(() => {});
  })).catch(() => {});
}
