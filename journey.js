// Pistas en las frases, mapa del viaje, exámenes por llamada y charla con Koffi.

// Una pista por frase (mismo orden que las lecciones): explica sin traducir.
const PISTAS = `
Preguntas por el ánimo de alguien.|Respuesta de quien se encuentra genial.|Lo dices al conocer a una persona: te agrada.|Quieres saber el nombre del otro.
Dices tu nombre.|Cuentas en qué país naciste o creciste.|Cuentas en qué ciudad está tu casa.|Avisas de que sabes algo del idioma, pero no mucho.
Cuentas cuántos cumpleaños llevas.|Preguntas el precio de algo.|Te dicen el precio: un billete pequeño de euros.|Pides el teléfono a alguien.
Quieres saber en qué momento del día estás.|La hora de la merienda temprana, un número entre dos y cuatro.|Nombras el primer día laborable.|Despedida de quien volverá a verte al día siguiente.
Pides en una cafetería la bebida que despierta.|Has terminado y quieres pagar.|Tu estómago pide comida.|Explicas que en tu plato no quieres animal.
Estás buscando dónde vivir.|Preguntas cuánto se paga cada mes por vivir allí.|En invierno, los radiadores siguen fríos.|Necesitas el cuarto del váter y la ducha.
Buscas el lugar de los trenes.|Compras un viaje a la ciudad de la Oktoberfest.|El transporte no llega a su hora.|Indicas girar hacia el lado del corazón.
No quieres usar monedas ni billetes.|El precio se pasa mucho de tu presupuesto.|El dependiente se acerca y tú aún no quieres nada.|La prenda te queda pequeña.
Estás en busca de empleo.|Tu oficio es atender mesas.|Preguntas por tu primer día.|No has entendido y quieres oírlo otra vez.
Estás enfermo y pides un profesional.|Tienes algo que te martillea la cabeza.|Quieres reservar día y hora en la consulta.|Emergencia: hace falta un vehículo con sirena.
Vas a decir al ayuntamiento dónde vives.|Buscas la línea donde poner tu nombre a mano.|En el banco, para guardar tu sueldo.|La explicación te ha dejado perdido.
Tu gran deseo: dominar la lengua de Berlín.|Tu plan de futuro es viajar a ese país.|Preguntas si sabe el idioma de Londres.|Ofreces echar una mano.
Hace falta abrigo.|Saca el paraguas.|Preguntas si hará sol o lloverá.|Tu estación favorita es la de las vacaciones y la playa.
Cuentas cuántos chicos comparten tus padres contigo.|Ya hubo boda.|Los tuyos siguen en tu país del sur.|Preguntas por los pequeños de la casa.
Necesitas una siesta.|Algo te ha dado una gran alegría.|Te falta la gente de casa.|Intentas calmar a alguien.
Quieres conectarte y pides la clave.|No hay rayitas en tu teléfono.|Pides que te telefoneen más tarde.|Avisas de que escribirás unas líneas.
Introduces lo que tú piensas.|Ves las cosas de otra manera.|Todo varía según lo que cueste.|Le das la razón por completo.
Tu equipaje no aparece.|El avión ya no va a salir.|Quieres recuperar lo que pagaste.|Pides que te echen una mano con un problema.
Hablas de una jornada muy larga del día anterior.|Cambiarás de casa dentro de unos meses.|Esa ciudad del norte aún no la conoces.|Expresas un deseo de formarte en ese lugar.
Mandas tus papeles para optar a un puesto.|Quieres saber el último día para entregar algo.|El médico te ha dicho que hoy no trabajes.|Quieres cobrar más.
`.trim().split('\n').map(r => r.split('|'));

PISTAS.push(...HIGH_PHRASE_HINTS);
const baseUnit = unit;
unit = u => {
  baseUnit(u);
  const hints = PISTAS[UNITS.indexOf(u)];
  if (!hints) return;
  $.querySelectorAll('.list li').forEach((li, i) => {
    const p = u.phrases[i], box = li.querySelector('div');
    box.innerHTML = `<b>${t(p)}</b><small>Toca aquí para una pista 💡 (o toca una palabra)</small>`;
    box.className = 'phrase';
    let step = 0;
    box.onclick = () => {
      step = (step + 1) % 3;
      box.querySelector('small').textContent = step === 1 ? '💡 ' + hints[i] : step === 2 ? '✅ ' + p.es : 'Toca para ver una pista 💡';
      if (step === 1) speak(t(p), .7);
    };
  });
};

