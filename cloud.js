// Cuentas con Google y progreso en la nube (Supabase). La clave es pública: la protección
// está en las reglas de la base de datos (cada persona solo ve su fila).
const SB = 'https://kdepricukvrghiswgygj.supabase.co';
const SB_KEY = 'sb_publishable_luYNCoFMHlZd705aiDtQ-w_JM5UO2Zq';
const SESSION = 'sprachreise-session', VERIFIER = 'sprachreise-verifier';
const appUrl = () => location.origin + location.pathname;

let session = null, googleOn = true, syncStatus = '';
try { session = JSON.parse(localStorage.getItem(SESSION)); } catch {}
const keep = s => { session = s; s ? localStorage.setItem(SESSION, JSON.stringify(s)) : localStorage.removeItem(SESSION); };

async function api(path, {method = 'GET', body, token, prefer} = {}) {
  const headers = {apikey: SB_KEY, 'Content-Type': 'application/json'};
  if (token) headers.Authorization = 'Bearer ' + token;
  if (prefer) headers.Prefer = prefer;
  const r = await fetch(SB + path, {method, headers, body: body && JSON.stringify(body), cache: 'no-store'});
  const text = await r.text();
  if (!r.ok) throw Object.assign(new Error(text), {status: r.status});
  return text ? JSON.parse(text) : null;
}
const toSession = j => ({access: j.access_token, refresh: j.refresh_token, until: Date.now() + (j.expires_in - 60) * 1000, id: j.user.id, email: j.user.email});

async function token() {
  if (Date.now() > session.until) {
    try { keep(toSession(await api('/auth/v1/token?grant_type=refresh_token', {method: 'POST', body: {refresh_token: session.refresh}}))); }
    catch (e) { if (e.status === 400 || e.status === 401) keep(null); throw e; }
  }
  return session.access;
}

// --- entrar y salir ---
const b64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function login() {
  const verifier = b64(crypto.getRandomValues(new Uint8Array(48)));
  localStorage.setItem(VERIFIER, verifier);
  const challenge = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
  location.href = `${SB}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(appUrl())}&code_challenge=${challenge}&code_challenge_method=s256`;
}
async function finishLogin() {
  const q = new URLSearchParams(location.search), code = q.get('code');
  if (!code && !q.get('error')) return;
  history.replaceState(history.state, '', appUrl());
  const verifier = localStorage.getItem(VERIFIER);
  localStorage.removeItem(VERIFIER);
  if (!code || !verifier) return toast('No se pudo entrar. Inténtalo otra vez.');
  try {
    keep(toSession(await api('/auth/v1/token?grant_type=pkce', {method: 'POST', body: {auth_code: code, code_verifier: verifier}})));
    await sync();
    toast('✅ Sesión iniciada'); home();
  } catch { toast('No se pudo entrar. Inténtalo otra vez.'); }
}

// --- mezclar el progreso del móvil con el de la nube ---
const num = x => Number(x) || 0;
function merge(remote) {
  if (!remote || !Object.keys(remote).length) return;
  const sameAccount = S.uid === session.id;
  // Otra cuenta usó antes este móvil: no se mezclan sus datos.
  if (S.uid && !sameAccount) Object.assign(S, {xp: 0, streak: 0, last: '', today: 0, boxes: {}, best: {}, calls: {}, lessons: {}, missions: {}, coins: 0, lesson: '', total: null, daily: null, name: ''});
  if (!sameAccount || !S.name) {
    if (remote.name) S.name = String(remote.name).slice(0, 20);
    if (AVATARS.includes(remote.avatar)) S.avatar = remote.avatar;
    if (COLORS[remote.color]) S.color = remote.color;
    if (num(remote.goal)) S.goal = num(remote.goal);
    if (LANGS[remote.lang]) S.lang = remote.lang;
  }
  S.xp = Math.max(num(S.xp), num(remote.xp));
  const rl = String(remote.last || '');
  if (rl > S.last) Object.assign(S, {last: rl, streak: num(remote.streak), today: num(remote.today)});
  else if (rl === S.last) Object.assign(S, {streak: Math.max(S.streak, num(remote.streak)), today: Math.max(S.today, num(remote.today))});
  for (const [k, r] of Object.entries(remote.boxes || {})) {
    const l = S.boxes[k];
    if (!l || num(r.t) > num(l.t) || (num(r.t) === num(l.t) && num(r.n) > num(l.n))) S.boxes[k] = {n: num(r.n), due: String(r.due), t: num(r.t)};
  }
  for (const [k, v] of Object.entries(remote.best || {})) S.best[k] = Math.max(num(S.best[k]), num(v));
  if (String(remote.lesson || '') > String(S.lesson || '')) S.lesson = String(remote.lesson);
  if (remote.teacher) { const mine = S.teacher; S.teacher = mine ? {...mine, errors: [...(mine.errors || []), ...(remote.teacher.errors || [])].filter((e, i, a) => a.findIndex(x => x.right === e.right && x.lang === e.lang) === i).slice(0, 40)} : remote.teacher; }
  S.missions ||= {};
  for (const [k, v] of Object.entries(remote.missions || {})) S.missions[k] = Math.max(num(S.missions[k]), num(v));
  S.coins = Math.max(num(S.coins), num(remote.coins));
  if (remote.audio && !S.audio) S.audio = remote.audio;
  if (remote.voice && !S.voice) S.voice = remote.voice;
  if (remote.hero?.model && (!S.hero?.model || S.uid !== session.id)) S.hero = remote.hero;
  S.lessons ||= {};
  for (const [k, v] of Object.entries(remote.lessons || {})) S.lessons[k] = Math.max(num(S.lessons[k]), num(v));
  S.calls ||= {};
  for (const [k, v] of Object.entries(remote.calls || {})) S.calls[k] = Math.max(num(S.calls[k]), num(v));
  S.total = {games: Math.max(num(S.total?.games), num(remote.total?.games)), combo: Math.max(num(S.total?.combo), num(remote.total?.combo))};
}

