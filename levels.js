// Niveles B2, C1 y C2. Columnas: español|alemán|inglés|francés|italiano|portugués|neerlandés|sueco|noruego|danés
const HIGH = [
{level:'B2',id:'ambiente',icon:'🌍',name:'Medio ambiente',words:`
el medio ambiente|die Umwelt|environment|l'environnement|l'ambiente|o meio ambiente|het milieu|miljön|miljøet|miljøet
el cambio climático|der Klimawandel|climate change|le changement climatique|il cambiamento climatico|as alterações climáticas|de klimaatverandering|klimatförändringen|klimaendringene|klimaforandringerne
la contaminación|die Verschmutzung|pollution|la pollution|l'inquinamento|a poluição|de vervuiling|föroreningen|forurensningen|forureningen
el residuo|der Abfall|waste|le déchet|il rifiuto|o resíduo|het afval|avfallet|avfallet|affaldet
reciclar|recyceln|to recycle|recycler|riciclare|reciclar|recyclen|återvinna|resirkulere|genbruge
la energía renovable|die erneuerbare Energie|renewable energy|l'énergie renouvelable|l'energia rinnovabile|a energia renovável|de hernieuwbare energie|förnybar energi|fornybar energi|vedvarende energi
la sequía|die Dürre|drought|la sécheresse|la siccità|a seca|de droogte|torkan|tørken|tørken
la inundación|die Überschwemmung|flood|l'inondation|l'alluvione|a inundação|de overstroming|översvämningen|flommen|oversvømmelsen
ahorrar|sparen|to save|économiser|risparmiare|poupar|besparen|spara|spare|spare
dañino|schädlich|harmful|nocif|dannoso|nocivo|schadelijk|skadlig|skadelig|skadelig
sostenible|nachhaltig|sustainable|durable|sostenibile|sustentável|duurzaam|hållbar|bærekraftig|bæredygtig
la especie|die Art|species|l'espèce|la specie|a espécie|de soort|arten|arten|arten`,
phrases:`
Deberíamos usar menos plástico|Wir sollten weniger Plastik benutzen|We should use less plastic|Nous devrions utiliser moins de plastique|Dovremmo usare meno plastica|Deveríamos usar menos plástico|We zouden minder plastic moeten gebruiken|Vi borde använda mindre plast|Vi burde bruke mindre plast|Vi burde bruge mindre plastik
Si no actuamos, será tarde|Wenn wir nicht handeln, ist es zu spät|If we do not act, it will be too late|Si nous n'agissons pas, ce sera trop tard|Se non agiamo, sarà troppo tardi|Se não agirmos, será tarde|Als we niet handelen, is het te laat|Om vi inte agerar är det för sent|Hvis vi ikke handler, er det for sent|Hvis vi ikke handler, er det for sent
Cada vez hace más calor|Es wird immer heißer|It is getting hotter and hotter|Il fait de plus en plus chaud|Fa sempre più caldo|Está cada vez mais calor|Het wordt steeds warmer|Det blir allt varmare|Det blir stadig varmere|Det bliver varmere og varmere
La basura se separa en casa|Der Müll wird zu Hause getrennt|Rubbish is sorted at home|Les déchets sont triés à la maison|I rifiuti si separano in casa|O lixo é separado em casa|Afval wordt thuis gescheiden|Soporna sorteras hemma|Søppelet sorteres hjemme|Affaldet sorteres derhjemme`},
{level:'B2',id:'sociedad',icon:'🗞️',name:'Sociedad y actualidad',words:`
la sociedad|die Gesellschaft|society|la société|la società|a sociedade|de samenleving|samhället|samfunnet|samfundet
el gobierno|die Regierung|government|le gouvernement|il governo|o governo|de regering|regeringen|regjeringen|regeringen
la ley|das Gesetz|law|la loi|la legge|a lei|de wet|lagen|loven|loven
las elecciones|die Wahlen|elections|les élections|le elezioni|as eleições|de verkiezingen|valet|valget|valget
el derecho|das Recht|right|le droit|il diritto|o direito|het recht|rättigheten|rettigheten|rettigheden
el deber|die Pflicht|duty|le devoir|il dovere|o dever|de plicht|skyldigheten|plikten|pligten
la igualdad|die Gleichberechtigung|equality|l'égalité|l'uguaglianza|a igualdade|de gelijkheid|jämlikheten|likestillingen|ligestillingen
el desempleo|die Arbeitslosigkeit|unemployment|le chômage|la disoccupazione|o desemprego|de werkloosheid|arbetslösheten|arbeidsledigheten|arbejdsløsheden
la encuesta|die Umfrage|survey|le sondage|il sondaggio|a sondagem|de enquête|undersökningen|undersøkelsen|undersøgelsen
la prensa|die Presse|press|la presse|la stampa|a imprensa|de pers|pressen|pressen|pressen
la huelga|der Streik|strike|la grève|lo sciopero|a greve|de staking|strejken|streiken|strejken
el acuerdo|das Abkommen|agreement|l'accord|l'accordo|o acordo|het akkoord|avtalet|avtalen|aftalen`,
phrases:`
Según las noticias, habrá huelga|Laut den Nachrichten wird gestreikt|According to the news, there will be a strike|D'après les informations, il y aura une grève|Secondo le notizie, ci sarà uno sciopero|Segundo as notícias, haverá greve|Volgens het nieuws komt er een staking|Enligt nyheterna blir det strejk|Ifølge nyhetene blir det streik|Ifølge nyhederne bliver der strejke
La ley ha sido aprobada|Das Gesetz wurde verabschiedet|The law has been passed|La loi a été adoptée|La legge è stata approvata|A lei foi aprovada|De wet is aangenomen|Lagen har antagits|Loven er vedtatt|Loven er vedtaget
Cada vez más gente opina así|Immer mehr Menschen sehen das so|More and more people think so|De plus en plus de gens le pensent|Sempre più persone la pensano così|Cada vez mais pessoas pensam assim|Steeds meer mensen vinden dat|Allt fler tycker så|Stadig flere mener det|Flere og flere mener det
Me preocupa el futuro|Ich mache mir Sorgen um die Zukunft|I am worried about the future|L'avenir m'inquiète|Il futuro mi preoccupa|O futuro preocupa-me|Ik maak me zorgen over de toekomst|Jag oroar mig för framtiden|Jeg bekymrer meg for fremtiden|Jeg er bekymret for fremtiden`},
{level:'C1',id:'negociar',icon:'🤝',name:'Negociar y debatir',words:`
la propuesta|der Vorschlag|proposal|la proposition|la proposta|a proposta|het voorstel|förslaget|forslaget|forslaget
la negociación|die Verhandlung|negotiation|la négociation|la trattativa|a negociação|de onderhandeling|förhandlingen|forhandlingen|forhandlingen
el compromiso|der Kompromiss|compromise|le compromis|il compromesso|o compromisso|het compromis|kompromissen|kompromisset|kompromiset
rechazar|ablehnen|to reject|rejeter|respingere|rejeitar|afwijzen|avvisa|avvise|afvise
convencer|überzeugen|to convince|convaincre|convincere|convencer|overtuigen|övertyga|overbevise|overbevise
el argumento|das Argument|argument|l'argument|l'argomento|o argumento|het argument|argumentet|argumentet|argumentet
no obstante|dennoch|nevertheless|néanmoins|nondimeno|não obstante|desondanks|likväl|likevel|ikke desto mindre
por consiguiente|folglich|consequently|par conséquent|di conseguenza|por conseguinte|bijgevolg|följaktligen|følgelig|følgelig
en cambio|hingegen|on the other hand|en revanche|invece|em contrapartida|daarentegen|däremot|derimot|derimod
el requisito|die Voraussetzung|requirement|la condition requise|il requisito|o requisito|de vereiste|kravet|kravet|kravet
plantear|aufwerfen|to raise (an issue)|soulever|sollevare|levantar (uma questão)|aankaarten|ta upp|reise (et spørsmål)|rejse (et spørgsmål)
el malentendido|das Missverständnis|misunderstanding|le malentendu|il malinteso|o mal-entendido|het misverstand|missförståndet|misforståelsen|misforståelsen`,
phrases:`
Entiendo su punto de vista, pero discrepo|Ich verstehe Ihren Standpunkt, sehe das aber anders|I see your point, but I disagree|Je comprends votre point de vue, mais je ne le partage pas|Capisco il suo punto di vista, ma non sono d'accordo|Compreendo o seu ponto de vista, mas discordo|Ik begrijp uw standpunt, maar ik ben het er niet mee eens|Jag förstår din ståndpunkt, men håller inte med|Jeg forstår synspunktet ditt, men er uenig|Jeg forstår dit synspunkt, men er uenig
¿Cabría la posibilidad de aplazarlo?|Bestünde die Möglichkeit, es zu verschieben?|Would it be possible to postpone it?|Serait-il possible de le reporter ?|Sarebbe possibile rimandarlo?|Haveria possibilidade de o adiar?|Zou het mogelijk zijn om het uit te stellen?|Skulle det vara möjligt att skjuta upp det?|Ville det være mulig å utsette det?|Ville det være muligt at udskyde det?
Lleguemos a un punto intermedio|Treffen wir uns in der Mitte|Let us meet halfway|Coupons la poire en deux|Veniamoci incontro|Vamos encontrar um meio-termo|Laten we elkaar tegemoetkomen|Låt oss mötas halvvägs|La oss møtes på halvveien|Lad os mødes på midten
Quisiera matizar lo que he dicho|Ich möchte meine Aussage präzisieren|I would like to qualify what I said|Je voudrais nuancer mes propos|Vorrei precisare quanto ho detto|Gostaria de matizar o que disse|Ik wil mijn woorden nuanceren|Jag vill nyansera det jag sa|Jeg vil nyansere det jeg sa|Jeg vil gerne nuancere det, jeg sagde`},
{level:'C1',id:'ciencia',icon:'🔬',name:'Ciencia y tecnología',words:`
la investigación|die Forschung|research|la recherche|la ricerca|a investigação|het onderzoek|forskningen|forskningen|forskningen
el hallazgo|die Erkenntnis|finding|la découverte|la scoperta|a descoberta|de bevinding|upptäckten|funnet|fundet
la hipótesis|die Hypothese|hypothesis|l'hypothèse|l'ipotesi|a hipótese|de hypothese|hypotesen|hypotesen|hypotesen
la prueba científica|der Beweis|evidence|la preuve|la prova|a evidência|het bewijs|beviset|beviset|beviset
la inteligencia artificial|die künstliche Intelligenz|artificial intelligence|l'intelligence artificielle|l'intelligenza artificiale|a inteligência artificial|de kunstmatige intelligentie|artificiell intelligens|kunstig intelligens|kunstig intelligens
el dato|die Angabe|data point|la donnée|il dato|o dado|het gegeven|uppgiften|opplysningen|oplysningen
la herramienta|das Werkzeug|tool|l'outil|lo strumento|a ferramenta|het gereedschap|verktyget|verktøyet|værktøjet
desarrollar|entwickeln|to develop|développer|sviluppare|desenvolver|ontwikkelen|utveckla|utvikle|udvikle
el rendimiento|die Leistung|performance|la performance|le prestazioni|o desempenho|de prestatie|prestandan|ytelsen|ydelsen
fiable|zuverlässig|reliable|fiable|affidabile|fiável|betrouwbaar|pålitlig|pålitelig|pålidelig
la privacidad|der Datenschutz|privacy|la vie privée|la riservatezza|a privacidade|de privacy|integriteten|personvernet|privatlivet
el avance|der Fortschritt|progress|le progrès|il progresso|o avanço|de vooruitgang|framsteget|fremskrittet|fremskridtet`,
phrases:`
Los resultados aún no son concluyentes|Die Ergebnisse sind noch nicht eindeutig|The results are not yet conclusive|Les résultats ne sont pas encore concluants|I risultati non sono ancora conclusivi|Os resultados ainda não são conclusivos|De resultaten zijn nog niet overtuigend|Resultaten är ännu inte entydiga|Resultatene er ennå ikke entydige|Resultaterne er endnu ikke entydige
Cuanto más aprendo, más dudas tengo|Je mehr ich lerne, desto mehr Zweifel habe ich|The more I learn, the more doubts I have|Plus j'apprends, plus j'ai de doutes|Più imparo, più dubbi ho|Quanto mais aprendo, mais dúvidas tenho|Hoe meer ik leer, hoe meer ik twijfel|Ju mer jag lär mig, desto mer tvivlar jag|Jo mer jeg lærer, desto mer tviler jeg|Jo mere jeg lærer, desto mere tvivler jeg
Esto plantea cuestiones éticas|Das wirft ethische Fragen auf|This raises ethical questions|Cela soulève des questions éthiques|Questo solleva questioni etiche|Isto levanta questões éticas|Dit roept ethische vragen op|Detta väcker etiska frågor|Dette reiser etiske spørsmål|Det rejser etiske spørgsmål
Habría que comprobar la fuente|Man müsste die Quelle prüfen|The source would need checking|Il faudrait vérifier la source|Bisognerebbe controllare la fonte|Seria preciso verificar a fonte|De bron zou gecontroleerd moeten worden|Källan borde kontrolleras|Kilden burde sjekkes|Kilden burde tjekkes`},
{level:'C2',id:'matices',icon:'🎭',name:'Matices y abstracciones',words:`
la incertidumbre|die Ungewissheit|uncertainty|l'incertitude|l'incertezza|a incerteza|de onzekerheid|ovissheten|uvissheten|uvisheden
el anhelo|die Sehnsucht|longing|la nostalgie ardente|l'anelito|o anseio|het verlangen|längtan|lengselen|længslen
la desidia|die Nachlässigkeit|neglect|la négligence|l'incuria|o desleixo|de nalatigheid|försumligheten|forsømmeligheten|forsømmeligheden
la sensatez|die Besonnenheit|good sense|le bon sens|l'assennatezza|a sensatez|de bezonnenheid|besinningen|besindigheten|besindigheden
efímero|vergänglich|fleeting|éphémère|effimero|efémero|vluchtig|flyktig|flyktig|flygtig
ineludible|unausweichlich|unavoidable|inéluctable|ineluttabile|inelutável|onontkoombaar|oundviklig|uunngåelig|uundgåelig
sutil|subtil|subtle|subtil|sottile|subtil|subtiel|subtil|subtil|subtil
menoscabar|beeinträchtigen|to undermine|porter atteinte à|menomare|menosprezar o valor de|afbreuk doen aan|undergräva|undergrave|undergrave
vislumbrar|erahnen|to glimpse|entrevoir|intravedere|vislumbrar|ontwaren|skönja|skimte|skimte
la paradoja|das Paradoxon|paradox|le paradoxe|il paradosso|o paradoxo|de paradox|paradoxen|paradokset|paradokset
el trasfondo|der Hintergrund|undertone|la toile de fond|il retroscena|o pano de fundo|de achtergrond|bakgrunden|bakteppet|baggrunden
la ambigüedad|die Zweideutigkeit|ambiguity|l'ambiguïté|l'ambiguità|a ambiguidade|de dubbelzinnigheid|tvetydigheten|tvetydigheten|tvetydigheden`,
phrases:`
Por mucho que insista, no cederé|So sehr er auch drängt, ich gebe nicht nach|However much he insists, I will not give in|Il a beau insister, je ne céderai pas|Per quanto insista, non cederò|Por mais que insista, não vou ceder|Hoe hij ook aandringt, ik geef niet toe|Hur mycket han än tjatar ger jag inte efter|Uansett hvor mye han maser, gir jeg meg ikke|Hvor meget han end insisterer, giver jeg mig ikke
De haberlo sabido, habría actuado de otro modo|Hätte ich es gewusst, hätte ich anders gehandelt|Had I known, I would have acted differently|Si je l'avais su, j'aurais agi autrement|Se l'avessi saputo, avrei agito diversamente|Se tivesse sabido, teria agido de outra forma|Had ik het geweten, dan had ik anders gehandeld|Hade jag vetat det hade jag handlat annorlunda|Hadde jeg visst det, ville jeg ha handlet annerledes|Havde jeg vidst det, ville jeg have handlet anderledes
No es oro todo lo que reluce|Es ist nicht alles Gold, was glänzt|All that glitters is not gold|Tout ce qui brille n'est pas or|Non è tutto oro quel che luccica|Nem tudo o que reluz é ouro|Het is niet al goud wat er blinkt|Allt är inte guld som glimmar|Alt som glitrer er ikke gull|Det er ikke alt guld, der glimrer
Cabe preguntarse si merece la pena|Es stellt sich die Frage, ob es sich lohnt|One may wonder whether it is worth it|On peut se demander si cela en vaut la peine|Ci si può chiedere se ne valga la pena|Cabe perguntar se vale a pena|Men kan zich afvragen of het de moeite waard is|Man kan fråga sig om det är värt det|Man kan spørre seg om det er verdt det|Man kan spørge sig selv, om det er det værd`},
{level:'C2',id:'formal',icon:'📜',name:'Registro formal',words:`
el escrito|das Schreiben|written document|le courrier|la missiva|o ofício|het schrijven|skrivelsen|skrivet|skrivelsen
adjuntar|beifügen|to enclose|joindre|allegare|anexar|bijvoegen|bifoga|legge ved|vedlægge
el recurso|der Einspruch|appeal|le recours|il ricorso|o recurso|het bezwaarschrift|överklagandet|klagen|klagen
la normativa|die Vorschrift|regulation|la réglementation|la normativa|a regulamentação|de regelgeving|föreskriften|forskriften|forskriften
vigente|geltend|in force|en vigueur|vigente|vigente|geldend|gällande|gjeldende|gældende
el solicitante|der Antragsteller|applicant|le demandeur|il richiedente|o requerente|de aanvrager|sökanden|søkeren|ansøgeren
la resolución|der Bescheid|official decision|la décision|la delibera|o despacho|de beschikking|beslutet|vedtaket|afgørelsen
subsanar|beheben|to rectify|rectifier|sanare|sanar|herstellen|åtgärda|utbedre|afhjælpe
la prórroga|die Verlängerung|extension|la prolongation|la proroga|a prorrogação|de verlenging|förlängningen|forlengelsen|forlængelsen
el fundamento|die Grundlage|grounds|le fondement|il fondamento|o fundamento|de grondslag|grunden|grunnlaget|grundlaget
acatar|befolgen|to comply with|se conformer à|ottemperare|acatar|naleven|efterleva|etterleve|efterleve
el plazo improrrogable|die Ausschlussfrist|strict deadline|le délai de rigueur|il termine perentorio|o prazo improrrogável|de fatale termijn|den sista fristen|den absolutte fristen|den ufravigelige frist`,
phrases:`
Me dirijo a usted para solicitar información|Ich wende mich an Sie, um Auskunft zu erbitten|I am writing to request information|Je me permets de vous écrire pour demander des informations|Le scrivo per richiedere informazioni|Venho por este meio solicitar informações|Ik richt mij tot u met een verzoek om informatie|Jag vänder mig till er för att begära information|Jeg henvender meg for å be om informasjon|Jeg henvender mig for at anmode om oplysninger
Adjunto la documentación requerida|Anbei die erforderlichen Unterlagen|Please find the required documents enclosed|Veuillez trouver ci-joint les documents demandés|Allego la documentazione richiesta|Envio em anexo a documentação exigida|Hierbij de vereiste documenten|Bifogat finner ni begärda handlingar|Vedlagt følger dokumentasjonen|Vedlagt finder I dokumentationen
Quedo a la espera de su respuesta|Ich sehe Ihrer Antwort entgegen|I look forward to your reply|Dans l'attente de votre réponse|Resto in attesa di un suo riscontro|Fico a aguardar a sua resposta|In afwachting van uw antwoord|Jag ser fram emot ert svar|Jeg ser frem til svaret deres|Jeg ser frem til jeres svar
Le saluda atentamente|Mit freundlichen Grüßen|Yours sincerely|Veuillez agréer mes salutations distinguées|Distinti saluti|Com os melhores cumprimentos|Met vriendelijke groet|Med vänliga hälsningar|Med vennlig hilsen|Med venlig hilsen`},
];

