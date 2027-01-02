// Tu personaje es tu profesor: conversa, corrige, explica y recuerda lo que te cuesta.
const TEACH_URL = SB + '/functions/v1/profe';
const STYLES = {warm: 'Cariñoso', fun: 'Divertido', patient: 'Paciente', serious: 'Serio', strict: 'Exigente'};
const NATIVES = {es: 'Español', en: 'English', ro: 'Română', uk: 'Українська', ar: 'العربية', fr: 'Français'};
const SITUATIONS = {free: 'Charla libre', cafe: 'Cafetería', airport: 'Aeropuerto', flat: 'Ver un piso', doctor: 'Médico', job: 'Entrevista', office: 'Ayuntamiento', shop: 'Tienda'};
const TONE = {
  warm: ['¡Muy bien, cariño!', 'Casi, casi. Lo intentamos juntos.'], fun: ['¡Boom! Clavado.', 'Uy, se te ha escapado un duende.'],
  patient: ['Muy bien. Sin prisa.', 'Tranquilo, lo repetimos las veces que quieras.'], serious: ['Correcto.', 'Incorrecto. Revisa la forma.'],
  strict: ['Bien. Ahora más rápido.', 'No. Otra vez, con atención.'],
};

const teach = () => (S.teacher ||= {style: 'warm', native: 'es', errors: [], talks: 0});
function remember(wrong, right) {
  const m = teach();
  m.errors = [{wrong, right, lang: S.lang, t: Date.now()}, ...m.errors.filter(e => !(e.right === right && e.lang === S.lang))].slice(0, 40);
  save();
}
const difficulties = () => teach().errors.filter(e => e.lang === S.lang).slice(0, 8);
const markBeforeTeacher = mark;
mark = (w, ok) => { markBeforeTeacher(w, ok); if (!ok && w?.es) remember('', t(w)); };

// Nivel: el de la última lección superada en este idioma.
function myLevel() {
  const done = UNITS.map((u, i) => S.lessons?.[S.lang + ':' + u.id] >= 70 || learned(u.words) >= 8 ? i : -1).filter(i => i >= 0);
  return LEVELS[Math.min(UNITS.length - 1, done.length ? Math.max(...done) + 1 : 0)] || 'A1';
}

let talk_ = {log: [], scenario: 'free'}, mission = null, ticket = 0, aiReady = null;
const teacherImg = () => `hero-${hero().model}.png`;
const lineOf = s => { const [es, de, en, fr, it, pt, nl, sv, no, da] = s.split('|'); return {es, de, en, fr, it, pt, nl, sv, no, da}; };

function hush() { ticket++; window.speechSynthesis?.cancel(); player.pause(); stopListening(); stage('idle'); }
function stage(state) { const s = el('teacher-stage'); if (s) s.dataset.state = state; }
// El personaje se mueve mientras de verdad suena la voz.
function watchVoice(mine) {
  let heard = false, waited = 0;
  const tick = () => {
    if (mine !== ticket || !el('teacher-stage')) return;
    const on = window.speechSynthesis?.speaking || (!player.paused && !player.ended);
    if (on) { heard = true; stage('talking'); } else if (heard || (waited += 150) > 6000) return stage('idle');
    setTimeout(tick, 150);
  };
  tick();
}
function teacherSays(text, known) {
  const cfg = voiceCfg(), mine = ++ticket;
  if (!cfg.on) return;
  if (known) say(text, {role: 'avatar'});
  else if (window.speechSynthesis) {
    player.pause(); speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = LANGS[S.lang].voice; u.volume = cfg.vol;
    speechSynthesis.speak(u);
  }
  watchVoice(mine);
}
// Cara: parpadea siempre; la boca se mueve solo mientras suena la voz.
// Fotogramas de face-N.webp: 0 neutro, 1 boca abierta, 2 ojos cerrados, 3 sonrisa, 4 sorpresa, 5 boca medio abierta.
const FACE_MOODS = {happy: 3, celebrate: 3, sad: 4};
let blinkAt = 0, mouth = 0;
setInterval(() => {
  const stageEl = el('teacher-stage'), face = stageEl?.querySelector('.face');
  if (!face || document.hidden) return;
  const now = Date.now(), state = stageEl.dataset.state;
  let frame = FACE_MOODS[state] ?? 0;
  if (state === 'talking') frame = mouth = [0, 5, 1].filter(f => f !== mouth)[Math.random() * 2 | 0];
  else if (!(state in FACE_MOODS)) {
    if (now > blinkAt + 140) blinkAt = now + 2200 + Math.random() * 2800;
    if (now >= blinkAt) frame = 2;
  }
  face.style.backgroundPositionX = `${frame * 20}%`;
}, 110);
const note = text => { if (el('tnote')) el('tnote').textContent = text; };

