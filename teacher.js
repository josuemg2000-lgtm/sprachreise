// Tu personaje es tu profesor: conversa, corrige, explica y recuerda lo que te cuesta.
const TEACH_URL = SB + '/functions/v1/profe';
const STYLES = {warm: 'Cariñoso', fun: 'Divertido', patient: 'Paciente', serious: 'Serio', strict: 'Exigente'};
const NATIVES = {es: 'Español', en: 'English', ro: 'Română', uk: 'Українська', ar: 'العربية', fr: 'Français'};
const SITUATIONS = {free: '💬 Charla libre', cafe: '☕ Cafetería', airport: '✈️ Aeropuerto', flat: '🏠 Ver un piso', doctor: '🩺 Médico', job: '💼 Entrevista', office: '📄 Ayuntamiento', shop: '🛒 Tienda'};
// Sin IA, cada situación usa los diálogos preparados.
const SCRIPT = {flat: 0, doctor: 1, job: 2, office: 3};
const TONE = {
  warm: ['¡Muy bien, cariño! 💜', 'Casi, casi. Lo intentamos juntos.'], fun: ['¡BOOM! Clavado 🎯', 'Uy, se te ha escapado un duende 🧌'],
  patient: ['Muy bien. Sin prisa.', 'Tranquilo, lo repetimos las veces que quieras.'], serious: ['Correcto.', 'Incorrecto. Revise la forma.'],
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

let talk_ = {log: [], scenario: 'free'}, scripted = null, ticket = 0;
const teacherImg = () => `hero-${hero().model}.png`;

function hush() { ticket++; window.speechSynthesis?.cancel(); player.pause(); ear?.abort(); stage('idle'); }
function stage(state, emoji = '') {
  const s = el('teacher-stage');
  if (!s) return;
  s.dataset.state = state;
  s.querySelector('.mood').textContent = emoji;
}
// Habla en el idioma que estudias (voz realista si es una frase de la app; si no, la del móvil).
function teacherSays(text, known) {
  const cfg = voiceCfg(), mine = ++ticket;
  if (!cfg.on) return;
  stage('talking');
  const end = () => mine === ticket && stage('idle');
  if (known) { say(text, {role: 'avatar'}); setTimeout(end, 600 + text.length * 70); return; }
  if (!window.speechSynthesis) return end();
  player.pause(); speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = LANGS[S.lang].voice; u.volume = cfg.vol; u.onend = end; u.onerror = end;
  speechSynthesis.speak(u);
}

function bubble(m) {
  const d = document.createElement('div');
  d.className = 'tmsg' + (m.role === 'user' ? ' mine' : '');
  const p = document.createElement('p'); p.textContent = m.content; d.append(p);
  const add = (cls, text) => { if (!text) return; const x = document.createElement('small'); x.className = cls; x.textContent = text; d.append(x); };
  add('fix', m.correction && `✏️ ${m.correction}`);
  add('why', m.explanation && `💡 ${m.explanation}`);
  if (m.role !== 'user') {
    const tools = document.createElement('div'); tools.className = 'ttools';
    const btn = (label, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = fn; tools.append(b); return b; };
    if (m.say) {
      btn('🔊', () => teacherSays(m.say, m.known));
      btn('🎤 Repetir', () => pronounce(m.say));
    }
    if (m.translation) btn('🌍 Traducir', function () { add('tr', m.translation); this.remove(); });
    if (tools.children.length) d.append(tools);
  }
  el('tlog').append(d);
  d.scrollIntoView({block: 'end', behavior: 'smooth'});
}
function push_(m) { talk_.log.push(m); talk_.log = talk_.log.slice(-30); if (el('tlog')) bubble(m); }
const note = text => { if (el('tnote')) el('tnote').textContent = text; };

// Pronunciación: dice qué palabras no se han entendido.
function pronounce(target) {
  hush(); stage('listening', '👂');
  listen(LANGS[S.lang].voice, heard => {
    const got = new Set(heard.flatMap(h => clean(h).split(' ')));
    const words = target.split(/\s+/).filter(w => clean(w));
    const missed = words.filter(w => !got.has(clean(w)));
    const score = Math.round((1 - missed.length / words.length) * 100);
    if (heard.some(h => alike(h, target)) || !missed.length) { stage('happy', '🎉'); addXP(5); note(`Pronunciación: ${Math.max(score, 90)} %. ${TONE[teach().style][0]}`); }
    else { stage('sad', '🤔'); remember(heard[0], target); note(`Entendí «${heard[0]}» (${score} %). Practica: ${missed.join(', ')}`); }
  }, msg => { note(msg); stage('idle'); });
}

// ---------- sin IA: diálogos preparados ----------
const lineOf = s => { const [es, de, en, fr, it, pt, nl, sv, no, da] = s.split('|'); return {es, de, en, fr, it, pt, nl, sv, no, da}; };
function scriptedQuestion() {
  const k = SCRIPT[talk_.scenario] ?? (Math.random() * TALKS.length | 0);
  const turn = TALKS[k].turns[Math.random() * TALKS[k].turns.length | 0].map(lineOf);
  scripted = {q: turn[0], right: turn[1]};
  push_({role: 'assistant', content: t(scripted.q), say: t(scripted.q), known: true, translation: scripted.q.es, explanation: `Contéstame: «${scripted.right.es}»`});
  teacherSays(t(scripted.q), true);
}
function scriptedAnswer(text) {
  const q = clean(text);
  const asked = /que significa|como se dice|explica|que es/.test(q);
  if (asked) {
    const word = ALL.find(w => q.includes(clean(t(w)).replace(/^(der|die|das|the|le|la|il|o|a|de|het) /, '')) || q.includes(clean(w.es.replace(/^(el|la|los|las) /, ''))));
    const u = word && UNITS.find(n => n.words.includes(word));
    push_({role: 'assistant', content: word ? `${t(word)} = ${word.es}` : 'Esa no la tengo apuntada.', say: word && t(word), known: !!word, explanation: u ? (u.tip[S.lang] || LANGS[S.lang].tip) : 'Con la inteligencia artificial activada podré explicarte cualquier cosa.'});
    return;
  }
  if (!scripted) return scriptedQuestion();
  const ok = alike(text, t(scripted.right));
  if (ok) { stage('happy', '😄'); addXP(8); push_({role: 'assistant', content: TONE[teach().style][0]}); scripted = null; setTimeout(() => el('tlog') && scriptedQuestion(), 900); }
  else {
    stage('sad', '🤔'); remember(text, t(scripted.right));
    push_({role: 'assistant', content: `${TONE[teach().style][1]}`, correction: t(scripted.right), say: t(scripted.right), known: true, translation: scripted.right.es});
  }
}

// ---------- con IA ----------
async function ask(text) {
  hush();
  push_({role: 'user', content: text});
  teach().talks++; save();
  if (!session) return scriptedAnswer(text);
  stage('thinking', '💭');
  const mine = ++ticket;
  try {
    const r = await fetch(TEACH_URL, {method: 'POST', headers: {apikey: SB_KEY, Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json'}, signal: AbortSignal.timeout(20000),
      body: JSON.stringify({lang: S.lang, level: myLevel(), personality: teach().style, scenario: talk_.scenario, native: teach().native,
        memory: difficulties().map(e => e.right).join('; '), messages: talk_.log.filter(m => m.content).map(m => ({role: m.role, content: m.content}))})});
    if (mine !== ticket || !el('tlog')) return; // te ha interrumpido o has salido
    if (!r.ok) {
      note(r.status === 429 ? 'Has llegado al límite de hoy con la IA: seguimos con diálogos preparados.' : 'La inteligencia artificial aún no está disponible: seguimos con diálogos preparados.');
      stage('idle'); return scriptedAnswer(text);
    }
    const a = await r.json();
    if (a.correction) remember(text, a.correction);
    push_({role: 'assistant', content: a.reply, say: a.reply, translation: a.translation, correction: a.correction, explanation: a.explanation});
    teacherSays(a.reply);
    stage('talking', {joy: '😄', surprise: '😮', sadness: '🤗', enthusiasm: '🤩'}[a.emotion] || '');
  } catch { if (mine === ticket) { stage('idle'); note('Sin conexión: seguimos con diálogos preparados.'); scriptedAnswer(text); } }
}

// ---------- pantalla ----------
function teacherScreen() {
  current = null;
  const m = teach();
  const opts = (o, sel) => Object.entries(o).map(([k, n]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${n}</option>`).join('');
  show(`${bar('Tu profesor')}
    <div id="teacher-stage" data-state="idle"><span class="mood"></span><img src="${teacherImg()}" alt="Tu profesor"></div>
    <div class="tsettings">
      <label>Situación<select id="scn">${opts(SITUATIONS, talk_.scenario)}</select></label>
      <label>Carácter<select id="sty">${opts(STYLES, m.style)}</select></label>
      <label>Te explica en<select id="nat">${opts(NATIVES, m.native)}</select></label>
    </div>
    <p class="hint center">Nivel ${myLevel()} · ${LANGS[S.lang].name}${session ? '' : ' · entra con Google para conversar con inteligencia artificial'}</p>
    <div id="tlog"></div><p class="hint center" id="tnote"></p>
    <form id="tform"><button type="button" id="tmic" aria-label="Hablar">🎤</button><input id="tin" autocomplete="off" maxlength="200" placeholder="Escribe o pregunta…"><button aria-label="Enviar">➤</button></form>
    <div class="row"><button type="button" id="micnative">🎤 En mi idioma</button><button type="button" id="stop">✋ Para</button></div>
    ${difficulties().length ? `<h3>Lo que más te cuesta</h3><ul class="list" id="weak"></ul>` : ''}`);
  wireBack();
  talk_.log.forEach(bubble);
  difficulties().forEach(e => { const li = document.createElement('li'); li.textContent = e.right; li.onclick = () => teacherSays(e.right); el('weak').append(li); });
  el('scn').onchange = () => { talk_ = {log: [], scenario: el('scn').value}; scripted = null; hush(); teacherScreen(); };
  el('sty').onchange = () => { teach().style = el('sty').value; save(); };
  el('nat').onchange = () => { teach().native = el('nat').value; save(); };
  el('tform').onsubmit = e => { e.preventDefault(); const v = el('tin').value.trim(); if (v) { el('tin').value = ''; ask(v); } };
  const hear = lang => () => { hush(); stage('listening', '👂'); listen(lang, heard => { note(''); ask(heard[0]); }, msg => { note(msg); if (!msg.startsWith('🔴')) stage('idle'); }); };
  el('tmic').onclick = hear(LANGS[S.lang].voice);
  el('micnative').onclick = hear(({es: 'es-ES', en: 'en-GB', ro: 'ro-RO', uk: 'uk-UA', ar: 'ar-SA', fr: 'fr-FR'})[m.native]);
  el('stop').onclick = hush;
  if (!talk_.log.length) {
    const hello = `${LANGS[S.lang].hello[1]}, ${S.name}!`;
    push_({role: 'assistant', content: hello, say: hello, explanation: `Soy tu profesor de ${LANGS[S.lang].name.toLowerCase()}. Háblame o escribe; si quieres que me calle, pulsa «Para».`});
    if (!session) setTimeout(() => el('tlog') && !scripted && scriptedQuestion(), 1200);
    else teacherSays(hello);
  }
}
const openTeacher = () => { if (el('tlog')) return; push('teacher'); teacherScreen(); };
const popBeforeTeacher = window.onpopstate;
window.onpopstate = e => { hush(); return e.state?.v === 'teacher' ? teacherScreen() : popBeforeTeacher(e); };

// Botón permanente, y el profesor también en el mapa y en las lecciones.
const fab = document.createElement('button');
fab.id = 'teacher-fab'; fab.setAttribute('aria-label', 'Hablar con tu profesor');
fab.onclick = openTeacher;
document.body.append(fab);
const showBeforeTeacher = show;
show = html => {
  showBeforeTeacher(html);
  fab.innerHTML = `<img src="${teacherImg()}" alt=""><span>Profe</span>`;
  fab.hidden = /id="teacher-stage"|class="call|id="f"|class="scold/.test(html);
  if (/class="tip">🎯/.test(html)) $.querySelector('header').insertAdjacentHTML('afterend', `<div class="guide"><img src="${teacherImg()}" alt=""><p>¡Vamos! Escucha bien, que luego te toca escribir. Si te atascas, pregúntame.</p></div>`);
};
addEventListener('click', e => { if (e.target.closest('.stop .me')) { e.stopPropagation(); openTeacher(); } }, true);
if (el('flag')) home();