// ---------- el viaje ----------
const ROUTES = {
  de: ['Frankfurt','Colonia','Hamburgo','Berlín','Múnich','Dresde','Núremberg','Stuttgart'], en: ['Dublín','Londres','Mánchester','Edimburgo','Nueva York','Boston','Toronto','Sídney'],
  fr: ['Burdeos','Lyon','Marsella','Estrasburgo','París','Niza','Bruselas','Montreal'], it: ['Turín','Milán','Venecia','Florencia','Roma','Nápoles','Bolonia','Palermo'],
  pt: ['Oporto','Braga','Coímbra','Faro','Lisboa','Évora','Funchal','Río de Janeiro'], nl: ['Utrecht','Róterdam','La Haya','Eindhoven','Ámsterdam','Groninga','Maastricht','Amberes'],
  sv: ['Malmö','Gotemburgo','Upsala','Lund','Estocolmo','Visby','Umeå','Kiruna'], no: ['Stavanger','Bergen','Trondheim','Tromsø','Oslo','Ålesund','Bodø','Kristiansand'],
  da: ['Odense','Aarhus','Aalborg','Roskilde','Copenhague','Esbjerg','Skagen','Elsinor'],
};
// Etapas del viaje: [primera lección, cuántas]. Cada una acaba en una llamada-examen.
const STAGES = [[0,4],[4,4],[8,4],[12,4],[16,4],[20,2],[22,2],[24,2]];
const stageUnits = s => UNITS.slice(STAGES[s][0], STAGES[s][0] + STAGES[s][1]);
// Superada con su lección, o sabiendo ya la mayoría de sus palabras.
const unitDone = u => learned(u.words) >= 8 || (S.lessons?.[S.lang + ':' + u.id] || 0) >= 70;
const passed = s => (S.calls?.[S.lang + ':' + s] || 0) >= 70;

function journeyMap() {
  const stops = ROUTES[S.lang].flatMap((city, s) => [...stageUnits(s).map(u => ({u, s})), {call: s, city, s}]);
  const xs = [50, 76, 82, 60, 34, 18, 24], gap = 130, H = stops.length * gap + 30;
  const pos = stops.map((_, i) => [xs[i % xs.length] * 3, 60 + i * gap]);
  const done = stops.map(x => x.u ? unitDone(x.u) : passed(x.call));
  const here = Math.max(0, done.indexOf(false));
  const line = pts => pts.map(([x, y], i) => i ? `C${pts[i-1][0]} ${pts[i-1][1] + 55} ${x} ${y - 55} ${x} ${y}` : `M${x} ${y}`).join('');
  return `<h3 class="level">🗺️ Tu viaje · ${done.filter(Boolean).length} de ${stops.length} paradas</h3>
  <div class="map" style="height:${H}px">
    <svg viewBox="0 0 300 ${H}" preserveAspectRatio="none" aria-hidden="true"><path class="road" d="${line(pos)}"/><path class="walked" d="${line(pos.slice(0, here + 1))}"/></svg>
    ${stops.map((x, i) => {
      const state = done[i] ? 'done' : i === here ? 'here' : 'todo';
      const style = `left:${pos[i][0] / 3}%;top:${pos[i][1]}px`;
      const me = i === here ? `<i class="me">${S.avatar}</i>` : '';
      return x.u
        ? `<button class="stop ${state}" data-u="${UNITS.indexOf(x.u)}" style="${style}">${me}<span>${done[i] ? '✅' : x.u.icon}</span><b>${x.u.name}</b></button>`
        : `<button class="stop city ${state}" data-c="${x.call}" style="${style}">${me}<span>${done[i] ? '🏆' : '📞'}<em>${LEVELS[STAGES[x.call][0]]}</em></span><b>${x.city}</b></button>`;
    }).join('')}
  </div>`;
}