// ---------- bocadillo ----------
function speech(m) {
  const box = el('speech');
  if (!box) return;
  box.replaceChildren();
  const add = (tag, cls, text) => { if (!text) return; const x = document.createElement(tag); x.className = cls; x.textContent = text; box.append(x); return x; };
  add('p', 'said', m.content);
  add('small', 'fix', m.correction && `Mejor así: ${m.correction}`);
  add('small', 'why', m.explanation);
  const tools = document.createElement('div'); tools.className = 'ttools';
  const btn = (label, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = fn; tools.append(b); };
  if (m.say) { btn('Oír', () => teacherSays(m.say, m.known)); btn('Repetir yo', () => pronounce(m.say, m.known)); }
  if (m.translation) btn('Traducir', e => { add('small', 'tr', m.translation); box.append(tools); e.target.remove(); });
  if (tools.children.length) box.append(tools);
  box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop');
}
function push_(m) { talk_.log.push(m); talk_.log = talk_.log.slice(-30); if (m.role !== 'user') speech(m); }

// ---------- pronunciación ----------
function pronounce(target, known) {
  hush(); stage('listening');
  listen(LANGS[S.lang].voice, heard => {
    const got = new Set(heard.flatMap(h => clean(h).split(' ')));
    const words = target.split(/\s+/).filter(w => clean(w));
    const missed = words.filter(w => !got.has(clean(w)));
    if (!missed.length || heard.some(h => alike(h, target))) { stage('happy'); addXP(5); sfx('correct'); note(`Te he entendido bien. ${TONE[teach().style][0]}`); }
    else { stage('sad'); sfx('wrong'); remember(heard[0], target); note(`Entendí «${heard[0]}». Practica: ${missed.join(', ')}`); }
  }, msg => {
    note(msg);
    if (!msg || msg.startsWith('🔴')) return;
    stage('idle');
    if (navigator.mediaDevices && window.MediaRecorder) offerRecording(target, known);
  });
}
// Sin reconocimiento: te grabas, te oyes y comparas con el modelo.
function offerRecording(target, known) {
  const box = el('record');
  if (!box) return;
  box.innerHTML = '<button type="button" class="wide alt">Grabarme y comparar</button><div></div>';
  box.firstChild.onclick = () => { hush(); recordVoice(url => {
    box.lastChild.innerHTML = '<div class="row"><button type="button">Mi voz</button><button type="button">El modelo</button></div>';
    const [mine, model] = box.querySelectorAll('.row button');
    const audioEl = new Audio(url);
    mine.onclick = () => audioEl.play();
    model.onclick = () => teacherSays(target, known);
    note('Escúchate y compara.');
  }, note); };
}

