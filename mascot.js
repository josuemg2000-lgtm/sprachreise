// Koffi: feliz mientras estudias; se enfada a los 3 días sin completar una lección y se pone furioso a los 6.
// Para verlo sin esperar: añade ?enfado=4 (enfadado) o ?enfado=7 (furioso) a la dirección.
const forced = new URLSearchParams(location.search).get('enfado');
// Para quien empieza hoy, la cuenta arranca al abrir la app por primera vez.
if (!S.lesson) { S.lesson = S.last || day(); save(); }
function idleDays() {
  if (forced !== null) return Number(forced) || 0;
  return Math.max(0, Math.round((Date.parse(day()) - Date.parse(S.lesson || day())) / 864e5));
}
// Solo terminar un juego, lección o examen devuelve la sonrisa; abrir la app no.
const playedBefore = played;
played = () => { S.lesson = day(); playedBefore(); };

const MOODS = {
  happy:   {title: '¡Así me gusta!',     text: 'Hoy ya has estudiado. Nos vemos mañana.'},
  waiting: {title: 'Te estoy esperando…', text: 'Termina una lección para mantenerme contento.'},
  angry:   {title: '¡Oye! ¿Y yo qué?',   text: 'Llevas {d} días sin terminar una lección.'},
  furious: {title: '¡¡ESTOY QUE ARDO!!', text: '{d} días sin una lección. ¡Ponte ahora, aunque sean 5 minutos!'},
};
function mood() {
  const d = idleDays();
  const key = d >= 6 ? 'furious' : d >= 3 ? 'angry' : d === 0 && S.total?.games ? 'happy' : 'waiting';
  return {key, d, title: MOODS[key].title, text: MOODS[key].text.replace('{d}', d)};
}

const FACE = {happy: 'face-happy.jpg', waiting: 'face-happy.jpg', angry: 'face-angry.jpg', furious: 'face-furious.jpg'};
const koffi = key => `<img class="koffi ${key}" src="${FACE[key]}" alt="Koffi">`;

const study = () => {
  const due = dueWords();
  push('game');
  quiz(due.length >= 4 ? shuffle(due).slice(0, 10) : shuffle(ALL).slice(0, 8), 'A estudiar');
};

const baseLearnTab = learnTab;
learnTab = () => {
  baseLearnTab();
  const m = mood(), mad = m.key === 'angry' || m.key === 'furious';
  document.body.classList.toggle('angry', mad);
  document.querySelector('link[rel="icon"]').href = FACE[m.key]; // la pestaña del navegador sí puede cambiar de cara
  const card = document.createElement('button');
  card.className = 'buddy ' + m.key;
  card.innerHTML = `${koffi(m.key)}<span><b>${m.title}</b><small>${m.text}</small></span>`;
  card.onclick = study;
  $.querySelector('.hero').before(card);
};

let scolded = false;
function scold() {
  const m = mood();
  if (scolded || (m.key !== 'angry' && m.key !== 'furious') || document.getElementById('gate') || !el('flag')) return;
  scolded = true;
  const o = document.createElement('div'); o.className = 'scold';
  o.innerHTML = `<div role="alertdialog" aria-label="Koffi está enfadado">${koffi(m.key)}<h2>${m.title}</h2><p>${m.text}</p>
    <button class="wide" id="go">📚 Vale, ¡a estudiar!</button><button class="link" id="later">Luego…</button></div>`;
  document.body.append(o);
  beep(300, 220, 160);
  window.react?.('angry', 600);
  el('go').onclick = () => { o.remove(); study(); };
  el('later').onclick = () => o.remove();
}

if (el('flag')) home();
setTimeout(scold, 5200); // después de la intro
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible' || !el('flag')) return;
  scolded = false; home(); scold();
});