// ---------- escuchar al usuario ----------
const clean = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/ß/g, 'ss').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
function distance(a, b) {
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j-1] + 1, row[j] + 1, row[j-1] + (a[i-1] !== b[j-1]));
    row = next;
  }
  return row[b.length];
}
// El reconocimiento nunca clava la frase: se acepta si se parece lo suficiente.
const alike = (heard, target) => {
  const a = clean(heard), b = clean(target);
  return !!a && 1 - distance(a, b) / Math.max(a.length, b.length) >= .72;
};

let ear = null;
const NO_MIC = 'No puedo usar el micrófono aquí. Permite el acceso o abre la app en Safari.';
function listen(lang, onText, onStatus) {
  if (!Recognition) return onStatus(NO_MIC);
  ear?.abort(); speechSynthesis?.cancel();
  const g = gen;
  let got = false;
  const rec = ear = new Recognition();
  rec.lang = lang; rec.maxAlternatives = 3;
  rec.onresult = e => { got = true; if (g === gen) onText([...e.results[0]].map(r => r.transcript)); };
  rec.onerror = e => { got = true; if (g === gen) onStatus(e.error === 'no-speech' ? 'No te he oído. Toca y habla otra vez.' : NO_MIC); };
  rec.onend = () => { if (!got && g === gen) onStatus('No te he oído. Toca y habla otra vez.'); };
  try { rec.start(); onStatus('🔴 Te escucho…'); } catch { onStatus(NO_MIC); }
}

// ---------- examen por llamada ----------
function callExam(s) {
  const city = ROUTES[S.lang][s];
  show(`<div class="call">${koffi('happy')}<h2>Koffi te llama</h2><p>Examen de ${city} · ${LANGS[S.lang].name}</p>
    <p class="hint">Escucha y contesta. Necesitas un 70 % para aprobar.</p>
    <div class="row"><button class="hang" id="no">📵 Colgar</button><button class="answer" id="yes">📞 Contestar</button></div></div>`);
  const ring = () => { beep(880, 660, 880, 660); later(ring, 1800); };
  ring();
  el('no').onclick = back;
  el('yes').onclick = () => examRound(s);
}

function examRound(s) {
  const pool = stageUnits(s).flatMap(u => [...u.phrases, ...u.words]);
  const phrases = shuffle(stageUnits(s).flatMap(u => u.phrases));
  // Mitad de comprensión (oyes y eliges el significado), mitad de respuesta (tú lo dices).
  const questions = phrases.slice(0, 8).map((p, i) => ({p, hearing: i % 2 === 0}));
  let i = 0, score = 0;
  const next = () => {
    if (i === questions.length) return examEnd(s, Math.round(score / questions.length * 100));
    const {p, hearing} = questions[i];
    const opts = shuffle([p, ...shuffle(pool.filter(x => x.es !== p.es && x.es.includes(' '))).slice(0, 2)]);
    show(`<div class="call">${koffi('waiting')}<p class="hint">📞 En llamada · pregunta ${i + 1} de ${questions.length}</p>
      ${hearing ? `<h2>¿Qué te he dicho?</h2><div class="row"><button id="say">🔊 Repite</button><button id="text">👀 Ver texto</button></div><p class="fb" id="shown"></p>`
               : `<h2>¿Cómo dirías…?</h2><p class="ask">«${p.es}»</p>`}
      <button class="mic" id="mic">🎤</button><p class="hint" id="heard">${hearing ? 'Toca y dime en español qué significa' : 'Toca y dilo en ' + LANGS[S.lang].name.toLowerCase()}</p>
      <p class="hint">O toca la respuesta:</p>
      <div class="opts">${opts.map(o => `<button>${hearing ? o.es : t(o)}</button>`).join('')}</div><p class="fb" id="fb"></p>
      <button class="hang" id="no">📵 Colgar</button></div>`);
    el('no').onclick = back;
    let answered = false;
    const buttons = [...$.querySelectorAll('.opts button')];
    const answer = k => {
      if (answered) return; answered = true;
      const ok = opts[k] === p;
      buttons[k].classList.add(ok ? 'ok' : 'bad'); buttons[opts.indexOf(p)].classList.add('ok');
      if (ok) { score++; addXP(10); } else beep(220, 180);
      el('fb').textContent = ok ? '¡Muy bien!' : `Era: ${t(p)}`;
      speak(t(p)); i++; later(next, ok ? 1600 : 3200);
    };
    buttons.forEach((b, k) => b.onclick = () => answer(k));
    if (hearing) {
      later(() => speak(t(p)), 350);
      el('say').onclick = () => speak(t(p), .7);
      el('text').onclick = () => el('shown').textContent = t(p);
    }
    el('mic').onclick = () => !answered && listen(hearing ? 'es-ES' : LANGS[S.lang].voice, heard => {
      if (answered) return;
      if (heard.some(h => alike(h, hearing ? p.es : t(p)))) answer(opts.indexOf(p));
      else el('heard').textContent = `He entendido «${heard[0]}». Prueba otra vez o toca la respuesta.`;
    }, msg => el('heard').textContent = msg);
  };
  show(`<div class="call">${koffi('happy')}<h2 id="hi"></h2><p class="hint">Vamos a empezar…</p></div>`);
  el('hi').textContent = `${LANGS[S.lang].hello[1]}, ${S.name}!`;
  speak(LANGS[S.lang].hello[1] + ', ' + S.name);
  later(next, 1200); // después de show(): cada pantalla nueva anula los temporizadores anteriores
}

