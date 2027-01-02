// Sonido de todo el juego (generado en el móvil, sin descargas) y efectos visuales.
const audioCfg = () => ({music: .35, sfx: .8, ...(S.audio || {})});
let ctx, sfxBus, musicBus;
function engine() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    sfxBus = ctx.createGain(); musicBus = ctx.createGain(); musicBus.gain.value = 0;
    sfxBus.connect(ctx.destination); musicBus.connect(ctx.destination);
  }
  if (ctx.state !== 'running') ctx.resume();
  sfxBus.gain.value = S.sound ? audioCfg().sfx : 0;
  return ctx;
}
const hz = midi => 440 * 2 ** ((midi - 69) / 12);
function tone(bus, midi, at, dur, {wave = 'sine', vol = .2, slide = 0, attack = .008} = {}) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = wave; o.frequency.setValueAtTime(hz(midi), at);
  if (slide) o.frequency.exponentialRampToValueAtTime(hz(midi + slide), at + dur);
  g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + attack);
  g.gain.exponentialRampToValueAtTime(.0001, at + dur);
  o.connect(g).connect(bus); o.start(at); o.stop(at + dur + .05);
}

// [nota, segundo, duración, opciones]
const tri = {wave: 'triangle', vol: .25}, sq = {wave: 'square', vol: .08};
const SFX = {
  click: [[84, 0, .05, {wave: 'triangle', vol: .12, slide: -12}]],
  correct: [[76, 0, .14, tri], [83, .09, .28, tri]],
  wrong: [[55, 0, .18, {wave: 'sawtooth', vol: .1, slide: -3}], [50, .16, .32, {wave: 'sawtooth', vol: .1, slide: -4}]],
  coin: [[88, 0, .07, sq], [93, .06, .22, sq]],
  reward: [[72, 0, .12, tri], [76, .08, .12, tri], [79, .16, .12, tri], [84, .24, .4, tri], [91, .32, .4, {vol: .12}]],
  levelup: [[60, 0, .15, sq], [64, .1, .15, sq], [67, .2, .15, sq], [72, .3, .2, sq], [76, .42, .2, sq], [79, .54, .6, sq], [72, .54, .6, tri]],
  victory: [[67, 0, .14, tri], [67, .15, .14, tri], [67, .3, .14, tri], [72, .45, .45, tri], [70, .92, .18, tri], [72, 1.12, .8, tri], [60, .45, 1.4, {wave: 'triangle', vol: .15}], [64, 1.12, .8, {vol: .15}]],
  combo: [[72, 0, .08, sq], [76, .05, .08, sq], [79, .1, .08, sq], [84, .15, .08, sq], [88, .2, .3, sq]],
  streak: [[62, 0, .5, {wave: 'sawtooth', vol: .07, slide: 24}], [86, .4, .35, tri], [90, .5, .4, tri]],
  ring: [[81, 0, .18, {}], [76, .18, .18, {}], [81, .36, .18, {}], [76, .54, .18, {}]],
  mission: [[64, 0, .2, tri], [71, .14, .2, tri], [76, .28, .5, tri]],
};
function sfx(name) {
  if (!S.sound || !audioCfg().sfx) return;
  try { engine(); const t0 = ctx.currentTime + .01; SFX[name].forEach(([m, at, dur, o]) => tone(sfxBus, m, t0 + at, dur, o)); } catch {}
}
// Los pitidos antiguos pasan a ser estos efectos.
beep = (...n) => {
  if (n[0] <= 300 && n.length < 4) sfx(n.length === 2 ? 'wrong' : 'ring');
  else if (n.length === 4) sfx(n[0] === 523 ? 'victory' : 'ring');
};

// ---------- música ambiental: cada país la suya ----------
// bpm, pulsos por compás, tónica, acordes (semitonos desde la tónica), timbre y dibujo del acompañamiento
const MAJ = [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7]], POP = [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12]],
  MIN = [[0, 3, 7], [5, 8, 12], [7, 11, 14], [0, 3, 7]], SOFT = [[0, 7, 14], [9, 16, 21], [5, 12, 19], [7, 14, 21]];
