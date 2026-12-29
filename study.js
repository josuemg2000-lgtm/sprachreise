// Pistas al tocar una palabra, y juegos donde hay que demostrar que te la sabes.

// Una pista por palabra (mismo orden que las lecciones): se acerca al significado sin decirlo.
const PISTAS_PALABRAS = `
lo primero que dices al ver a alguien|lo que dices al marcharte|saludo de cuando desayunas|saludo de después de comer|lo que dices antes de dormir|la palabra mágica al pedir algo|lo que dices cuando te hacen un favor|lo que dices si pisas a alguien|lo contrario de negar|lo que respondes para rechazar|despedida de quien volverá en un rato|lo que pone el felpudo de una casa
quien está hablando|la persona con la que hablas|un chico del que hablas|una chica de la que hablas|tú y yo juntos|lo que pone en tu DNI junto al apellido|España o Alemania lo son|Oviedo o Berlín lo son|los años que has cumplido|lo que hablas para comunicarte|alguien con quien quedas y te ríes|tierra de la paella y la siesta
el dedo índice solo|los ojos de una cara|las patas de un trípode|las estaciones del año|los dedos de una mano|media docena|los días de una semana|las patas de una araña|los jugadores de béisbol|los dedos de las dos manos|los dedos de manos y pies|los años de un siglo
el día que cuesta empezar|el segundo día de la semana|el día de en medio|la víspera del viernes|el día que todos esperan|primer día del fin de semana|día de descanso y comida familiar|el día en que estás|el día que viene|el día que ya pasó|siete días juntos|lo que marca un reloj
se hace con harina y se hornea|sale del grifo|la dan las vacas|bebida negra que despierta|fruta de Blancanieves|el filete lo es|nada en el mar y se come|se hace con leche y a los ratones les gusta|lo pone la gallina|lechuga, zanahoria y compañía|lo dulce que dan los árboles|grano blanco de la paella
donde vives, con tejado|vivienda dentro de un edificio|cuarto con su puerta|donde se preparan las comidas|donde te duchas|donde duermes|donde pones los platos|donde te sientas|se abre para entrar|deja pasar la luz|abre la cerradura|pago de cada mes al casero
donde paran los trenes|va sobre raíles|transporte grande con ruedas por la ciudad|tren que va bajo tierra|de donde salen los aviones|papel que te deja viajar|por donde andan los coches|el lado del corazón|el lado con el que casi todos escriben|sin girar a ningún lado|donde esperas el autobús|cuando algo llega tarde
local donde venden cosas|tienda enorme de comida|monedas y billetes|lo que cuesta algo|que cuesta poco|que cuesta mucho|que puedes entrar|que no puedes entrar|para llevar la compra|plástico para pagar|con monedas y billetes en la mano|lo que te pones para vestir
lo que haces para ganar dinero|quien manda en la oficina|quien trabaja a tu lado|negocio donde trabaja gente|papel que firmas para trabajar|dinero que cobras al mes|sala con mesas y ordenadores|hoja con tu experiencia|charla para que te contraten|semanas para descansar|varias personas hablando en una sala|las horas en que te toca trabajar
lleva bata y cura|edificio con urgencias|donde compras pastillas|lo que sientes al golpearte|donde está el cerebro|donde va la comida al tragar|temperatura alta del cuerpo|pastillas o jarabe|hora reservada con alguien|lo que paga tus visitas al médico|quien no está sano|lo que pides si no puedes solo
casa del alcalde|ventanilla donde anotan quién vive dónde|apuntar tu domicilio en la ciudad|librito para cruzar fronteras|hoja con huecos para rellenar|tu nombre escrito a mano|donde el banco guarda tu dinero|lo que pagas al Estado|papel que te deja hacer algo|calle y número|el nombre de familia|el día en que celebras tus años
existir de una manera|poseer algo|moverse hacia un sitio|llegar hasta aquí|realizar algo|meter alimento en la boca|tragar un líquido|usar la voz|coger conocimientos nuevos|desear algo|ser capaz|hacer falta algo
lo que anuncian en las noticias: sol o lluvia|estrella que calienta|agua que cae del cielo|copos blancos de invierno|aire que mueve las hojas|algodón gris en el cielo|como el hielo|como el fuego|cuando salen las flores|época de playa|cuando caen las hojas|época de abrigo y bufanda
padres, hijos y abuelos juntos|la mujer que te dio a luz|el marido de tu madre|chico con tus mismos padres|chica con tus mismos padres|tu niño|tu niña|tu madre y tu padre|el padre de tu padre|la madre de tu madre|con quien compartes tu vida|persona muy pequeña
con una sonrisa enorme|con ganas de llorar|con ganas de cama|con el corazón acelerado|en paz, sin prisas|echando humo|con la boca abierta por algo inesperado|dándole vueltas a un problema|satisfecho con lo que hay|sin nada que hacer|lo que sientes ante un monstruo|lo que sientes en una fiesta
aparato de bolsillo para llamar|cifras que marcas para llamar|texto corto que mandas|cuando suena y contestas|carta que viaja por internet|clave secreta|cable para dar energía|lo que se gasta y hay que recargar|cristal donde ves las cosas|internet sin cables|programa del teléfono|las rayitas de señal
lo que piensas sobre algo|palabra para llevar la contraria|para añadir otra cosa|para sacar una consecuencia|a pesar de que|ni sí ni no|sin ninguna duda|el punto a favor|el punto en contra|que pesa mucho en una decisión|que puede pasar|el porqué de algo
maletas y bultos de un viaje|caja con ruedas para la ropa|viaje en avión|cuando algo se anula|cuando te devuelven el dinero|apartar una habitación o asiento|línea entre dos países|donde revisan lo que traes|que no sabes dónde está|que alguien se lo llevó sin permiso|lo que pones en comisaría|sitio donde dormir de viaje
los doce meses siguientes|los doce meses que ya pasaron|en un tiempo anterior|más tarde|ha pasado antes de lo esperado|aún falta|en todas las ocasiones|en ninguna ocasión|muchas veces|lo que ves al dormir o deseas mucho|adonde quieres llegar|lo que ganas tras hacer algo muchas veces
papeles para optar a un puesto|aprender un oficio|diploma al terminar estudios|fecha límite|trabajo que te mandan hacer|quien compra o contrata|papel con lo que hay que pagar|cuando se rompe el contrato|tiempo trabajado de más|papel del médico para no trabajar|hoja con el desglose del sueldo|subir de puesto
`.trim().split('\n').map(r => r.split('|'));