function examEnd(s, pct) {
  const key = S.lang + ':' + s, ok = pct >= 70;
  S.calls ||= {};
  S.calls[key] = Math.max(S.calls[key] || 0, pct); played(); save();
  if (ok) { confetti(); beep(523, 659, 784, 1047); }
  show(`<div class="call">${koffi(ok ? 'happy' : 'angry')}<h2>${pct} % · ${ok ? '¡Aprobado!' : 'Suspenso'}</h2>
    <p>${ok ? `Ciudad superada: ${ROUTES[S.lang][s]}. ¡Seguimos viaje!` : 'Repasa las lecciones de esta zona y vuelve a llamarme.'}</p>
    <button class="wide" id="again">📞 Llamar otra vez</button><button class="wide alt" id="out">Volver al mapa</button></div>`);
  el('again').onclick = () => callExam(s); el('out').onclick = back;
}

// ---------- charla con Koffi ----------
const currentStage = () => { const s = STAGES.findIndex((_, i) => !passed(i)); return s < 0 ? STAGES.length - 1 : s; };
function chat() {
  const m = mood();
  show(`${bar('Charla con Koffi')}<div class="chat" id="chat"></div><div class="quick">
    <button>¿Qué estudio hoy?</button><button>Enséñame una frase</button><button>¿Cómo voy?</button><button>📞 Llámame</button><button>🗣️ Conversemos</button></div>
    <button class="mic" id="mic" aria-label="Hablar con Koffi">🎤</button><p class="hint center" id="heard">Toca y pregúntame algo</p>`);
  wireBack();
  const say = (text, mine = false) => {
    const d = document.createElement('div'); d.className = 'msg' + (mine ? ' mine' : '');
    if (!mine) d.innerHTML = koffi(mood().key);
    const s = document.createElement('span'); s.textContent = text; d.append(s);
    el('chat').append(d); d.scrollIntoView({block: 'end', behavior: 'smooth'});
    return s;
  };
  say(`¡${LANGS[S.lang].hello[1]}, ${S.name}! ${m.text}`);
  const reply = (text, voice) => { say(text); speak(voice || text); };
  // Koffi pregunta en el idioma que estudias y escucha tu respuesta.
  let turn = null;
  const askTurn = () => {
    const c = TALKS[Math.random() * TALKS.length | 0];
    const [q, right] = c.turns[Math.random() * c.turns.length | 0].map(x => {
      const [es, de, en, fr, it, pt, nl, sv, no, da] = x.split('|'); return {es, de, en, fr, it, pt, nl, sv, no, da};
    });
    turn = {q, right, tries: 0};
    const msg = say(`${t(q)} (toca para oírlo)`);
    msg.onclick = () => speak(t(q));
    speak(t(q));
    say(`Contéstame: «${right.es}»`);
    el('heard').textContent = 'Toca el micrófono y contesta en ' + LANGS[S.lang].name.toLowerCase();
  };
  const judge = heard => {
    say(heard[0], true);
    if (heard.some(h => alike(h, t(turn.right)))) {
      addXP(10); hit(true); turn = null; say('✅ ¡Perfecto! Te he entendido. Otra más…'); later(askTurn, 1200);
    } else if (++turn.tries < 2) {
      say(`Casi. Se dice: «${t(turn.right)}». Repítelo.`); speak(t(turn.right), .7);
    } else {
      say(`Se dice «${t(turn.right)}». Seguimos con otra.`); turn = null; later(askTurn, 1500);
    }
  };
  const actions = [];
  const command = heard => {
    const text = clean(heard.join(' '));
    say(heard[0], true);
    const i = /llama|examen/.test(text) ? 3 : /convers|pregunta|habla/.test(text) ? 4 : /frase/.test(text) ? 1 : /como voy|puntos|progreso/.test(text) ? 2 : /estudi|leccion|hago/.test(text) ? 0 : -1;
    if (i < 0) return reply('No te he entendido. Di «qué estudio», «una frase», «cómo voy», «llámame» o «conversemos».');
    actions[i]();
  };
  el('mic').onclick = () => listen(turn ? LANGS[S.lang].voice : 'es-ES', heard => {
    el('heard').textContent = '';
    turn ? judge(heard) : command(heard);
  }, msg => el('heard').textContent = msg);
  on('.quick button', (b, i) => { say(b.textContent, true); actions[i](); });
  [0, 1, 2, 3, 4].forEach(i => actions[i] = () => {
    turn = null;
    later(() => {
      const s = currentStage(), units = stageUnits(s);
      if (i === 0) {
        const u = units.find(u => !unitDone(u));
        const msg = say(u ? `Toca «${u.name}», te faltan ${8 - learned(u.words)} palabras. ¡Púlsame aquí!` : `Ya dominas esta zona. Toca aquí y haz el examen de ${ROUTES[S.lang][s]}.`);
        msg.onclick = () => { if (u) { push('unit'); unit(u); } else { push('game'); callExam(s); } };
      } else if (i === 1) {
        const k = Math.random() * UNITS.length | 0, j = Math.random() * 4 | 0, p = UNITS[k].phrases[j];
        const msg = say(`«${t(p)}» — Pista: ${PISTAS[k][j]} (tócame para la respuesta)`);
        speak(t(p), .8);
        msg.onclick = () => msg.textContent = `«${t(p)}» significa: ${p.es}`;
      } else if (i === 2) {
        const cities = STAGES.filter((_, i) => passed(i)).length;
        say(`Llevas ${S.xp} puntos, ${learned(ALL)} palabras, ${streakNow()} días seguidos y ${cities} de ${STAGES.length} ciudades superadas.`);
      } else if (i === 3) { push('game'); callExam(s); }
      else askTurn();
    }, 450);
  });
}

