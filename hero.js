// Tu propio personaje: lo creas tú y camina por el mapa a medida que avanzas.
const PARTS = {
  skin:  {label: 'Piel', colors: ['#ffdfc4', '#f1c27d', '#c68642', '#8d5524', '#5c3a1e']},
  hairStyle: {label: 'Peinado', names: {short: 'Corto', long: 'Largo', curly: 'Rizado', tail: 'Coleta', buzz: 'Rapado'}},
  hair:  {label: 'Color de pelo', colors: ['#1b1512', '#6b3e26', '#d9a441', '#c0392b', '#e9e9ee', '#7b4ddb']},
  shirt: {label: 'Camiseta', colors: ['#6d4aff', '#e0393e', '#12a5a0', '#2faa5e', '#f59f00', '#e64980', '#2b2d42']},
  pants: {label: 'Pantalón', colors: ['#2b4c7e', '#222831', '#8d6e63', '#c9b79c']},
  extra: {label: 'Accesorio', names: {none: 'Nada', glasses: 'Gafas', cap: 'Gorra', phones: 'Cascos', pack: 'Mochila', crown: 'Corona 👑'}},
};
const DEFAULT_HERO = {skin: '#f1c27d', hairStyle: 'short', hair: '#6b3e26', shirt: '#6d4aff', pants: '#2b4c7e', extra: 'pack'};
const CROWN_CITIES = 3;
const crownUnlocked = () => Object.values(S.calls || {}).filter(v => v >= 70).length >= CROWN_CITIES;

// Solo se aceptan valores de las listas (lo que venga de la nube no se pinta tal cual).
function hero() {
  const h = {...DEFAULT_HERO, ...(S.hero || {})};
  for (const [k, part] of Object.entries(PARTS))
    if (!(part.colors ? part.colors.includes(h[k]) : h[k] in part.names)) h[k] = DEFAULT_HERO[k];
  return h;
}