// Pistas de frases y de palabras para estos niveles (mismo orden).
const HIGH_PHRASE_HINTS = `
Propones reducir un material que contamina.|Adviertes de que el tiempo se acaba.|El termómetro no para de subir.|Cada cosa a su cubo.
Los medios anuncian un paro.|El parlamento ha dicho que sí.|Una idea que gana seguidores.|Lo que vendrá te quita el sueño.
Respetas al otro, pero no piensas igual.|Pides cambiar la fecha con mucha educación.|Que cada uno ceda un poco.|Quieres precisar tus palabras.
Todavía no se puede afirmar nada.|Aprender te abre interrogantes.|Aparece un debate sobre lo que está bien.|Antes de creerlo, mira de dónde viene.
Te mantendrás firme aunque te presionen.|Con esa información habrías hecho otra cosa.|Las apariencias engañan.|Dudas de si compensa.
Empiezas una carta seria para preguntar.|Envías papeles junto al mensaje.|Esperas contestación.|Despedida de carta formal.
`.trim().split('\n').map(r => r.split('|'));
const HIGH_WORD_HINTS = `
la naturaleza que nos rodea|el planeta se calienta|aire y agua sucios|lo que se tira|dar una segunda vida|sol y viento dando luz|meses sin llover|el agua lo cubre todo|gastar menos|que hace mal|que puede durar sin agotar|grupo de animales o plantas
todos los que convivimos|quienes mandan en el país|norma obligatoria|día de meter el voto|lo que puedes exigir|lo que tienes que cumplir|todos con lo mismo|no encontrar trabajo|preguntas a mucha gente|periódicos y periodistas|parar de trabajar para protestar|trato que aceptan dos partes
idea que pones sobre la mesa|hablar hasta cerrar un trato|cada uno cede algo|decir que no|hacer que piensen como tú|razón para defender algo|a pesar de eso|como resultado|al contrario que lo anterior|condición necesaria|sacar un tema|cuando se entiende otra cosa
trabajo para descubrir cosas|lo que se descubre|suposición por comprobar|lo que demuestra algo|máquinas que parecen pensar|pieza suelta de información|utensilio para una tarea|crear y hacer crecer|cuánto da de sí|en quien puedes confiar|que nadie husmee en tu vida|paso adelante
no saber qué pasará|deseo profundo de algo lejano|dejadez|juicio prudente|que dura un suspiro|que no se puede esquivar|delicado, casi imperceptible|restar valor o fuerza|ver apenas, a lo lejos|contradicción que tiene sentido|lo que hay detrás|que admite dos lecturas
un documento redactado|meter junto con la carta|reclamar contra una decisión|conjunto de reglas|que sigue en vigor|quien pide algo oficialmente|respuesta oficial de la administración|corregir un defecto|tiempo extra concedido|base que justifica|obedecer una norma|fecha que no se puede mover
`.trim().split('\n').map(r => r.split('|'));

const LEVELS = ['A1','A1','A1','A1','A1','A1','A1','A1','A2','A2','A2','A2','A2','A2','A2','A2','B1','B1','B1','B1'];
for (const u of HIGH) {
  const parse = s => s.trim().split('\n').map(l => { const [es, de, en, fr, it, pt, nl, sv, no, da] = l.split('|'); return {es, de, en, fr, it, pt, nl, sv, no, da}; });
  LEVELS.push(u.level);
  UNITS.push({...u, words: parse(u.words), phrases: parse(u.phrases), tip: {
    de:'En niveles altos, fíjate en el orden del verbo y en el subjuntivo (Konjunktiv II: hätte, wäre, könnte).',
    en:'Fíjate en las inversiones formales: "Had I known…", "Should you need…".'}});
}
