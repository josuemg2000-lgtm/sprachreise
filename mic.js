// Micrófono que funciona en iPhone/Safari y, cuando no se puede, dice por qué.
const IOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const STANDALONE = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;

function micHelp(code) {
  if (!window.isSecureContext) return 'El micrófono solo funciona con la dirección segura (https).';
  if (IOS && STANDALONE && code !== 'no-speech') return 'El iPhone no deja reconocer la voz en la app instalada. Abre SprachReise en Safari, o escribe / toca la respuesta.';
  return {
    'no-speech': 'No te he oído. Toca el micrófono y habla otra vez.',
    'not-allowed': IOS ? 'Permiso denegado: Ajustes › Apps › Safari › Micrófono › Permitir, y recarga.' : 'Permiso denegado: permite el micrófono en el candado de la barra de direcciones.',
    'service-not-allowed': IOS ? 'Activa el Dictado (Ajustes › General › Teclado) y vuelve a intentarlo en Safari.' : 'Tu navegador tiene bloqueado el reconocimiento de voz.',
    'audio-capture': 'No encuentro ningún micrófono.',
    network: 'El reconocimiento de voz necesita internet.',
    'language-not-supported': 'Tu móvil no reconoce este idioma. Escribe o toca la respuesta.',
    unsupported: 'Este navegador no reconoce la voz. Usa Safari o Chrome, o escribe / toca la respuesta.',
  }[code] || 'No he podido usar el micrófono. Escribe o toca la respuesta.';
}

listen = (lang, onText, onStatus) => {
  if (!window.isSecureContext || !Recognition) return onStatus(micHelp('unsupported'));
  ear?.abort();
  window.speechSynthesis?.cancel(); window.player?.pause(); player.pause();
  const g = gen;
  let heard = [], failed = '', quiet, limit;
  const rec = ear = new Recognition();
  // Safari muchas veces no marca nunca el resultado como final: se guarda lo último entendido.
  rec.lang = lang; rec.maxAlternatives = 3; rec.interimResults = true; rec.continuous = false;
  const stop = () => { try { rec.stop(); } catch {} };
  rec.onresult = e => {
    const last = e.results[e.results.length - 1];
    heard = [...last].map(r => r.transcript.trim()).filter(Boolean);
    clearTimeout(quiet); quiet = setTimeout(stop, last.isFinal ? 100 : 1400);
  };
  rec.onerror = e => { if (e.error !== 'aborted') failed = e.error; };
  rec.onend = () => {
    clearTimeout(quiet); clearTimeout(limit);
    if (ear !== rec) return; // interrumpido por otra escucha o por «Para»
    ear = null; window.micOn = false;
    if (g !== gen) return;
    if (heard.length) { onStatus(''); onText(heard); }
    else onStatus(micHelp(failed || 'no-speech'));
  };
  try {
    rec.start(); // debe ir dentro del toque, sin esperas delante
    window.micOn = true; onStatus('🔴 Te escucho…');
    limit = setTimeout(stop, 9000);
  } catch { ear = null; onStatus(micHelp(failed)); }
};
const stopListening = () => { const rec = ear; ear = null; window.micOn = false; rec?.abort(); };

// Alternativa sin reconocimiento: grabarte y compararte. La grabación no sale del móvil.
let recorder = null;
async function recordVoice(onDone, onStatus) {
  if (recorder?.state === 'recording') return recorder.stop();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({audio: true});
    const chunks = [];
    recorder = new MediaRecorder(stream);
    recorder.ondataavailable = e => chunks.push(e.data);
    recorder.onstop = () => {
      stream.getTracks().forEach(x => x.stop()); window.micOn = false;
      onDone(URL.createObjectURL(new Blob(chunks, {type: recorder.mimeType})));
    };
    window.micOn = true; recorder.start(); onStatus('Grabando… toca otra vez para parar.');
    setTimeout(() => recorder.state === 'recording' && recorder.stop(), 6000);
  } catch { window.micOn = false; onStatus('No puedo grabar: permite el micrófono en los ajustes del navegador.'); }
}
