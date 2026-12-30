// Cada nivel tiene su objetivo y su propia lección: los ejercicios cambian al subir de A1 a C2.
const GOALS = {
  saludos: 'saludar, despedirte y presentarte con educación', yo: 'decir quién eres, de dónde vienes y dónde vives',
  numeros: 'contar, preguntar precios y decir tu edad', tiempo: 'decir los días y preguntar la hora',
  comida: 'pedir en un bar y hablar de comida', casa: 'buscar piso y nombrar las cosas de casa',
  ciudad: 'moverte en transporte y pedir direcciones', compras: 'comprar, preguntar precios y pagar',
  trabajo: 'buscar empleo y hablar en tu trabajo', salud: 'explicar qué te duele y pedir cita',
  tramites: 'empadronarte y hacer papeleo', verbos: 'usar los verbos que más se repiten',
  clima: 'hablar del tiempo y las estaciones', familia: 'presentar a tu familia',
  emociones: 'contar cómo te sientes', movil: 'hablar de tu móvil, el wifi y los mensajes',
  opinion: 'dar tu opinión y rebatir con respeto', viajes: 'resolver problemas en un viaje',
  futuro: 'contar lo que hiciste y lo que harás', oficina: 'manejarte en situaciones serias del trabajo',
  ambiente: 'debatir sobre el medio ambiente', sociedad: 'entender y comentar las noticias',
  negociar: 'negociar y defender tus ideas', ciencia: 'hablar de ciencia y tecnología',
  matices: 'expresar ideas sutiles y abstractas', formal: 'escribir cartas y trámites en registro formal',
};
const STEP_NAMES = {pick: 'Elegir la palabra', back: 'Entender la palabra', hear: 'Reconocer de oído', copy: 'Copiar la palabra', spell: 'Escribir lo que oyes', type: 'Escribir de memoria',
  gap: 'Completar la frase', order: 'Ordenar la frase', phrase: 'Comprender frases habladas', dictation: 'Dictado', translate: 'Decirlo tú (escrito)'};
// [tipo, cuántos ejercicios]
const RECIPES = {
  A1: [['pick', 3], ['hear', 2], ['copy', 4], ['type', 3]],
  A2: [['hear', 2], ['copy', 2], ['spell', 3], ['type', 3], ['order', 2], ['gap', 2]],
  B1: [['spell', 3], ['type', 3], ['gap', 2], ['order', 3], ['phrase', 2], ['dictation', 2]],
  B2: [['spell', 2], ['type', 2], ['gap', 3], ['order', 2], ['phrase', 3], ['dictation', 3]],
  C1: [['type', 3], ['gap', 2], ['phrase', 2], ['dictation', 4], ['translate', 3]],
  C2: [['type', 2], ['gap', 2], ['phrase', 2], ['dictation', 4], ['translate', 4]],
};
const levelOf = u => LEVELS[UNITS.indexOf(u)] || 'A1';
const lessonKey = u => S.lang + ':' + u.id;
const lessonPassed = u => (S.lessons?.[lessonKey(u)] || 0) >= 70;

// Lista infinita y barajada: reparte sin repetir hasta agotar.
const dealer = list => { let pile = []; return () => (pile.length ? pile : (pile = shuffle(list))).pop(); };