let syncing = null, dirty = false, timer;
async function upload() {
  const {uid, ...data} = S;
  await api('/rest/v1/progress?on_conflict=user_id', {method: 'POST', token: await token(), prefer: 'resolution=merge-duplicates', body: {user_id: session.id, data, updated_at: new Date().toISOString()}});
}
function sync() {
  if (!session) return Promise.resolve(false);
  return syncing ||= (async () => {
    try {
      const rows = await api('/rest/v1/progress?select=data', {token: await token()});
      merge(rows[0]?.data);
      S.uid = session.id; dirty = false;
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
      await upload();
      syncStatus = 'Progreso guardado ✅';
      return true;
    } catch { syncStatus = 'Sin conexión: se guardará más tarde'; return false; }
    finally { syncing = null; if (dirty) later2(); }
  })();
}
const later2 = () => { clearTimeout(timer); timer = setTimeout(sync, 4000); };
onSave = () => { if (session) { dirty = true; later2(); } };
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && session && dirty) sync(); });
addEventListener('online', () => sync());

function wipe() { keep(null); localStorage.removeItem(KEY); location.replace(appUrl()); }
async function logout() {
  clearTimeout(timer);
  if (!await sync()) return toast('Sin conexión: no salgo para no perder tu progreso');
  try { await api('/auth/v1/logout?scope=local', {method: 'POST', token: await token()}); } catch {}
  wipe();
}
async function removeAccount() {
  if (!confirm('¿Borrar tu cuenta y todo tu progreso? No se puede deshacer.')) return;
  try { await api('/rest/v1/rpc/delete_me', {method: 'POST', body: {}, token: await token()}); wipe(); }
  catch { toast('No se pudo borrar. Revisa la conexión.'); }
}

// --- la cuenta vive en su propia pantalla, detrás de la ruedita de Ajustes ---
function accountBox() {
  const slot = el('account');
  if (!slot) return;
  if (!session && !googleOn) { slot.innerHTML = '<small>Ahora no se puede iniciar sesión. Revisa la conexión.</small>'; return; }
  slot.innerHTML = session
    ? `<b>Sesión iniciada</b><small id="mail"></small><small>${syncStatus}</small><button type="button" class="wide alt" id="out">Cerrar sesión</button><button type="button" class="link danger" id="del">Borrar mi cuenta</button>`
    : `<b>Estás como invitado</b><small>Tu progreso solo está en este móvil. Entra para no perderlo.</small><button type="button" class="wide" id="google">Entrar con Google</button><small><a href="privacidad.html">Política de privacidad</a></small>`;
  if (!session) return void (el('google').onclick = login);
  el('mail').textContent = session.email;
  el('out').onclick = logout; el('del').onclick = removeAccount;
}
function account() {
  current = null;
  show(`${bar('Ajustes')}<div id="account" class="tip"></div>
    <button class="wide alt" id="perso">🎨 Personalizar (nombre, color, meta, sonidos)</button>`);
  wireBack(); accountBox();
  el('perso').onclick = () => { push('profile'); profile(); };
}
const basePop = window.onpopstate;
window.onpopstate = e => e.state?.v === 'profile' ? profile() : e.state?.v === 'account' ? account() : basePop(e);

// --- pantalla de entrada: Google o invitado ---
function gate() {
  if (session || S.guest || !googleOn || document.getElementById('gate')) return;
  const g = document.createElement('div'); g.id = 'gate';
  g.innerHTML = `<div class="gate-box"><img class="logo" src="logo-512.png" alt=""><h1>SprachReise</h1><p>Aprende idiomas jugando</p>
    <button class="gbtn" id="ggoogle"><b>G</b> Entrar con Google</button>
    <button class="ghost" id="gguest">Entrar como invitado</button>
    <small>Al entrar con Google aceptas la <a href="privacidad.html">política de privacidad</a>.</small><small>Versión 41</small></div>`;
  document.body.append(g);
  el('ggoogle').onclick = login;
  el('gguest').onclick = () => {
    const a = document.createElement('div'); a.className = 'modal';
    a.innerHTML = `<div role="alertdialog" aria-label="Aviso"><div class="big">⚠️</div><h2>Tu progreso no se guardará</h2>
      <p>Como invitado, tus puntos y palabras quedan solo en este móvil. Si borras la app o cambias de teléfono, se pierden.</p>
      <button class="wide" id="mgoogle">Entrar con Google</button><button class="wide alt" id="mguest">Seguir como invitado</button></div>`;
    g.append(a);
    el('mgoogle').onclick = login;
    el('mguest').onclick = () => { S.guest = true; save(); g.remove(); };
  };
}

(async () => {
  if (!new URLSearchParams(location.search).has('code')) gate();
  await finishLogin();
  gate();
  // El botón solo aparece cuando Google ya está activado en Supabase.
  try { googleOn = !!(await api('/auth/v1/settings')).external?.google; } catch {}
  if (!googleOn) document.getElementById('gate')?.remove();
  accountBox();
  // Si la nube ya trae tu nombre, no hace falta la pantalla de bienvenida.
  if (session && await sync() && !current && (el('flag') || (S.name && $.querySelector('.done h2')))) home();
})();
