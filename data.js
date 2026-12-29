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
{id:'clima',icon:'⛅',name:'El tiempo',words:`
el tiempo (clima)|das Wetter|weather
el sol|die Sonne|sun
la lluvia|der Regen|rain
la nieve|der Schnee|snow
el viento|der Wind|wind
la nube|die Wolke|cloud
frío|kalt|cold
calor / caliente|heiß|hot
la primavera|der Frühling|spring
el verano|der Sommer|summer
el otoño|der Herbst|autumn
el invierno|der Winter|winter`,
phrases:`
Hoy hace frío|Heute ist es kalt|It is cold today
Está lloviendo|Es regnet gerade|It is raining
¿Qué tiempo hace?|Wie ist das Wetter?|What is the weather like?
Me gusta el verano|Ich mag den Sommer|I like summer`,
tip:{de:'Para el tiempo se usa "es": es regnet, es schneit.',en:'Para el tiempo se usa "it": it rains, it snows.'}},
{id:'familia',icon:'👪',name:'Familia',words:`
la familia|die Familie|family
la madre|die Mutter|mother
el padre|der Vater|father
el hermano|der Bruder|brother
la hermana|die Schwester|sister
el hijo|der Sohn|son
la hija|die Tochter|daughter
los padres|die Eltern|parents
el abuelo|der Großvater|grandfather
la abuela|die Großmutter|grandmother
la pareja|der Partner|partner
el niño|das Kind|child`,
phrases:`
Tengo dos hermanos|Ich habe zwei Brüder|I have two brothers
Estoy casado|Ich bin verheiratet|I am married
Mi familia vive en España|Meine Familie lebt in Spanien|My family lives in Spain
¿Tienes hijos?|Hast du Kinder?|Do you have children?`,
tip:{de:'"Mein" para masculino y neutro, "meine" para femenino y plural.',en:'El posesivo no cambia en plural: my brother, my brothers.'}},
{id:'emociones',icon:'😊',name:'Cómo me siento',words:`
feliz|glücklich|happy
triste|traurig|sad
cansado|müde|tired
nervioso|nervös|nervous
tranquilo|ruhig|calm
enfadado|wütend|angry
sorprendido|überrascht|surprised
preocupado|besorgt|worried
contento|zufrieden|pleased
aburrido|gelangweilt|bored
el miedo|die Angst|fear
la alegría|die Freude|joy`,
phrases:`
Estoy un poco cansado|Ich bin ein bisschen müde|I am a bit tired
Me alegro mucho|Ich freue mich sehr|I am very glad
Echo de menos a mi familia|Ich vermisse meine Familie|I miss my family
No te preocupes|Mach dir keine Sorgen|Do not worry`,
tip:{de:'"Ich bin heiß" suena mal: para decir que tienes calor usa "Mir ist heiß".',en:'Para estados de ánimo se usa "to be": I am happy.'}},
{id:'movil',icon:'📱',name:'Móvil e internet',words:`
el móvil|das Handy|mobile phone
el número de teléfono|die Telefonnummer|phone number
el mensaje|die Nachricht|message
la llamada|der Anruf|call
el correo electrónico|die E-Mail|email
la contraseña|das Passwort|password
el cargador|das Ladegerät|charger
la batería|der Akku|battery
la pantalla|der Bildschirm|screen
la red wifi|das WLAN|wifi
la aplicación|die App|app
la cobertura|der Empfang|signal`,
phrases:`
¿Cuál es la contraseña del wifi?|Wie ist das WLAN-Passwort?|What is the wifi password?
No tengo cobertura|Ich habe keinen Empfang|I have no signal
Llámame luego|Ruf mich später an|Call me later
Te mando un mensaje|Ich schicke dir eine Nachricht|I will send you a message`,
tip:{de:'"Handy" significa móvil: no es una palabra inglesa en este sentido.',en:'En inglés británico, "mobile"; en americano, "cell phone".'}},
];