// ---------- misiones (diálogos guionizados y coherentes) ----------
const missionKey = p => S.lang + ':' + p.id;
function startMission(id) {
  hush();
  mission = {p: PLACES.find(p => p.id === id), i: 0, fails: 0};
  talk_.log = [];
}
function missionTurn() {
  const {p, i} = mission, [q, right] = p.turns[i].map(lineOf);
  mission.right = right;
  note('Contesta tocando, hablando o escribiendo.');
  el('record').replaceChildren();
  progress(i, p.turns.length);
  push_({role: 'assistant', content: t(q), say: t(q), known: true, translation: q.es});
  teacherSays(t(q), true);
  // Las respuestas falsas salen de otros lugares, así solo encaja una.
  const others = shuffle(PLACES.filter(x => x !== p).flatMap(x => x.turns.map(turn => lineOf(turn[1])))).slice(0, 2);
  const box = el('answers');
  box.replaceChildren(...shuffle([right, ...others]).map(o => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = t(o);
    b.onclick = () => judge([t(o)], b);
    return b;
  }));
}
function judge(heard, button) {
  if (!mission?.right || mission.busy) return;
  const target = t(mission.right);
  if (heard.some(h => alike(h, target))) {
    mission.busy = true;
    stage('happy'); hit(true); addXP(10);
    button?.classList.add('ok');
    note(`${TONE[teach().style][0]} «${mission.right.es}»`);
    say(target, {role: 'avatar'});
    const mine = mission;
    setTimeout(() => {
      if (mission !== mine || !el('answers')) return;
      mission.busy = false; mission.i++;
      mission.i < mission.p.turns.length ? missionTurn() : missionEnd();
    }, 1700);
  } else {
    mission.fails++; stage('sad'); hit(false); remember(heard[0], target);
    if (button) { button.classList.add('bad'); button.disabled = true; }
    note(`${TONE[teach().style][1]}${button ? '' : ` He entendido «${heard[0]}».`}`);
  }
}
function missionEnd() {
  const {p, fails} = mission, stars = fails === 0 ? 3 : fails <= 2 ? 2 : 1, coins = stars * 10;
  S.missions ||= {};
  const before = S.missions[missionKey(p)] || 0;
  S.missions[missionKey(p)] = Math.max(before, stars);
  S.coins = (S.coins || 0) + coins;
  addXP(stars * 10); played(); save();
  mission.right = null;
  progress(1, 1);
  stage('celebrate'); sfx('mission'); setTimeout(() => sfx('reward'), 600); confetti();
  window.react?.('complete', 1400);
  note('');
  el('speech').innerHTML = `<p class="said">¡Misión cumplida!</p><div class="medals">${[1, 2, 3].map(n => `<i class="${n <= stars ? 'on' : ''}">★</i>`).join('')}</div><small>+${coins} monedas${before ? '' : ' · lugar descubierto'}</small>`;
  el('record').replaceChildren();
  el('answers').innerHTML = '<button type="button">Repetir misión</button><button type="button">Elegir otro lugar</button>';
  const [again, other] = el('answers').children;
  again.onclick = () => { startMission(p.id); teacherScreen(); };
  other.onclick = () => { mission = null; talk_.log = []; teacherScreen(); };
  el('controls').hidden = true; el('tform').hidden = true;
  el('coins').textContent = S.coins;
}
function progress(n, total) {
  const bar_ = el('mbar');
  if (bar_) { bar_.firstElementChild.style.width = n / total * 100 + '%'; bar_.lastElementChild.textContent = total > 1 ? `${Math.min(n + 1, total)} / ${total}` : 'Completada'; }
}
function placeButtons(box) {
  box.className = 'places';
  box.replaceChildren(...PLACES.map(p => {
    const b = document.createElement('button'); b.type = 'button';
    const stars = S.missions?.[missionKey(p)] || 0;
    b.innerHTML = `<span>${p.icon}</span><b>${p.name}</b><i>${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</i>`;
    b.onclick = () => { startMission(p.id); teacherScreen(); };
    return b;
  }));
}

