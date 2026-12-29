// Cada línea: español|alemán|inglés
const RAW = [
{id:'saludos',icon:'👋',name:'Saludos',words:`
hola|hallo|hello
adiós|auf Wiedersehen|goodbye
buenos días|guten Morgen|good morning
buenas tardes|guten Tag|good afternoon
buenas noches|gute Nacht|good night
por favor|bitte|please
gracias|danke|thank you
perdón|Entschuldigung|sorry
sí|ja|yes
no|nein|no
hasta luego|bis später|see you later
bienvenido|willkommen|welcome`,
phrases:`
¿Cómo estás?|Wie geht es dir?|How are you?
Estoy muy bien|Mir geht es sehr gut|I am very well
Mucho gusto|Freut mich|Nice to meet you
¿Cómo te llamas?|Wie heißt du?|What is your name?`,
tip:{de:'"du" es informal (amigos). Con desconocidos, jefes y oficinas usa "Sie".',en:'"You" sirve para tú, usted y ustedes.'}},
{id:'yo',icon:'🙋',name:'Presentarte',words:`
yo|ich|I
tú|du|you
él|er|he
ella|sie|she
nosotros|wir|we
el nombre|der Name|name
el país|das Land|country
la ciudad|die Stadt|city
la edad|das Alter|age
el idioma|die Sprache|language
el amigo|der Freund|friend
España|Spanien|Spain`,
phrases:`
Me llamo Ana|Ich heiße Ana|My name is Ana
Vengo de España|Ich komme aus Spanien|I come from Spain
Vivo en Berlín|Ich wohne in Berlin|I live in Berlin
Hablo un poco de alemán|Ich spreche ein bisschen Deutsch|I speak a little German`,
tip:{de:'El verbo va en segunda posición: "Ich wohne in Berlin". Todos los sustantivos llevan mayúscula.',en:'En presente, él/ella añade -s al verbo: "she lives".'}},
{id:'numeros',icon:'🔢',name:'Números',words:`
uno|eins|one
dos|zwei|two
tres|drei|three
cuatro|vier|four
cinco|fünf|five
seis|sechs|six
siete|sieben|seven
ocho|acht|eight
nueve|neun|nine
diez|zehn|ten
veinte|zwanzig|twenty
cien|hundert|one hundred`,
phrases:`
Tengo veinte años|Ich bin zwanzig Jahre alt|I am twenty years old
¿Cuánto cuesta esto?|Wie viel kostet das?|How much is this?
Cuesta diez euros|Es kostet zehn Euro|It costs ten euros
¿Cuál es tu número?|Was ist deine Nummer?|What is your number?`,
tip:{de:'Del 21 en adelante se dice al revés: einundzwanzig = "uno y veinte".',en:'Del 13 al 19 acaban en -teen; las decenas, en -ty.'}},
{id:'tiempo',icon:'📅',name:'Días y hora',words:`
lunes|Montag|Monday
martes|Dienstag|Tuesday
miércoles|Mittwoch|Wednesday
jueves|Donnerstag|Thursday
viernes|Freitag|Friday
sábado|Samstag|Saturday
domingo|Sonntag|Sunday
hoy|heute|today
mañana (día siguiente)|morgen|tomorrow
ayer|gestern|yesterday
la semana|die Woche|week
la hora|die Uhrzeit|time`,
phrases:`
¿Qué hora es?|Wie spät ist es?|What time is it?
Son las tres|Es ist drei Uhr|It is three o'clock
Hoy es lunes|Heute ist Montag|Today is Monday
Nos vemos mañana|Wir sehen uns morgen|See you tomorrow`,
tip:{de:'"halb drei" significa 2:30 (media para las tres), no 3:30.',en:'Los días se escriben con mayúscula: Monday.'}},
{id:'comida',icon:'🍞',name:'Comida',words:`
el pan|das Brot|bread
el agua|das Wasser|water
la leche|die Milch|milk
el café|der Kaffee|coffee
la manzana|der Apfel|apple
la carne|das Fleisch|meat
el pescado|der Fisch|fish
el queso|der Käse|cheese
el huevo|das Ei|egg
la verdura|das Gemüse|vegetables
la fruta|das Obst|fruit
el arroz|der Reis|rice`,
phrases:`
Quiero un café, por favor|Ich möchte einen Kaffee, bitte|I would like a coffee, please
La cuenta, por favor|Die Rechnung, bitte|The bill, please
Tengo hambre|Ich habe Hunger|I am hungry
No como carne|Ich esse kein Fleisch|I do not eat meat`,
tip:{de:'Aprende cada palabra con su artículo: der, die o das.',en:'"A" antes de consonante, "an" antes de sonido vocálico: an apple.'}},
{id:'casa',icon:'🏠',name:'La casa',words:`
la casa|das Haus|house
el piso|die Wohnung|flat
la habitación|das Zimmer|room
la cocina|die Küche|kitchen
el baño|das Badezimmer|bathroom
la cama|das Bett|bed
la mesa|der Tisch|table
la silla|der Stuhl|chair
la puerta|die Tür|door
la ventana|das Fenster|window
la llave|der Schlüssel|key
el alquiler|die Miete|rent`,
phrases:`
Busco un piso|Ich suche eine Wohnung|I am looking for a flat
¿Cuánto es el alquiler?|Wie hoch ist die Miete?|How much is the rent?
La calefacción no funciona|Die Heizung funktioniert nicht|The heating does not work
¿Dónde está el baño?|Wo ist das Badezimmer?|Where is the bathroom?`,
tip:{de:'"Kaltmiete" es el alquiler sin gastos; "Warmmiete", con gastos.',en:'"There is" para singular, "there are" para plural.'}},
{id:'ciudad',icon:'🚉',name:'Transporte',words:`
la estación|der Bahnhof|station
el tren|der Zug|train
el autobús|der Bus|bus
el metro|die U-Bahn|underground
el aeropuerto|der Flughafen|airport
el billete|die Fahrkarte|ticket
la calle|die Straße|street
la izquierda|links|left
la derecha|rechts|right
todo recto|geradeaus|straight ahead
la parada|die Haltestelle|stop
el retraso|die Verspätung|delay`,
phrases:`
¿Dónde está la estación?|Wo ist der Bahnhof?|Where is the station?
Un billete a Múnich, por favor|Eine Fahrkarte nach München, bitte|A ticket to Munich, please
El tren llega tarde|Der Zug hat Verspätung|The train is late
Gire a la izquierda|Biegen Sie links ab|Turn left`,
tip:{de:'Valida el billete antes de subir si no tiene fecha: hay revisores y multas.',en:'Se dice "on the bus / on the train", pero "in the car".'}},
{id:'compras',icon:'🛒',name:'Compras',words:`
la tienda|der Laden|shop
el supermercado|der Supermarkt|supermarket
el dinero|das Geld|money
el precio|der Preis|price
barato|billig|cheap
caro|teuer|expensive
abierto|geöffnet|open
cerrado|geschlossen|closed
la bolsa|die Tüte|bag
la tarjeta|die Karte|card
en efectivo|bar|in cash
la ropa|die Kleidung|clothes`,
phrases:`
¿Puedo pagar con tarjeta?|Kann ich mit Karte bezahlen?|Can I pay by card?
Es demasiado caro|Das ist zu teuer|It is too expensive
Solo estoy mirando|Ich schaue nur|I am just looking
¿Tiene una talla más grande?|Haben Sie das eine Nummer größer?|Do you have a bigger size?`,
tip:{de:'Muchas tiendas cierran el domingo, y en bastantes sitios solo aceptan efectivo.',en:'"How much" para lo incontable, "how many" para lo contable.'}},
{id:'trabajo',icon:'💼',name:'Trabajo',words:`
el trabajo|die Arbeit|work
el jefe|der Chef|boss
el compañero|der Kollege|colleague
la empresa|die Firma|company
el contrato|der Vertrag|contract
el sueldo|das Gehalt|salary
la oficina|das Büro|office
el currículum|der Lebenslauf|CV
la entrevista|das Vorstellungsgespräch|job interview
las vacaciones|der Urlaub|holidays
la reunión|die Besprechung|meeting
el turno|die Schicht|shift`,
phrases:`
Busco trabajo|Ich suche Arbeit|I am looking for a job
Trabajo de camarero|Ich arbeite als Kellner|I work as a waiter
¿Cuándo empiezo?|Wann fange ich an?|When do I start?
¿Puede repetirlo, por favor?|Können Sie das bitte wiederholen?|Can you repeat that, please?`,
tip:{de:'La profesión va sin artículo: "Ich bin Koch" (soy cocinero).',en:'La profesión lleva artículo: "I am a cook".'}},
{id:'salud',icon:'🩺',name:'Salud',words:`
el médico|der Arzt|doctor
el hospital|das Krankenhaus|hospital
la farmacia|die Apotheke|pharmacy
el dolor|der Schmerz|pain
la cabeza|der Kopf|head
el estómago|der Magen|stomach
la fiebre|das Fieber|fever
la medicina|das Medikament|medicine
la cita|der Termin|appointment
el seguro médico|die Krankenversicherung|health insurance
enfermo|krank|ill
la ayuda|die Hilfe|help`,
phrases:`
Necesito un médico|Ich brauche einen Arzt|I need a doctor
Me duele la cabeza|Ich habe Kopfschmerzen|I have a headache
Quiero pedir cita|Ich möchte einen Termin vereinbaren|I want to make an appointment
¡Llame a una ambulancia!|Rufen Sie einen Krankenwagen!|Call an ambulance!`,
tip:{de:'Emergencias en Alemania: 112 (ambulancia y bomberos), 110 (policía).',en:'"I have a headache / a fever" (con "a").'}},
{id:'tramites',icon:'📄',name:'Papeleo',words:`
el ayuntamiento|das Rathaus|town hall
la oficina de registro|das Bürgeramt|registration office
el empadronamiento|die Anmeldung|address registration
el pasaporte|der Reisepass|passport
el formulario|das Formular|form
la firma|die Unterschrift|signature
la cuenta bancaria|das Bankkonto|bank account
el impuesto|die Steuer|tax
el permiso|die Erlaubnis|permit
la dirección|die Adresse|address
el apellido|der Nachname|surname
la fecha de nacimiento|das Geburtsdatum|date of birth`,
phrases:`
Quiero empadronarme|Ich möchte mich anmelden|I want to register my address
¿Dónde tengo que firmar?|Wo muss ich unterschreiben?|Where do I have to sign?
Quiero abrir una cuenta|Ich möchte ein Konto eröffnen|I want to open an account
No lo entiendo|Ich verstehe das nicht|I do not understand it`,
tip:{de:'Al mudarte hay que hacer la "Anmeldung", normalmente en las dos primeras semanas.',en:'"Surname" o "last name" es el apellido.'}},
{id:'verbos',icon:'🏃',name:'Verbos',words:`
ser|sein|to be
tener|haben|to have
ir|gehen|to go
venir|kommen|to come
hacer|machen|to do
comer|essen|to eat
beber|trinken|to drink
hablar|sprechen|to speak
aprender|lernen|to learn
querer|wollen|to want
poder|können|to be able to
necesitar|brauchen|to need`,
phrases:`
Quiero aprender alemán|Ich will Deutsch lernen|I want to learn German
Voy a ir a Alemania|Ich werde nach Deutschland gehen|I am going to go to Germany
¿Hablas inglés?|Sprichst du Englisch?|Do you speak English?
Puedo ayudarte|Ich kann dir helfen|I can help you`,
tip:{de:'Con verbo modal, el segundo verbo va al final: "Ich will Deutsch lernen".',en:'Preguntas en presente con "do/does": "Do you speak English?"'}},
];

const lines = s => s.trim().split('\n').map(l => { const [es, de, en] = l.split('|'); return {es, de, en}; });
const UNITS = RAW.map(u => ({...u, words: lines(u.words), phrases: lines(u.phrases)}));
if (typeof module !== 'undefined') module.exports = {UNITS};
