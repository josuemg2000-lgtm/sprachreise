// Voces realistas (ElevenLabs a través de nuestro servidor). Si no están disponibles, habla el móvil.
const VOICE_URL = SB + '/functions/v1/voz';
const CLOUD_LANGS = ['de', 'en', 'fr', 'it', 'es'];
const REACTIONS = {
  complete: ['¡Nivel completado! ¡Eres increíble!', 'enthusiasm'],
  mistake: ['Uy… casi. ¡Otra vez!', 'sadness'],
  reward: ['¡Anda! ¡Has ganado un premio!', 'surprise'],
  streak: ['¡Qué racha! ¡Sigue así!', 'joy'],
  angry: ['¡Oye! ¡Llevas días sin estudiar!', 'anger'],
};
const ROLE_NAMES = {teacher: 'Profesor', narrator: 'Narrador', avatar: 'Tu personaje', mascot: 'Mascota'};
const DEFAULT_VOICE = {on: true, vol: 1, reactions: true, teacher: 'f', narrator: 'm', avatar: 'm', mascot: 'f'};
const voiceCfg = () => ({...DEFAULT_VOICE, ...(S.voice || {})});
let voiceRole = 'teacher', cloudDown = 0, seq = 0;
const urls = new Map();

// Un único reproductor, desbloqueado con el primer toque (si no, el iPhone no deja sonar).
const player = new Audio();
const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
addEventListener('pointerdown', () => { player.src = SILENCE; player.play().catch(() => {}); }, {once: true, capture: true});

const phoneSpeak = speak;
async function cloudUrl(text, lang, role, emotion) {
  const gender = voiceCfg()[role], key = [lang, role, gender, emotion, text].join('|');
  if (urls.has(key)) return urls.get(key);
  if (Date.now() < cloudDown || !navigator.onLine) return null;
  try {
    const r = await fetch(VOICE_URL, {method: 'POST', headers: {apikey: SB_KEY, 'Content-Type': 'application/json'}, body: JSON.stringify({text, lang, role, gender, emotion}), signal: AbortSignal.timeout(6000)});
    if (!r.ok) {
      // Sin clave, sin cupo o sin servicio: se usa la voz del móvil un rato, sin esperas.
      if (r.status !== 403 && r.status !== 400) cloudDown = Date.now() + 10 * 60 * 1000;
      return null;
    }
    const {url} = await r.json();
    urls.set(key, url);
    return url;
  } catch { cloudDown = Date.now() + 60 * 1000; return null; }
}

async function say(text, {lang = S.lang, role = voiceRole, emotion = 'neutral', rate = 1} = {}) {
  const cfg = voiceCfg(), mine = ++seq;
  if (!cfg.on) return;
  player.pause(); window.speechSynthesis?.cancel();
  const url = CLOUD_LANGS.includes(lang) ? await cloudUrl(text, lang, role, emotion) : null;
  if (mine !== seq) return; // ya se ha pedido otra cosa
  if (url) {
    player.src = url; player.volume = cfg.vol; // (en iPhone manda el volumen del móvil)
    player.preservesPitch = true; player.playbackRate = rate < .9 ? .72 : 1;
    try { await player.play(); return; } catch {}
  }
  if (lang === S.lang) return phoneSpeak(text, rate);
  if (!window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'es-ES'; u.volume = cfg.vol; speechSynthesis.speak(u);
}
speak = (text, rate = 1) => say(text, {rate});

let lastReaction = 0;
function react(name, delay = 1500) {
  const cfg = voiceCfg(), [text, emotion] = REACTIONS[name];
  if (!cfg.on || !cfg.reactions || Date.now() - lastReaction < 4000) return;
  lastReaction = Date.now();
  setTimeout(() => say(text, {lang: 'es', role: 'mascot', emotion}), delay);
}

// Quién habla en cada pantalla.
const roleShow = show;
show = html => { voiceRole = /class="call|class="chat|class="bubble/.test(html) ? 'narrator' : 'teacher'; roleShow(html); };

const doneWithVoice = done;
done = (title, score, total, again) => { doneWithVoice(title, score, total, again); if (score >= total * .7) react('complete', 400); };
const hitWithVoice = hit;
let wrong = 0, right = 0;
hit = ok => {
  hitWithVoice(ok);
  if (ok) { wrong = 0; if (++right % 5 === 0) react('streak'); }
  else { right = 0; if (++wrong === 3) { wrong = 0; react('mistake', 2200); } }
};

// ---------- ajustes de voz ----------
function voiceSettings() {
  const cfg = voiceCfg();
  const box = document.createElement('div');
  box.className = 'voice-box';
  const set = (k, v) => { S.voice = {...voiceCfg(), [k]: v}; save(); };
  box.innerHTML = `<h3>🔊 Voces</h3>
    <label class="switch"><span>Voces activadas</span><input type="checkbox" data-k="on" ${cfg.on ? 'checked' : ''}></label>
    <label class="switch"><span>Reacciones de la mascota</span><input type="checkbox" data-k="reactions" ${cfg.reactions ? 'checked' : ''}></label>
    <label class="switch"><span>Volumen</span><input type="range" min="0" max="1" step="0.05" value="${cfg.vol}" data-k="vol"></label>
    ${Object.entries(ROLE_NAMES).map(([k, n]) => `<label class="switch"><span>${n}</span><select data-k="${k}"><option value="f" ${cfg[k] === 'f' ? 'selected' : ''}>Femenina</option><option value="m" ${cfg[k] === 'm' ? 'selected' : ''}>Masculina</option></select></label>`).join('')}
    <div class="row"><button type="button" id="vt">▶ Probar</button><button type="button" id="vs">🐢 Probar lento</button></div>
    <small id="vstate">En iPhone, el volumen de las voces se ajusta también con los botones del móvil. Voces: elevenlabs.io</small>`;
  box.querySelectorAll('[data-k]').forEach(i => i.onchange = () => set(i.dataset.k, i.type === 'checkbox' ? i.checked : i.type === 'range' ? +i.value : i.value));
  const test = rate => { cloudDown = 0; const w = UNITS[0].phrases[0]; say(w[CLOUD_LANGS.includes(S.lang) ? S.lang : 'de'], {lang: CLOUD_LANGS.includes(S.lang) ? S.lang : 'de', role: 'teacher', rate}); };
  box.querySelector('#vt').onclick = () => test(1);
  box.querySelector('#vs').onclick = () => test(.6);
  fetch(VOICE_URL, {headers: {apikey: SB_KEY}}).then(r => r.json()).then(j => {
    if (!j.configured) box.querySelector('#vstate').textContent = 'Las voces realistas aún no están activadas: ahora habla la voz del móvil.';
  }).catch(() => {});
  return box;
}
const accountWithVoice = account;
account = () => { accountWithVoice(); $.append(voiceSettings()); };