function lesson(u) {
  const word = dealer(u.words), phrase = dealer(u.phrases);
  const steps = RECIPES[levelOf(u)].flatMap(([type, n]) => Array.from({length: n}, () => [type, ['gap', 'order', 'phrase', 'dictation', 'translate'].includes(type) ? phrase() : word()]));
  let i = 0, score = 0;

  const finish = () => {
    const pct = Math.round(score / steps.length * 100);
    S.lessons ||= {}; S.lessons[lessonKey(u)] = Math.max(S.lessons[lessonKey(u)] || 0, pct);
    if (pct >= 70) { confetti(); beep(523, 659, 784, 1047); window.react?.('complete', 500); }
    played(); save();
    show(`${bar(u.name)}<div class="done"><div class="big">${pct >= 70 ? '🏆' : '💪'}</div><h2>${pct} %</h2>
      <p>${pct >= 70 ? `¡Nivel superado! Ya sabes ${GOALS[u.id]}.` : 'Necesitas un 70 % para superarlo. ¡Otra vez!'}</p>
      <button class="wide" id="again">Repetir la lección</button><button class="wide alt" id="out">Volver</button></div>`);
    wireBack(); el('again').onclick = () => lesson(u); el('out').onclick = back;
  };

  const next = () => {
    if (i === steps.length) return finish();
    const [type, x] = steps[i], name = LANGS[S.lang].name.toLowerCase(), target = t(x);
    let answered = false;
    const frame = body => {
      show(`${bar(`${levelOf(u)} · ${u.name}`)}<progress max="${steps.length}" value="${i}"></progress>
        <p class="step">${STEP_NAMES[type]}</p>${body}<p id="fb" class="fb"></p>`);
      wireBack();
    };
    const result = (ok, correct) => {
      if (answered) return; answered = true;
      if (u.words.includes(x)) mark(x, ok);
      hit(ok); if (ok) { score++; addXP(6); }
      el('fb').textContent = ok ? '¡Correcto!' : `Era: ${correct}`;
      speak(target); i++; later(next, ok ? 1100 : 2800);
    };
    const choices = (list, right, label) => {
      const box = $.querySelector('.opts');
      const opts = shuffle([right, ...shuffle(list.filter(o => label(o) !== label(right))).slice(0, 3)]);
      box.innerHTML = opts.map(() => '<button></button>').join('');
      [...box.children].forEach((b, k) => {
        b.textContent = label(opts[k]);
        b.onclick = () => {
          if (answered) return;
          const ok = opts[k] === right;
          b.classList.add(ok ? 'ok' : 'bad'); box.children[opts.indexOf(right)].classList.add('ok');
          result(ok, label(right));
        };
      });
    };
    const written = (check, correct) => {
      el('f').onsubmit = e => {
        e.preventDefault();
        const typed = el('in').value.trim();
        if (!typed || answered) return;
        const ok = check(typed);
        el('in').className = ok ? 'ok' : 'bad';
        result(ok, correct);
      };
      on('.keys button', b => { el('in').value += b.textContent; el('in').focus(); });
    };
    const inputBox = () => `<form id="f"><input id="in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Escribe en ${name}">
      ${LANGS[S.lang].keys ? `<div class="row keys">${[...LANGS[S.lang].keys].map(c => `<button type="button">${c}</button>`).join('')}</div>` : ''}
      <button class="wide">Comprobar</button></form>`;
    const listenButtons = () => '<div class="row"><button id="say">🔊 Escuchar</button><button id="slow">🐢 Despacio</button></div>';
    const wireListen = () => { later(() => speak(target), 350); el('say').onclick = () => speak(target); el('slow').onclick = () => speak(target, .6); };

    if (type === 'pick') { frame(`<div class="prompt"><b>${x.es}</b></div><div class="opts"></div>`); choices(u.words, x, t); }
    else if (type === 'back') { frame(`<div class="prompt"><b>${target}</b></div><div class="opts"></div>`); speak(target); choices(u.words, x, o => o.es); }
    else if (type === 'hear') { frame(`${listenButtons()}<div class="opts"></div>`); wireListen(); choices(u.words, x, o => o.es); }
    else if (type === 'copy') { frame(`<div class="prompt"><b>${target}</b><small>${x.es}</small></div><p class="hint center">Cópiala letra a letra</p>${inputBox()}`); speak(target); written(v => clean(v) === clean(target), target); }
    else if (type === 'spell') { frame(`${listenButtons()}<p class="hint center">Significa «${x.es}». Escríbela.</p>${inputBox()}`); wireListen(); written(v => stripArticle(v) === stripArticle(target), target); }
    else if (type === 'type') { frame(`<div class="prompt"><b>${x.es}</b></div>${inputBox()}`); written(v => stripArticle(v) === stripArticle(target), target); }
    else if (type === 'phrase') { frame(`${listenButtons()}<div class="opts"></div>`); wireListen(); choices(UNITS.flatMap(n => n.phrases).filter(p => u.phrases.includes(p)), x, o => o.es); }
    else if (type === 'gap') {
      const parts = target.split(' ');
      const long = parts.map((w, k) => [w, k]).filter(([w]) => w.length > 2);
      const [missing, at] = long[Math.random() * long.length | 0] || [parts[0], 0];
      const bare = w => w.replace(/[^\p{L}\p{N}'’-]/gu, '');
      const others = [...new Set(u.phrases.flatMap(p => t(p).split(' ')).map(bare).filter(w => w.length > 2 && w.toLowerCase() !== bare(missing).toLowerCase()))];
      frame(`<div class="prompt"><small>${x.es}</small><b class="gapline"></b></div><div class="opts"></div>`);
      $.querySelector('.gapline').textContent = parts.map((w, k) => k === at ? '_____' : w).join(' ');
      choices(others, bare(missing), o => o);
    } else if (type === 'order') {
      const tokens = target.split(' ');
      let bank = shuffle(tokens.map((w, k) => ({w, k}))), line = [];
      if (bank.map(b => b.w).join(' ') === target) bank.reverse();
      frame(`<div class="prompt"><b>${x.es}</b></div><div class="line" id="line"></div><div class="bank" id="bank"></div><button class="wide" id="check">Comprobar</button>`);
      const draw = () => [['line', line, bank], ['bank', bank, line]].forEach(([id, from, to]) => {
        el(id).replaceChildren(...from.map((item, k) => {
          const b = document.createElement('button'); b.className = 'chip'; b.textContent = item.w;
          b.onclick = () => { if (!answered) { to.push(...from.splice(k, 1)); draw(); } };
          return b;
        }));
      });
      draw();
      el('check').onclick = () => { if (!bank.length) result(line.map(b => b.w).join(' ') === target, target); };
    } else if (type === 'dictation') {
      frame(`${listenButtons()}<p class="hint center">Escribe lo que oyes</p>${inputBox()}`); wireListen(); written(v => alike(v, target) && distance(clean(v), clean(target)) <= 3, target);
    } else {
      frame(`<div class="prompt"><small>Dilo en ${name}</small><b>${x.es}</b></div>${inputBox()}`); written(v => alike(v, target), target);
    }
  };

  // Primero se enseña, luego se pregunta.
  show(`${bar(`${levelOf(u)} · ${u.name}`)}<p class="tip">🎯 En este nivel aprendes a <b>${GOALS[u.id]}</b>.</p>
    <p class="hint">Toca cada una para oírla y fíjate bien antes de empezar.</p>
    <ul class="list study">${[...u.words, ...u.phrases].map(x => `<li><div><b>${t(x)}</b><small>${x.es}</small></div><span>🔊</span></li>`).join('')}</ul>
    <button class="wide" id="go">Empezar los ejercicios</button>`);
  wireBack();
  const all = [...u.words, ...u.phrases];
  on('.study li', (_, k) => speak(t(all[k])));
  el('go').onclick = next;
}

const unitWithLesson = unit;
unit = u => {
  unitWithLesson(u);
  if (!GOALS[u.id]) return;
  const recipe = RECIPES[levelOf(u)].map(([type]) => STEP_NAMES[type]);
  const card = document.createElement('div');
  card.className = 'lesson-card';
  card.innerHTML = `<span class="lv">${levelOf(u)}</span><b>${lessonPassed(u) ? '✅ Nivel superado' : 'Tu lección'}</b>
    <p>Aprenderás a ${GOALS[u.id]}.</p><small>${recipe.join(' · ')}</small>
    <button class="wide" id="lesson">▶ Empezar la lección</button>`;
  $.querySelector('header').after(card);
  el('lesson').onclick = () => { push('game'); lesson(u); };
  const grid = $.querySelector('.grid');
  grid?.insertAdjacentHTML('beforebegin', '<h3>Practicar más</h3>');
};