PISTAS_PALABRAS.push(...HIGH_WORD_HINTS);

const stripArticle = s => clean(s.replace(/\(.*?\)/g, ' ')).replace(/^(der|die|das|the|le|la|les|l|il|lo|i|gli|o|a|os|as|de|het|el|los|las|to|en|ett|et|ei) /, '');

const clueIndex = new Map();
UNITS.forEach((u, i) => u.words.forEach((w, j) => {
  const clue = PISTAS_PALABRAS[i]?.[j];
  if (!clue) return;
  for (const lang of ['es', ...Object.keys(LANGS)]) {
    for (const key of [clean(w[lang]), stripArticle(w[lang])]) if (key && !clueIndex.has(lang + ':' + key)) clueIndex.set(lang + ':' + key, {w, clue});
  }
}));

function findClue(text) {
  const keys = [clean(text), stripArticle(text)];
  for (const lang of [S.lang, 'es']) for (const k of keys) {
    const hit = clueIndex.get(lang + ':' + k);
    if (hit) return {...hit, lang};
  }
}

function showClue(text) {
  const found = findClue(text);
  if (!found) return false;
  document.querySelector('.clue')?.remove();
  const d = document.createElement('div'); d.className = 'clue';
  // Si la palabra está en español, además se asoma el principio de la traducción.
  const extra = found.lang === 'es' ? ` · En ${LANGS[S.lang].name.toLowerCase()} empieza por «${stripArticle(t(found.w)).slice(0, 2)}…»` : '';
  d.textContent = `💡 ${text}: ${found.clue}${extra}`;
  document.body.append(d);
  d.onclick = () => d.remove();
  clearTimeout(showClue.timer); showClue.timer = setTimeout(() => d.remove(), 6000);
  return true;
}

// Toque en la palabra preguntada; dedo mantenido en cualquier respuesta.
const WORDS = '.prompt > b:not(#word), .big-card b, .flash b, .w';
let press = null, pressed = false;
$.addEventListener('click', e => {
  if (pressed) { pressed = false; e.stopPropagation(); e.preventDefault(); return; }
  const el_ = e.target.closest(WORDS);
  if (el_ && showClue(el_.textContent)) e.stopPropagation();
}, true);
$.addEventListener('pointerdown', e => {
  const b = e.target.closest('.opts button, .pairs button, .drops button');
  pressed = false;
  if (b) press = setTimeout(() => { pressed = showClue(b.textContent); }, 450);
});
for (const type of ['pointerup', 'pointercancel', 'pointerleave']) $.addEventListener(type, () => clearTimeout(press), true);
$.addEventListener('contextmenu', e => { if (e.target.closest('button, b')) e.preventDefault(); });