// ---------- conversación libre (IA) ----------
async function aiAvailable() {
  if (!session) return false;
  if (!aiReady) try { aiReady = (await (await fetch(TEACH_URL, {headers: {apikey: SB_KEY}})).json()).configured; } catch {}
  return !!aiReady;
}
async function ask(text) {
  hush();
  if (mission) return judge([text]);
  push_({role: 'user', content: text});
  teach().talks++; save();
  note(`Tú: ${text}`);
  stage('thinking');
  const mine = ++ticket;
  try {
    const r = await fetch(TEACH_URL, {method: 'POST', headers: {apikey: SB_KEY, Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json'}, signal: AbortSignal.timeout(20000),
      body: JSON.stringify({lang: S.lang, level: myLevel(), personality: teach().style, scenario: talk_.scenario, native: teach().native,
        memory: difficulties().map(e => e.right).join('; '), messages: talk_.log.filter(m => m.content).map(m => ({role: m.role, content: m.content}))})});
    if (mine !== ticket || !el('speech')) return; // te ha interrumpido o has salido
    if (!r.ok) { stage('sad'); return note(r.status === 429 ? 'Has llegado al límite de mensajes de hoy. Las misiones siguen abiertas.' : 'La inteligencia artificial no ha respondido. Inténtalo otra vez.'); }
    const a = await r.json();
    if (a.correction) remember(text, a.correction);
    push_({role: 'assistant', content: a.reply, say: a.reply, translation: a.translation, correction: a.correction, explanation: a.explanation});
    teacherSays(a.reply);
    if (a.correction) stage('sad');
  } catch { if (mine === ticket) { stage('idle'); note('Sin conexión. Inténtalo de nuevo.'); } }
}

// ---------- pantalla ----------
function teacherScreen() {
  current = null;
  const m = teach();
  const opts = (o, sel) => Object.entries(o).map(([k, n]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${n}</option>`).join('');
  const scenes = PHOTOS[S.lang], bg = scenes[mission ? PLACES.indexOf(mission.p) % scenes.length : 0];
  show(`<div class="rpg">
    <div class="hud"><button type="button" class="back" id="back" aria-label="Volver">‹</button>
      <div class="mbar" id="mbar"><i></i><span></span></div>
      <span class="pill">🪙 <b id="coins">${S.coins || 0}</b></span><button type="button" id="tgear" aria-label="Ajustes del profesor">⚙️</button></div>
    <div id="teacher-stage" data-state="idle" style="background-image:url(${bg})">
      <div id="speech" class="speech"></div>
      <div class="face" role="img" aria-label="Tu profesor" style="background-image:url(face-${hero().model}.webp)"></div>
      <span class="nameplate">${mission ? `${mission.p.name} · ${mission.p.who}` : `Tu profe · ${LANGS[S.lang].name} ${myLevel()}`}</span>
    </div>
    <p class="hint center" id="tnote"></p>
    <div id="answers"></div><div id="record"></div>
    <div class="controls" id="controls" hidden><button type="button" id="micnative">En mi idioma</button><button type="button" id="tmic" class="mic" aria-label="Hablar">🎤</button><button type="button" id="kb">Escribir</button></div>
    <form id="tform" hidden><input id="tin" autocomplete="off" maxlength="200" placeholder="Escribe aquí…"><button>Enviar</button></form>
    <div class="sheet" id="sheet" hidden><div>
      <h3>Tu profesor</h3>
      <label>Carácter<select id="sty">${opts(STYLES, m.style)}</select></label>
      <label>Te explica en<select id="nat">${opts(NATIVES, m.native)}</select></label>
      <label>Situación de la charla libre<select id="scn">${opts(SITUATIONS, talk_.scenario)}</select></label>
      <h3>Lo que más te cuesta</h3><ul class="list" id="weak"></ul>
      <h3>Diario de la conversación</h3><div id="tlog"></div>
      <button type="button" class="wide" id="closeSheet">Cerrar</button></div></div>
  </div>`);
  el('back').onclick = () => { if (mission) { mission = null; talk_.log = []; hush(); teacherScreen(); } else back(); };
  el('tgear').onclick = () => {
    hush(); el('sheet').hidden = false;
    el('weak').replaceChildren(...difficulties().map(e => { const li = document.createElement('li'); li.textContent = e.right; li.onclick = () => teacherSays(e.right); return li; }));
    el('tlog').replaceChildren(...talk_.log.map(x => { const p = document.createElement('p'); p.textContent = (x.role === 'user' ? 'Tú: ' : 'Profe: ') + x.content; return p; }));
  };
  el('closeSheet').onclick = () => el('sheet').hidden = true;
  el('sty').onchange = () => { teach().style = el('sty').value; save(); };
  el('nat').onchange = () => { teach().native = el('nat').value; save(); };
  el('scn').onchange = () => { talk_ = {log: [], scenario: el('scn').value}; mission = null; teacherScreen(); };
  el('kb').onclick = () => { el('tform').hidden = !el('tform').hidden; if (!el('tform').hidden) el('tin').focus(); };
  el('tform').onsubmit = e => { e.preventDefault(); const v = el('tin').value.trim(); if (v) { el('tin').value = ''; ask(v); } };
  const hear = (lang, handle) => () => { hush(); stage('listening'); listen(lang, handle, msg => { note(msg); if (msg && !msg.startsWith('🔴')) stage('idle'); }); };
  el('tmic').onclick = hear(LANGS[S.lang].voice, heard => mission ? judge(heard) : ask(heard[0]));
  el('micnative').onclick = hear(({es: 'es-ES', en: 'en-GB', ro: 'ro-RO', uk: 'uk-UA', ar: 'ar-SA', fr: 'fr-FR'})[m.native], heard => ask(heard[0]));

  if (mission) { el('controls').hidden = false; el('micnative').hidden = true; return missionTurn(); }
  el('mbar').hidden = true;
  const hello = `${LANGS[S.lang].hello[1]}, ${S.name}!`;
  speech(talk_.log.filter(x => x.role !== 'user').at(-1) || {content: hello, say: hello, explanation: '¿A dónde vamos hoy?'});
  placeButtons(el('answers'));
  const shown = el('speech');
  aiAvailable().then(ready => {
    if (el('speech') !== shown || mission) return;
    if (ready) { el('controls').hidden = false; note('Habla o escribe lo que quieras, o elige un lugar.'); return; }
    note(session ? 'La charla libre con inteligencia artificial aún no está activada. Las misiones sí funcionan.' : 'Para la charla libre hay que entrar con Google y activar la inteligencia artificial. Las misiones funcionan sin cuenta.');
  });
}
const openTeacher = id => {
  mission = null;
  if (typeof id === 'string') startMission(id);
  if (!el('teacher-stage')) push('teacher');
  teacherScreen();
};
const popBeforeTeacher = window.onpopstate;
window.onpopstate = e => { hush(); if (e.state?.v === 'teacher') return teacherScreen(); mission = null; return popBeforeTeacher(e); };

// Botón permanente, y el profesor también en el mapa y en las lecciones.
const fab = document.createElement('button');
fab.id = 'teacher-fab'; fab.setAttribute('aria-label', 'Hablar con tu profesor');
fab.onclick = () => openTeacher();
document.body.append(fab);
const showBeforeTeacher = show;
show = html => {
  showBeforeTeacher(html);
  fab.innerHTML = `<img src="${teacherImg()}" alt=""><span>Profe</span>`;
  fab.hidden = /id="teacher-stage"|class="call|id="f"|class="scold/.test(html);
  if (/class="tip">🎯/.test(html)) $.querySelector('header').insertAdjacentHTML('afterend', `<div class="guide"><img src="${teacherImg()}" alt=""><p>¡Vamos! Escucha bien, que luego te toca escribir. Si te atascas, pregúntame.</p></div>`);
};
addEventListener('click', e => { if (e.target.closest('.stop .me')) { e.stopPropagation(); openTeacher(); } }, true);

// Los lugares, repartidos por el mapa al otro lado del camino.
const mapBeforePlaces = learnTab;
learnTab = () => {
  mapBeforePlaces();
  const map = $.querySelector('.map'), stops = [...$.querySelectorAll('.stop')];
  if (!map) return;
  [1, 3, 6, 8, 11, 13].forEach((at, i) => {
    const stop = stops[at], p = PLACES[i];
    if (!stop || !p) return;
    const b = document.createElement('button');
    const stars = S.missions?.[missionKey(p)] || 0;
    b.type = 'button'; b.className = 'place' + (stars ? ' done' : '');
    b.style.top = stop.style.top;
    b.style[parseFloat(stop.style.left) > 50 ? 'left' : 'right'] = '3%';
    b.innerHTML = `<span>${p.icon}</span><b>${p.name}</b><i>${stars ? '★'.repeat(stars) : 'Misión'}</i>`;
    b.onclick = () => openTeacher(p.id);
    map.append(b);
  });
};
if (el('flag')) home();