function heroSVG(h = hero(), headOnly = false) {
  const R = (x, y, w, ht, c, r = 6, cls = '') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${ht}" rx="${r}" fill="${c}"/>`;
  const back = {long: `<path d="M24 42q-2 40 8 46h36q10-6 8-46z" fill="${h.hair}"/>`, tail: `<path d="M68 26q26 4 16 40q-4-18-18-22z" fill="${h.hair}"/>`}[h.hairStyle] || '';
  const top = {
    short: `<path d="M24 44q-2-32 26-32t27 32q-8-14-14-16-14 10-39 16z" fill="${h.hair}"/>`,
    long: `<path d="M23 50q-4-40 27-40t27 40q-7-18-13-22-16 12-41 22z" fill="${h.hair}"/>`,
    curly: [[28,32],[36,19],[50,14],[64,19],[72,32],[76,45],[24,45],[42,22],[58,22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${h.hair}"/>`).join(''),
    tail: `<path d="M24 44q-2-32 26-32t27 32q-10-18-24-18t-29 18z" fill="${h.hair}"/>`,
    buzz: `<path d="M26 40q2-24 24-24t24 24q-10-12-24-12t-24 12z" fill="${h.hair}" opacity=".85"/>`,
  }[h.hairStyle];
  const extra = {
    glasses: '<g fill="none" stroke="#1d1b33" stroke-width="3"><circle cx="39" cy="48" r="8"/><circle cx="61" cy="48" r="8"/><path d="M47 48h6"/></g>',
    cap: `<path d="M24 34q4-24 26-24t26 24z" fill="${h.shirt}"/><path d="M60 32h28q2 8-10 8H60z" fill="${h.shirt}"/><circle cx="50" cy="10" r="4" fill="#fff"/>`,
    phones: '<path d="M22 48q-2-40 28-40t28 40" fill="none" stroke="#17c9c3" stroke-width="7"/><rect x="15" y="40" width="13" height="22" rx="6" fill="#17c9c3"/><rect x="72" y="40" width="13" height="22" rx="6" fill="#17c9c3"/>',
    crown: '<path d="M30 20l-3-18 13 9 10-13 10 13 13-9-3 18z" fill="#ffd23f" stroke="#c8931a" stroke-width="2"/>',
  }[h.extra] || '';
  const head = `${back}<circle cx="50" cy="46" r="27" fill="${h.skin}"/>${top}
    <g class="eyes" fill="#1d1b33"><circle cx="39" cy="48" r="4"/><circle cx="61" cy="48" r="4"/></g>
    <circle cx="31" cy="57" r="5" fill="#ff6b6b" opacity=".35"/><circle cx="69" cy="57" r="5" fill="#ff6b6b" opacity=".35"/>
    <path d="M41 59q9 9 18 0" fill="none" stroke="#7a2d1a" stroke-width="3.5" stroke-linecap="round"/>${extra}`;
  if (headOnly) return `<svg class="me-svg" viewBox="8 -4 84 82" aria-hidden="true">${head}</svg>`;
  return `<svg class="me-svg" viewBox="0 -4 100 144" aria-hidden="true">
    <ellipse cx="50" cy="134" rx="28" ry="5" fill="#000" opacity=".3"/>
    ${h.extra === 'pack' ? R(20, 74, 60, 36, '#e8590c', 14) : ''}
    <g class="leg l">${R(36, 100, 12, 28, h.pants)}${R(31, 124, 19, 9, '#2b2b33', 4)}</g>
    <g class="leg r">${R(52, 100, 12, 28, h.pants)}${R(50, 124, 19, 9, '#2b2b33', 4)}</g>
    <g class="arm l">${R(21, 76, 11, 28, h.shirt)}<circle cx="26.5" cy="106" r="6" fill="${h.skin}"/></g>
    <g class="arm r">${R(68, 76, 11, 28, h.shirt)}<circle cx="73.5" cy="106" r="6" fill="${h.skin}"/></g>
    ${R(30, 70, 40, 36, h.shirt, 14)}
    ${head}</svg>`;
}

// ---------- editor ----------
function heroEditor() {
  current = null;
  const pick = hero();
  show(`${bar('Tu personaje')}<div class="hero-stage" id="stage"></div>
    ${Object.entries(PARTS).map(([k, part]) => `<h3>${part.label}</h3><div class="choices" data-k="${k}">${
      part.colors
        ? part.colors.map(c => `<button type="button" data-v="${c}" aria-label="${part.label} ${c}" style="background:${c}"></button>`).join('')
        : Object.entries(part.names).map(([v, n]) => `<button type="button" data-v="${v}" ${v === 'crown' && !crownUnlocked() ? 'disabled' : ''}>${n}</button>`).join('')
    }</div>`).join('')}
    <p class="note">La corona se desbloquea al superar ${CROWN_CITIES} ciudades.</p>
    <button class="wide" id="keep">Guardar mi personaje</button>`);
  wireBack();
  const paint = () => {
    el('stage').innerHTML = heroSVG(pick);
    $.querySelectorAll('.choices button').forEach(b => b.classList.toggle('sel', pick[b.parentNode.dataset.k] === b.dataset.v));
  };
  on('.choices button', b => { pick[b.parentNode.dataset.k] = b.dataset.v; paint(); });
  el('keep').onclick = () => { S.hero = {...pick}; save(); confetti(); back(); };
  paint();
}
const openHero = () => { push('hero'); heroEditor(); };

// ---------- en el mapa ----------
function walk(me, stops, from, to) {
  const at = i => [stops[i].offsetLeft, stops[i].offsetTop];
  const [ex, ey] = at(to);
  const frames = [];
  for (let i = from; i <= to; i++) {
    const [x, y] = at(i), dx = x - ex, dy = y - ey;
    frames.push({transform: `translate(${dx}px, ${dy}px)`});
    if (i < to) { const [nx, ny] = at(i + 1); frames.push({transform: `translate(${(x + nx) / 2 - ex}px, ${(y + ny) / 2 - ey - 26}px)`}); }
  }
  me.classList.add('walking');
  me.scrollIntoView({block: 'center'});
  const anim = me.animate(frames, {duration: Math.min(5000, 1100 * (to - from)), easing: 'ease-in-out'});
  stops[to].scrollIntoView({block: 'center', behavior: 'smooth'});
  anim.onfinish = () => { me.classList.remove('walking'); confetti(); };
}

const mapWithHero = learnTab;
learnTab = () => {
  mapWithHero();
  const stops = [...$.querySelectorAll('.stop')], me = $.querySelector('.stop .me');
  const face = $.querySelector('.hero .avatar');
  if (face) { face.innerHTML = heroSVG(hero(), true); face.onclick = openHero; face.style.cursor = 'pointer'; }
  if (!S.hero) {
    const b = document.createElement('button');
    b.className = 'wide make-hero'; b.textContent = '🧍 Crea tu personaje';
    b.onclick = openHero;
    $.querySelector('.hero')?.after(b);
  }
  if (!me) return;
  me.innerHTML = heroSVG();
  const here = stops.findIndex(s => s.classList.contains('here'));
  S.walk ||= {};
  const before = S.walk[S.lang];
  if (before !== here) { S.walk[S.lang] = here; save(); }
  if (before !== undefined && here > before) walk(me, stops, before, here);
};

const profileWithHero = profile;
profile = first => {
  profileWithHero(first);
  if (first) return;
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'wide hero-btn';
  b.innerHTML = `${heroSVG(hero(), true)}<span>Cambiar mi personaje</span>`;
  b.onclick = openHero;
  $.querySelector('header').after(b);
};
const popBeforeHero = window.onpopstate;
window.onpopstate = e => e.state?.v === 'hero' ? heroEditor() : popBeforeHero(e);
if (el('flag')) home();