// En las frases de la lección, cada palabra se puede tocar por separado.
const unitWithHints = unit;
unit = u => {
  unitWithHints(u);
  $.querySelectorAll('.phrase b').forEach(b => {
    b.innerHTML = b.textContent.split(' ').map(x => `<span class="${findClue(x.replace(/[^\p{L}-]/gu, '')) ? 'w' : ''}">${x}</span>`).join(' ');
  });
};

// ---------- tarjetas: ahora se escribe la respuesta ----------
const rightAnswer = (typed, w, toSpanish) => {
  const accepted = toSpanish ? w.es.split('/') : [t(w)];
  return accepted.some(a => [clean(a), stripArticle(a)].includes(clean(typed)) || stripArticle(typed) === stripArticle(a));
};

cards = u => {
  const list = shuffle(u.words).slice(0, 10);
  let i = 0, score = 0;
  const next = () => {
    if (i === list.length) return done('Tarjetas', score, list.length, () => cards(u));
    const w = list[i], toSpanish = i % 2 === 1, shown = toSpanish ? t(w) : w.es;
    show(`${bar('Tarjetas')}<progress max="${list.length}" value="${i}"></progress>
    <div class="flash card-q"><b></b><small>${toSpanish ? 'Escribe qué significa en español' : 'Escríbelo en ' + LANGS[S.lang].name.toLowerCase()}</small></div>
    <form id="f"><input id="in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Tu respuesta">
    ${!toSpanish && LANGS[S.lang].keys ? `<div class="row keys">${[...LANGS[S.lang].keys].map(c => `<button type="button">${c}</button>`).join('')}</div>` : ''}
    <button class="wide">Comprobar</button></form><button class="link" id="skip">No la sé</button><p id="fb" class="fb"></p>`);
    $.querySelector('.card-q b').textContent = shown;
    wireBack();
    if (toSpanish) speak(t(w));
    on('.keys button', b => { el('in').value += b.textContent; el('in').focus(); });
    let answered = false;
    const finish = ok => {
      if (answered) return; answered = true;
      mark(w, ok); hit(ok); if (ok) { score++; addXP(8); }
      el('in').className = ok ? 'ok' : 'bad';
      el('fb').textContent = ok ? '¡Correcto!' : `Era: ${toSpanish ? w.es : t(w)}`;
      speak(t(w)); i++; later(next, ok ? 1000 : 2600);
    };
    el('f').onsubmit = e => { e.preventDefault(); if (el('in').value.trim()) finish(rightAnswer(el('in').value, w, toSpanish)); };
    el('skip').onclick = () => finish(false);
  };
  next();
};

// ---------- habla: puntúa el micrófono (o lo escribes), ya no tú ----------
talkAloud = u => {
  const list = shuffle([...u.words, ...u.phrases]).slice(0, 8);
  let i = 0, score = 0;
  const next = () => {
    if (i === list.length) return done('Habla', score, list.length, () => talkAloud(u));
    const w = list[i];
    show(`${bar('Habla')}<progress max="${list.length}" value="${i}"></progress>
    <div class="prompt"><b>${t(w)}</b><small>${w.es}</small></div>
    <button class="wide alt" id="say">🔊 Escuchar</button><button class="mic" id="mic">🎤</button><p class="hint center" id="heard">Toca y dilo en voz alta</p>
    <form id="f"><input id="in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="¿No va el micro? Escríbelo"></form>
    <button class="link" id="skip">Saltar</button>`);
    wireBack();
    let answered = false;
    const finish = (ok, msg) => {
      if (answered) return; answered = true;
      el('heard').textContent = msg; hit(ok); if (ok) { score++; addXP(6); }
      i++; later(next, 1300);
    };
    el('say').onclick = () => speak(t(w), .8);
    el('mic').onclick = () => listen(LANGS[S.lang].voice, heard => {
      if (heard.some(h => alike(h, t(w)))) finish(true, '¡Perfecto!');
      else el('heard').textContent = `He entendido «${heard[0]}». Prueba otra vez.`;
    }, msg => el('heard').textContent = msg);
    el('f').onsubmit = e => {
      e.preventDefault();
      if (stripArticle(el('in').value) === stripArticle(t(w))) finish(true, '¡Bien escrito!');
      else el('heard').textContent = 'Aún no está bien escrito.';
    };
    el('skip').onclick = () => finish(false, 'La repasaremos');
  };
  next();
};

if (el('flag')) home();
