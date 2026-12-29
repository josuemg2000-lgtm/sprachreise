// Koffi, la maleta viajera: se pone contenta si estudias y se enfada si la abandonas.
// Para verla sin esperar: añade ?enfado=4 a la dirección.
const forced = new URLSearchParams(location.search).get('enfado');
function idleDays() {
  if (forced !== null) return Number(forced) || 0;
  if (!S.last) return 0; // usuario nuevo: nada de broncas
  return Math.max(0, Math.round((Date.parse(day()) - Date.parse(S.last)) / 864e5));
}

const MOODS = {
  happy:   {title: '¡Así me gusta!',        text: 'Hoy ya has estudiado. Nos vemos mañana.'},
  waiting: {title: 'Te estoy esperando…',   text: 'Hoy todavía no has practicado. ¡No rompas la racha!'},
  angry:   {title: '¡Oye! ¿Y yo qué?',      text: 'Llevas {d} días sin estudiar. Alemania no se aprende sola.'},
  furious: {title: '¡¡ESTOY MUY ENFADADA!!', text: '{d} días abandonada. Ponte ahora mismo, ¡aunque sean 5 minutos!'},
};
function mood() {
  const d = idleDays();
  const key = d >= 4 ? 'furious' : d >= 2 ? 'angry' : (forced === null && S.last === day()) || !S.last ? 'happy' : 'waiting';
  return {key, d, title: MOODS[key].title, text: MOODS[key].text.replace('{d}', d)};
}

function koffi(key) {
  const mad = key === 'angry' || key === 'furious';
  const body = {happy: '#ffb020', waiting: '#ffb020', angry: '#f26a2e', furious: '#e0322f'}[key];
  const eyes = key === 'happy'
    ? '<path d="M62 98q10-14 20 0M118 98q10-14 20 0" fill="none" stroke="#2b1a10" stroke-width="7" stroke-linecap="round"/>'
    : '<g fill="#fff"><circle cx="72" cy="100" r="15"/><circle cx="128" cy="100" r="15"/></g><g fill="#2b1a10"><circle cx="74" cy="103" r="7"/><circle cx="126" cy="103" r="7"/></g>';
  const brows = mad ? '<path d="M52 74l36 14M148 74l-36 14" stroke="#2b1a10" stroke-width="9" stroke-linecap="round"/>'
    : key === 'waiting' ? '<path d="M56 78l30-6M144 78l-30-6" stroke="#2b1a10" stroke-width="6" stroke-linecap="round"/>' : '';
  const mouth = {
    happy: '<path d="M74 126q26 34 52 0z" fill="#7a1f14"/>',
    waiting: '<path d="M82 136h36" stroke="#2b1a10" stroke-width="7" stroke-linecap="round"/>',
    angry: '<path d="M76 144q24-22 48 0" fill="none" stroke="#2b1a10" stroke-width="8" stroke-linecap="round"/>',
    furious: '<path d="M72 148q28-36 56 0z" fill="#3a0d0a"/><path d="M84 136h32" stroke="#fff" stroke-width="6"/>',
  }[key];
  const steam = key === 'furious' ? '<g class="steam" fill="#fff"><circle cx="24" cy="42" r="10"/><circle cx="12" cy="24" r="7"/><circle cx="176" cy="42" r="10"/><circle cx="188" cy="24" r="7"/></g>' : '';
  return `<svg class="koffi ${key}" viewBox="0 0 200 200" role="img" aria-label="Koffi, la mascota">
    <path d="M76 46V30q0-12 12-12h24q12 0 12 12v16" fill="none" stroke="#5a3a22" stroke-width="10"/>
    <path d="M66 172v14M134 172v14" stroke="#5a3a22" stroke-width="12" stroke-linecap="round"/>
    <rect x="28" y="44" width="144" height="130" rx="30" fill="${body}"/>
    <path d="M48 52v114M152 52v114" stroke="#0002" stroke-width="10"/>
    ${brows}${eyes}${mouth}${steam}
  </svg>`;
}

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
  o.innerHTML = `<div role="alertdialog" aria-label="Koffi está enfadada">${koffi(m.key)}<h2>${m.title}</h2><p>${m.text}</p>
    <button class="wide" id="go">📚 Vale, ¡a estudiar!</button><button class="link" id="later">Luego…</button></div>`;
  document.body.append(o);
  beep(300, 220, 160);
  el('go').onclick = () => { o.remove(); study(); };
  el('later').onclick = () => o.remove();
}

if (el('flag')) home();
setTimeout(scold, 5200); // después de la intro
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible' || !el('flag')) return;
  scolded = false; home(); scold();
});
