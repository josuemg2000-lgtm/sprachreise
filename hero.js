// Tu personaje: lo eliges tú y camina por el mapa a medida que avanzas.
const MODELS = {1: 'Pelo corto', 2: 'Rizado', 3: 'Melena', 4: 'Moño'};
// Solo se aceptan los de la lista (lo que venga de la nube no se pinta tal cual).
const hero = () => ({model: Object.hasOwn(MODELS, S.hero?.model) ? S.hero.model : '1'});
const heroSVG = (h = hero(), headOnly = false) => `<img class="me-svg ${headOnly ? 'head' : ''}" src="hero-${h.model}.png" alt="Tu personaje" draggable="false">`;

// ---------- elegir personaje ----------
function heroEditor() {
  current = null;
  const pick = hero();
  show(`${bar('Tu personaje')}<div class="hero-stage" id="stage"></div>
    <div class="models">${Object.entries(MODELS).map(([k, n]) => `<button type="button" data-v="${k}"><img src="hero-${k}.png" alt=""><span>${n}</span></button>`).join('')}</div>
    <button class="wide" id="keep">Elegir este personaje</button>`);
  wireBack();
  const paint = () => {
    el('stage').innerHTML = heroSVG(pick);
    $.querySelectorAll('.models button').forEach(b => b.classList.toggle('sel', b.dataset.v === pick.model));
  };
  on('.models button', b => { pick.model = b.dataset.v; paint(); });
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
  if (!S.hero?.model) {
    const b = document.createElement('button');
    b.className = 'wide make-hero'; b.textContent = '🧍 Elige tu personaje';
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