const SONGS = {
  de: {bpm: 150, beats: 3, root: 55, chords: MAJ, wave: 'triangle', lead: [2, -1, 1, 0, 1, 2]},        // vals
  en: {bpm: 96, beats: 4, root: 57, chords: POP, wave: 'triangle', lead: [0, -1, 2, 1, -1, 2, 0, -1]},  // pop tranquilo
  fr: {bpm: 138, beats: 3, root: 57, chords: MIN, wave: 'sawtooth', lead: [0, 1, 2, 1, 2, 0]},          // musette
  it: {bpm: 176, beats: 6, root: 55, chords: MAJ, wave: 'square', lead: [0, 1, 2, 2, 1, 0]},            // tarantela
  pt: {bpm: 78, beats: 4, root: 52, chords: MIN, wave: 'triangle', lead: [2, -1, 1, 2, -1, 0, -1, -1]}, // fado
  nl: {bpm: 112, beats: 4, root: 60, chords: MAJ, wave: 'sine', lead: [0, 2, 1, 2, 0, 2, 1, -1]},       // carillón
  sv: {bpm: 72, beats: 4, root: 53, chords: SOFT, wave: 'sine', lead: [0, -1, -1, 1, -1, 2, -1, -1]},
  no: {bpm: 66, beats: 3, root: 50, chords: SOFT, wave: 'sine', lead: [1, -1, 2, -1, 0, -1]},
  da: {bpm: 100, beats: 4, root: 58, chords: POP, wave: 'sine', lead: [0, 1, -1, 2, 1, -1, 0, -1]},
};
let beat = 0, nextAt = 0, playing = '';
function musicTick() {
  if (!ctx || ctx.state !== 'running') return;
  const talking = window.micOn || window.speechSynthesis?.speaking || (!player.paused && player.currentTime > 0 && !player.ended);
  const target = !S.sound || document.hidden ? 0 : window.micOn ? 0 : audioCfg().music * (talking ? .12 : .55);
  musicBus.gain.setTargetAtTime(target, ctx.currentTime, .15);
  if (!target) { nextAt = 0; return; }
  const song = SONGS[S.lang] || SONGS.de, step = 60 / song.bpm;
  if (playing !== S.lang) { playing = S.lang; beat = 0; nextAt = 0; }
  if (nextAt < ctx.currentTime) nextAt = ctx.currentTime + .05;
  while (nextAt < ctx.currentTime + .6) {
    const inBar = beat % song.beats, bar_ = Math.floor(beat / song.beats), chord = song.chords[bar_ % 4];
    if (inBar === 0) {
      tone(musicBus, song.root - 12 + chord[0], nextAt, step * 2, {wave: 'triangle', vol: .22});
      chord.forEach(c => tone(musicBus, song.root + c, nextAt, step * song.beats, {vol: .045, attack: .25}));
    } else if (song.beats % 3 === 0 ? inBar % 3 : inBar === 2) chord.slice(1).forEach(c => tone(musicBus, song.root + c, nextAt, step * .5, {wave: song.wave, vol: .035}));
    const i = song.lead[beat % song.lead.length];
    if (i >= 0) tone(musicBus, song.root + 12 + chord[i] + (bar_ % 8 === 7 && inBar ? 2 : 0), nextAt, step * 1.4, {wave: song.wave, vol: song.wave === 'sine' ? .14 : .05, attack: .02});
    nextAt += step; beat++;
  }
}
setInterval(musicTick, 200);
addEventListener('pointerdown', e => {
  engine();
  if (e.target.closest?.('button, select, input[type=checkbox]')) sfx('click');
}, true);

// ---------- efectos visuales ----------
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let point = [innerWidth / 2, innerHeight / 2];
addEventListener('pointerdown', e => point = [e.clientX, e.clientY], true);
function sparkles([x, y] = point, n = 14) {
  if (calm()) return;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'); s.className = 'spark';
    const a = i / n * 6.28, d = 40 + Math.random() * 60;
    s.style.cssText = `left:${x}px;top:${y}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;background:hsl(${40 + Math.random() * 30} 100% ${55 + Math.random() * 30}%)`;
    document.body.append(s); setTimeout(() => s.remove(), 800);
  }
}
function floatText(text, cls = '') {
  const d = document.createElement('div'); d.className = 'float ' + cls; d.textContent = text;
  d.style.left = Math.min(Math.max(point[0], 60), innerWidth - 60) + 'px'; d.style.top = point[1] + 'px';
  document.body.append(d); setTimeout(() => d.remove(), 1100);
}
const levelOfXP = xp => Math.floor(xp / 200);
function levelUp(level) {
  sfx('levelup'); confetti();
  const d = document.createElement('div'); d.className = 'levelup';
  d.innerHTML = `<div><small>¡Subes de nivel!</small><b>${level + 1}</b><span>${RANKS[Math.min(level, RANKS.length - 1)]}</span></div>`;
  d.onclick = () => d.remove(); document.body.append(d); setTimeout(() => d.remove(), 2600);
}
const xpBeforeFx = addXP;
addXP = n => {
  const before = levelOfXP(S.xp);
  xpBeforeFx(n);
  setTimeout(() => sfx('coin'), 180);
  floatText(`+${n} XP`);
  if (levelOfXP(S.xp) > before) setTimeout(() => levelUp(levelOfXP(S.xp)), 500);
};
let row = 0;
const hitBeforeFx = hit;
hit = ok => {
  hitBeforeFx(ok);
  if (!ok) { row = 0; sfx('wrong'); document.getElementById('app').animate?.([{translate: '-8px'}, {translate: '8px'}, {translate: 0}], {duration: 260}); return; }
  row++; sfx('correct'); sparkles();
  if (row % 5 === 0) { setTimeout(() => sfx('streak'), 250); floatText(`¡Racha de ${row}!`, 'big'); }
  else if (row % 3 === 0) { setTimeout(() => sfx('combo'), 200); floatText(`Combo x${row}`, 'big'); }
};
const confettiBeforeFx = confetti;
confetti = () => { confettiBeforeFx(); sparkles([innerWidth / 2, innerHeight / 3], 24); };

// ---------- ajustes de sonido ----------
const accountBeforeFx = account;
account = () => {
  accountBeforeFx();
  const cfg = audioCfg(), box = document.createElement('div');
  box.className = 'voice-box';
  box.innerHTML = `<h3>Música y efectos</h3>
    <label class="switch"><span>Sonido del juego</span><input type="checkbox" id="snd" ${S.sound ? 'checked' : ''}></label>
    <label class="switch"><span>Música</span><input type="range" min="0" max="1" step="0.05" value="${cfg.music}" data-a="music"></label>
    <label class="switch"><span>Efectos</span><input type="range" min="0" max="1" step="0.05" value="${cfg.sfx}" data-a="sfx"></label>
    <button type="button" id="try">▶ Probar efecto</button><small style="display:block;margin-top:8px">El volumen de las voces está justo debajo.</small>`;
  box.querySelectorAll('[data-a]').forEach(i => i.oninput = () => { S.audio = {...audioCfg(), [i.dataset.a]: +i.value}; save(); engine(); });
  box.querySelector('#snd').onchange = e => { S.sound = e.target.checked; save(); engine(); };
  box.querySelector('#try').onclick = () => sfx('reward');
  const voices = $.querySelector('.voice-box');
  voices ? voices.before(box) : $.append(box);
};