// Conversaciones: [lo que te dicen], [tu respuesta correcta, dos incorrectas]. Cada línea: es|de|en
const TALKS = [
{icon:'🏠',name:'Ver un piso',turns:[
 ['Buenos días, ¿viene por el piso?|Guten Tag, kommen Sie wegen der Wohnung?|Good morning, are you here about the flat?','Sí, tengo una cita.|Ja, ich habe einen Termin.|Yes, I have an appointment.','No, gracias, ya he comido.|Nein danke, ich habe schon gegessen.|No thanks, I have already eaten.','El tren llega tarde.|Der Zug hat Verspätung.|The train is late.'],
 ['¿A qué se dedica?|Was machen Sie beruflich?|What do you do for a living?','Trabajo de cocinero.|Ich arbeite als Koch.|I work as a cook.','Me duele la cabeza.|Ich habe Kopfschmerzen.|I have a headache.','Son las tres.|Es ist drei Uhr.|It is three o\'clock.'],
 ['¿Tiene alguna pregunta?|Haben Sie noch Fragen?|Do you have any questions?','Sí, ¿cuánto es la fianza?|Ja, wie hoch ist die Kaution?|Yes, how much is the deposit?','Soy de España.|Ich bin aus Spanien.|I am from Spain.','Buenas noches.|Gute Nacht.|Good night.']]},
{icon:'🩺',name:'En el médico',turns:[
 ['¿Qué le pasa?|Was fehlt Ihnen?|What seems to be the problem?','Me duele la garganta.|Ich habe Halsschmerzen.|I have a sore throat.','Me falta un bolígrafo.|Mir fehlt ein Kuli.|I am missing a pen.','Busco trabajo.|Ich suche Arbeit.|I am looking for a job.'],
 ['¿Desde cuándo?|Seit wann?|Since when?','Desde ayer.|Seit gestern.|Since yesterday.','A la izquierda.|Nach links.|To the left.','Con tarjeta.|Mit Karte.|By card.'],
 ['¿Tiene seguro médico?|Sind Sie versichert?|Do you have health insurance?','Sí, aquí está mi tarjeta.|Ja, hier ist meine Karte.|Yes, here is my card.','No como carne.|Ich esse kein Fleisch.|I do not eat meat.','Hasta mañana.|Bis morgen.|See you tomorrow.']]},
{icon:'💼',name:'Entrevista de trabajo',turns:[
 ['Hábleme de usted.|Erzählen Sie etwas über sich.|Tell me about yourself.','Me llamo Ana y vengo de España.|Ich heiße Ana und komme aus Spanien.|My name is Ana and I come from Spain.','La cuenta, por favor.|Die Rechnung, bitte.|The bill, please.','Está lloviendo.|Es regnet gerade.|It is raining.'],
 ['¿Tiene experiencia?|Haben Sie Erfahrung?|Do you have experience?','Sí, dos años.|Ja, zwei Jahre.|Yes, two years.','Sí, dos huevos.|Ja, zwei Eier.|Yes, two eggs.','Es demasiado caro.|Das ist zu teuer.|It is too expensive.'],
 ['¿Cuándo puede empezar?|Wann können Sie anfangen?|When can you start?','El mes que viene.|Nächsten Monat.|Next month.','El año pasado.|Letztes Jahr.|Last year.','En la cocina.|In der Küche.|In the kitchen.']]},
{icon:'📄',name:'Empadronarse',turns:[
 ['¿En qué puedo ayudarle?|Wie kann ich Ihnen helfen?|How can I help you?','Quiero empadronarme.|Ich möchte mich anmelden.|I want to register my address.','Quiero un café.|Ich möchte einen Kaffee.|I want a coffee.','Solo estoy mirando.|Ich schaue nur.|I am just looking.'],
 ['Su pasaporte, por favor.|Ihren Reisepass, bitte.|Your passport, please.','Aquí tiene.|Hier, bitte.|Here you are.','No tengo hambre.|Ich habe keinen Hunger.|I am not hungry.','Gire a la derecha.|Biegen Sie rechts ab.|Turn right.'],
 ['Firme aquí.|Unterschreiben Sie hier.|Sign here.','De acuerdo, gracias.|In Ordnung, danke.|All right, thank you.','Me aburro.|Mir ist langweilig.|I am bored.','Buen provecho.|Guten Appetit.|Enjoy your meal.']]},
];

const lines = s => s.trim().split('\n').map(l => { const [es, de, en] = l.split('|'); return {es, de, en}; });
const UNITS = RAW.map(u => ({...u, words: lines(u.words), phrases: lines(u.phrases)}));
if (typeof module !== 'undefined') module.exports = {UNITS, TALKS};
