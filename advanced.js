// Nivel avanzado (A2-B1). Cada línea: español|alemán|inglés|francés|italiano|portugués|neerlandés
const ADVANCED = [
{id:'opinion',icon:'💬',name:'Dar tu opinión',words:`
la opinión|die Meinung|opinion|l'opinion|l'opinione|a opinião|de mening
sin embargo|jedoch|however|cependant|tuttavia|no entanto|echter
además|außerdem|besides|en plus|inoltre|além disso|bovendien
por eso|deshalb|that is why|c'est pourquoi|perciò|por isso|daarom
aunque|obwohl|although|bien que|sebbene|embora|hoewel
quizás|vielleicht|maybe|peut-être|forse|talvez|misschien
seguro|sicher|sure|sûr|sicuro|certo|zeker
la ventaja|der Vorteil|advantage|l'avantage|il vantaggio|a vantagem|het voordeel
la desventaja|der Nachteil|disadvantage|l'inconvénient|lo svantaggio|a desvantagem|het nadeel
importante|wichtig|important|important|importante|importante|belangrijk
posible|möglich|possible|possible|possibile|possível|mogelijk
la razón|der Grund|reason|la raison|la ragione|a razão|de reden`,
phrases:`
En mi opinión es así|Meiner Meinung nach ist das so|In my opinion it is like that|À mon avis c'est comme ça|Secondo me è così|Na minha opinião é assim|Volgens mij is het zo
No estoy de acuerdo|Ich bin nicht einverstanden|I do not agree|Je ne suis pas d'accord|Non sono d'accordo|Não concordo|Ik ben het er niet mee eens
Eso depende del precio|Das hängt vom Preis ab|That depends on the price|Ça dépend du prix|Dipende dal prezzo|Depende do preço|Dat hangt van de prijs af
Tienes toda la razón|Du hast völlig recht|You are absolutely right|Tu as tout à fait raison|Hai proprio ragione|Tens toda a razão|Je hebt helemaal gelijk`},
{id:'viajes',icon:'🧳',name:'Problemas de viaje',words:`
el equipaje|das Gepäck|luggage|les bagages|i bagagli|a bagagem|de bagage
la maleta|der Koffer|suitcase|la valise|la valigia|a mala|de koffer
el vuelo|der Flug|flight|le vol|il volo|o voo|de vlucht
la cancelación|die Stornierung|cancellation|l'annulation|la cancellazione|o cancelamento|de annulering
el reembolso|die Rückerstattung|refund|le remboursement|il rimborso|o reembolso|de terugbetaling
la reserva|die Buchung|booking|la réservation|la prenotazione|a reserva|de boeking
la frontera|die Grenze|border|la frontière|il confine|a fronteira|de grens
la aduana|der Zoll|customs|la douane|la dogana|a alfândega|de douane
perdido|verloren|lost|perdu|perso|perdido|verloren
robado|gestohlen|stolen|volé|rubato|roubado|gestolen
la denuncia|die Anzeige|police report|la plainte|la denuncia|a queixa|de aangifte
el alojamiento|die Unterkunft|accommodation|le logement|l'alloggio|o alojamento|het onderdak`,
phrases:`
He perdido mi maleta|Ich habe meinen Koffer verloren|I have lost my suitcase|J'ai perdu ma valise|Ho perso la valigia|Perdi a minha mala|Ik ben mijn koffer kwijt
Han cancelado mi vuelo|Mein Flug wurde gestrichen|My flight has been cancelled|Mon vol a été annulé|Il mio volo è stato cancellato|O meu voo foi cancelado|Mijn vlucht is geannuleerd
Quiero un reembolso|Ich möchte mein Geld zurück|I would like a refund|Je voudrais un remboursement|Vorrei un rimborso|Quero um reembolso|Ik wil mijn geld terug
¿Me puede ayudar con esto?|Können Sie mir dabei helfen?|Could you help me with this?|Pouvez-vous m'aider avec ça ?|Mi può aiutare con questo?|Pode ajudar-me com isto?|Kunt u mij hiermee helpen?`},
{id:'futuro',icon:'🚀',name:'Planes y pasado',words:`
el año que viene|nächstes Jahr|next year|l'année prochaine|l'anno prossimo|no próximo ano|volgend jaar
el año pasado|letztes Jahr|last year|l'année dernière|l'anno scorso|no ano passado|vorig jaar
antes|früher|before|avant|prima|antes|vroeger
después|danach|afterwards|après|dopo|depois|daarna
ya|schon|already|déjà|già|já|al
todavía no|noch nicht|not yet|pas encore|non ancora|ainda não|nog niet
siempre|immer|always|toujours|sempre|sempre|altijd
nunca|nie|never|jamais|mai|nunca|nooit
a menudo|oft|often|souvent|spesso|muitas vezes|vaak
el sueño|der Traum|dream|le rêve|il sogno|o sonho|de droom
la meta|das Ziel|goal|l'objectif|l'obiettivo|o objetivo|het doel
la experiencia|die Erfahrung|experience|l'expérience|l'esperienza|a experiência|de ervaring`,
phrases:`
Ayer trabajé diez horas|Gestern habe ich zehn Stunden gearbeitet|Yesterday I worked ten hours|Hier j'ai travaillé dix heures|Ieri ho lavorato dieci ore|Ontem trabalhei dez horas|Gisteren heb ik tien uur gewerkt
El año que viene me mudo|Nächstes Jahr ziehe ich um|Next year I am moving|L'année prochaine je déménage|L'anno prossimo mi trasferisco|No próximo ano vou mudar de casa|Volgend jaar ga ik verhuizen
Nunca he estado en Hamburgo|Ich war noch nie in Hamburg|I have never been to Hamburg|Je ne suis jamais allé à Hambourg|Non sono mai stato ad Amburgo|Nunca estive em Hamburgo|Ik ben nog nooit in Hamburg geweest
Me gustaría estudiar allí|Ich würde gern dort studieren|I would like to study there|J'aimerais étudier là-bas|Mi piacerebbe studiare lì|Gostaria de estudar lá|Ik zou daar graag studeren`},
{id:'oficina',icon:'📈',name:'Trabajo avanzado',words:`
la solicitud|die Bewerbung|application|la candidature|la candidatura|a candidatura|de sollicitatie
la formación|die Ausbildung|training|la formation|la formazione|a formação|de opleiding
el título|der Abschluss|degree|le diplôme|il diploma|o diploma|het diploma
el plazo|die Frist|deadline|le délai|la scadenza|o prazo|de deadline
el encargo|der Auftrag|assignment|la mission|l'incarico|a tarefa|de opdracht
el cliente|der Kunde|customer|le client|il cliente|o cliente|de klant
la factura|die Rechnung|invoice|la facture|la fattura|a fatura|de factuur
el despido|die Kündigung|dismissal|le licenciement|il licenziamento|o despedimento|het ontslag
las horas extra|die Überstunden|overtime|les heures supplémentaires|gli straordinari|as horas extraordinárias|de overuren
la baja médica|die Krankschreibung|sick leave|l'arrêt maladie|la malattia certificata|a baixa médica|het ziekteverlof
la nómina|die Lohnabrechnung|payslip|la fiche de paie|la busta paga|o recibo de vencimento|de loonstrook
el ascenso|die Beförderung|promotion|la promotion|la promozione|a promoção|de promotie`,
phrases:`
Envío mi solicitud hoy|Ich schicke heute meine Bewerbung|I am sending my application today|J'envoie ma candidature aujourd'hui|Oggi invio la mia candidatura|Hoje envio a minha candidatura|Ik stuur vandaag mijn sollicitatie
¿Hasta cuándo es el plazo?|Bis wann ist die Frist?|When is the deadline?|Quelle est la date limite ?|Entro quando è la scadenza?|Qual é o prazo?|Wanneer is de deadline?
Hoy estoy de baja|Heute bin ich krankgeschrieben|I am on sick leave today|Aujourd'hui je suis en arrêt maladie|Oggi sono in malattia|Hoje estou de baixa|Vandaag ben ik ziek gemeld
Quisiera pedir un aumento|Ich möchte um eine Gehaltserhöhung bitten|I would like to ask for a raise|Je voudrais demander une augmentation|Vorrei chiedere un aumento|Queria pedir um aumento|Ik wil graag om opslag vragen`},
];

const FIRST_ADVANCED = UNITS.length;
for (const u of ADVANCED) {
  const parse = s => s.trim().split('\n').map(l => { const [es, de, en, fr, it, pt, nl] = l.split('|'); return {es, de, en, fr, it, pt, nl}; });
  UNITS.push({...u, words: parse(u.words), phrases: parse(u.phrases), tip: {
    de:'En frases subordinadas (obwohl, weil, dass) el verbo va al final.',
    en:'"Although" une dos frases; "despite" va seguido de un sustantivo.'}});
}