// Koffi reacciona mientras juegas.
function cheer(text, key) {
  document.querySelector('.cheer')?.remove();
  const d = document.createElement('div'); d.className = 'cheer';
  d.innerHTML = koffi(key) + `<span>${text}</span>`;
  document.body.append(d); setTimeout(() => d.remove(), 1500);
}
const baseHit = hit;
let streakOk = 0, fails = 0;
hit = ok => {
  baseHit(ok);
  if (ok) { fails = 0; if (++streakOk % 3 === 0) cheer(['¡Genial!','¡Vas lanzado!','¡Así se hace!'][streakOk / 3 % 3], 'happy'); }
  else { streakOk = 0; cheer(++fails >= 3 ? '¡Concéntrate!' : '¡Casi! Otra vez', fails >= 3 ? 'angry' : 'waiting'); }
};

const homeBeforeMap = learnTab;
learnTab = () => {
  homeBeforeMap();
  $.querySelectorAll('.level, .path').forEach(x => x.remove());
  $.insertAdjacentHTML('beforeend', journeyMap());
  on('.stop[data-u]', b => { push('unit'); unit(UNITS[b.dataset.u]); });
  on('.stop[data-c]', b => { push('game'); callExam(Number(b.dataset.c)); });
  const buddy = $.querySelector('.buddy');
  if (buddy) { buddy.onclick = () => { push('game'); chat(); }; buddy.querySelector('small').textContent += ' · Tócame para hablar 💬'; }
};
if (el('flag')) home();
