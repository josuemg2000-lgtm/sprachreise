// Sueco, noruego y danés para las 20 primeras lecciones (mismo orden) y las conversaciones.
const NORDIC = {
sv: { units: `
hej;hejdå;god morgon;god eftermiddag;god natt;snälla;tack;förlåt;ja;nej;vi ses senare;välkommen;Hur mår du?;Jag mår mycket bra;Trevligt att träffas;Vad heter du?
jag;du;han;hon;vi;namnet;landet;staden;åldern;språket;vännen;Spanien;Jag heter Ana;Jag kommer från Spanien;Jag bor i Berlin;Jag pratar lite tyska
ett;två;tre;fyra;fem;sex;sju;åtta;nio;tio;tjugo;hundra;Jag är tjugo år gammal;Vad kostar det här?;Det kostar tio euro;Vilket är ditt nummer?
måndag;tisdag;onsdag;torsdag;fredag;lördag;söndag;i dag;i morgon;i går;veckan;tiden;Vad är klockan?;Klockan är tre;I dag är det måndag;Vi ses i morgon
brödet;vattnet;mjölken;kaffet;äpplet;köttet;fisken;osten;ägget;grönsakerna;frukten;riset;Jag skulle vilja ha en kaffe, tack;Notan, tack;Jag är hungrig;Jag äter inte kött
huset;lägenheten;rummet;köket;badrummet;sängen;bordet;stolen;dörren;fönstret;nyckeln;hyran;Jag söker en lägenhet;Hur hög är hyran?;Värmen fungerar inte;Var är badrummet?
stationen;tåget;bussen;tunnelbanan;flygplatsen;biljetten;gatan;vänster;höger;rakt fram;hållplatsen;förseningen;Var ligger stationen?;En biljett till München, tack;Tåget är försenat;Sväng till vänster
affären;mataffären;pengarna;priset;billig;dyr;öppen;stängd;påsen;kortet;kontant;kläderna;Kan jag betala med kort?;Det är för dyrt;Jag tittar bara;Har ni en större storlek?
arbetet;chefen;kollegan;företaget;kontraktet;lönen;kontoret;meritförteckningen;anställningsintervjun;semestern;mötet;arbetspasset;Jag söker jobb;Jag jobbar som servitör;När börjar jag?;Kan du säga det igen, tack?
läkaren;sjukhuset;apoteket;smärtan;huvudet;magen;febern;medicinen;läkartiden;sjukförsäkringen;sjuk;hjälpen;Jag behöver en läkare;Jag har ont i huvudet;Jag vill boka en tid;Ring efter en ambulans!
stadshuset;folkbokföringskontoret;folkbokföringen;passet;blanketten;underskriften;bankkontot;skatten;tillståndet;adressen;efternamnet;födelsedatumet;Jag vill folkbokföra mig;Var ska jag skriva under?;Jag vill öppna ett konto;Jag förstår inte
vara;ha;gå;komma;göra;äta;dricka;prata;lära sig;vilja;kunna;behöva;Jag vill lära mig tyska;Jag ska åka till Tyskland;Pratar du engelska?;Jag kan hjälpa dig
vädret;solen;regnet;snön;vinden;molnet;kall;varm;våren;sommaren;hösten;vintern;I dag är det kallt;Det regnar;Hur är vädret?;Jag gillar sommaren
familjen;mamman;pappan;brodern;systern;sonen;dottern;föräldrarna;farfar;farmor;partnern;barnet;Jag har två bröder;Jag är gift;Min familj bor i Spanien;Har du barn?
glad;ledsen;trött;nervös;lugn;arg;förvånad;orolig;nöjd;uttråkad;rädslan;glädjen;Jag är lite trött;Jag är jätteglad;Jag saknar min familj;Oroa dig inte
mobilen;telefonnumret;meddelandet;samtalet;mejlet;lösenordet;laddaren;batteriet;skärmen;wifi;appen;täckningen;Vad är lösenordet till wifi?;Jag har ingen täckning;Ring mig senare;Jag skickar ett meddelande till dig
åsikten;emellertid;dessutom;därför;även om;kanske;säker;fördelen;nackdelen;viktig;möjlig;skälet;Enligt min mening är det så;Jag håller inte med;Det beror på priset;Du har helt rätt
bagaget;resväskan;flyget;avbokningen;återbetalningen;bokningen;gränsen;tullen;borttappad;stulen;polisanmälan;boendet;Jag har tappat bort min väska;Mitt flyg är inställt;Jag vill ha pengarna tillbaka;Kan du hjälpa mig med det här?
nästa år;förra året;förr;efteråt;redan;inte än;alltid;aldrig;ofta;drömmen;målet;erfarenheten;I går jobbade jag tio timmar;Nästa år flyttar jag;Jag har aldrig varit i Hamburg;Jag skulle vilja studera där
ansökan;utbildningen;examen;tidsfristen;uppdraget;kunden;fakturan;uppsägningen;övertiden;sjukskrivningen;lönebeskedet;befordran;Jag skickar min ansökan i dag;När går tiden ut?;I dag är jag sjukskriven;Jag skulle vilja be om löneförhöjning`,
talks: `
God morgon, kommer du för lägenheten?;Ja, jag har bokat tid.;Nej tack, jag har redan ätit.;Tåget är försenat.;Vad jobbar du med?;Jag jobbar som kock.;Jag har ont i huvudet.;Klockan är tre.;Har du några frågor?;Ja, hur stor är depositionen?;Jag är från Spanien.;God natt.
Vad har du för besvär?;Jag har ont i halsen.;Jag saknar en penna.;Jag söker jobb.;Sedan när?;Sedan i går.;Till vänster.;Med kort.;Har du sjukförsäkring?;Ja, här är mitt kort.;Jag äter inte kött.;Vi ses i morgon.
Berätta om dig själv.;Jag heter Ana och kommer från Spanien.;Notan, tack.;Det regnar.;Har du erfarenhet?;Ja, två år.;Ja, två ägg.;Det är för dyrt.;När kan du börja?;Nästa månad.;Förra året.;I köket.
Hur kan jag hjälpa dig?;Jag vill folkbokföra mig.;Jag vill ha en kaffe.;Jag tittar bara.;Ditt pass, tack.;Varsågod.;Jag är inte hungrig.;Sväng till höger.;Skriv under här.;Okej, tack.;Jag har tråkigt.;Smaklig måltid.` },
no: { units: `
hei;ha det;god morgen;god ettermiddag;god natt;vær så snill;takk;unnskyld;ja;nei;vi ses senere;velkommen;Hvordan har du det?;Jeg har det veldig bra;Hyggelig å møte deg;Hva heter du?
jeg;du;han;hun;vi;navnet;landet;byen;alderen;språket;vennen;Spania;Jeg heter Ana;Jeg kommer fra Spania;Jeg bor i Berlin;Jeg snakker litt tysk
en;to;tre;fire;fem;seks;sju;åtte;ni;ti;tjue;hundre;Jeg er tjue år gammel;Hva koster dette?;Det koster ti euro;Hva er nummeret ditt?
mandag;tirsdag;onsdag;torsdag;fredag;lørdag;søndag;i dag;i morgen;i går;uken;tiden;Hva er klokka?;Klokka er tre;I dag er det mandag;Vi ses i morgen
brødet;vannet;melken;kaffen;eplet;kjøttet;fisken;osten;egget;grønnsakene;frukten;risen;Jeg vil gjerne ha en kaffe, takk;Regningen, takk;Jeg er sulten;Jeg spiser ikke kjøtt
huset;leiligheten;rommet;kjøkkenet;badet;senga;bordet;stolen;døren;vinduet;nøkkelen;husleien;Jeg ser etter en leilighet;Hvor mye er husleien?;Varmen virker ikke;Hvor er badet?
stasjonen;toget;bussen;T-banen;flyplassen;billetten;gaten;venstre;høyre;rett fram;holdeplassen;forsinkelsen;Hvor er stasjonen?;En billett til München, takk;Toget er forsinket;Sving til venstre
butikken;matbutikken;pengene;prisen;billig;dyr;åpen;stengt;posen;kortet;kontant;klærne;Kan jeg betale med kort?;Det er for dyrt;Jeg bare ser;Har dere en større størrelse?
arbeidet;sjefen;kollegaen;bedriften;kontrakten;lønnen;kontoret;CV-en;jobbintervjuet;ferien;møtet;skiftet;Jeg ser etter jobb;Jeg jobber som servitør;Når begynner jeg?;Kan du gjenta det, takk?
legen;sykehuset;apoteket;smerten;hodet;magen;feberen;medisinen;legetimen;helseforsikringen;syk;hjelpen;Jeg trenger en lege;Jeg har vondt i hodet;Jeg vil bestille time;Ring etter en ambulanse!
rådhuset;folkeregisteret;flyttemeldingen;passet;skjemaet;underskriften;bankkontoen;skatten;tillatelsen;adressen;etternavnet;fødselsdatoen;Jeg vil melde flytting;Hvor skal jeg signere?;Jeg vil åpne en konto;Jeg forstår ikke
være;ha;gå;komme;gjøre;spise;drikke;snakke;lære;ville;kunne;trenge;Jeg vil lære tysk;Jeg skal reise til Tyskland;Snakker du engelsk?;Jeg kan hjelpe deg
været;sola;regnet;snøen;vinden;skyen;kald;varm;våren;sommeren;høsten;vinteren;I dag er det kaldt;Det regner;Hvordan er været?;Jeg liker sommeren
familien;moren;faren;broren;søsteren;sønnen;datteren;foreldrene;bestefaren;bestemoren;partneren;barnet;Jeg har to brødre;Jeg er gift;Familien min bor i Spania;Har du barn?
lykkelig;trist;trøtt;nervøs;rolig;sint;overrasket;bekymret;fornøyd;uinteressert;frykten;gleden;Jeg er litt trøtt;Jeg er veldig glad;Jeg savner familien min;Ikke vær bekymret
mobilen;telefonnummeret;meldingen;samtalen;e-posten;passordet;laderen;batteriet;skjermen;trådløst nett;appen;dekningen;Hva er passordet til nettet?;Jeg har ingen dekning;Ring meg senere;Jeg sender deg en melding
meningen;imidlertid;dessuten;derfor;selv om;kanskje;sikker;fordelen;ulempen;viktig;mulig;grunnen;Etter min mening er det slik;Jeg er ikke enig;Det kommer an på prisen;Du har helt rett
bagasjen;kofferten;flyvningen;avbestillingen;refusjonen;bestillingen;grensen;tollen;mistet;stjålet;politianmeldelsen;overnattingen;Jeg har mistet kofferten min;Flyet mitt er innstilt;Jeg vil ha pengene tilbake;Kan du hjelpe meg med dette?
neste år;i fjor;før;etterpå;allerede;ikke ennå;alltid;aldri;ofte;drømmen;målet;erfaringen;I går jobbet jeg ti timer;Neste år flytter jeg;Jeg har aldri vært i Hamburg;Jeg vil gjerne studere der
søknaden;utdanningen;graden;tidsfristen;oppdraget;kunden;fakturaen;oppsigelsen;overtiden;sykemeldingen;lønnsslippen;forfremmelsen;Jeg sender søknaden i dag;Når er fristen?;I dag er jeg sykemeldt;Jeg vil gjerne be om lønnsøkning`,
talks: `
God morgen, kommer du for leiligheten?;Ja, jeg har en avtale.;Nei takk, jeg har allerede spist.;Toget er forsinket.;Hva jobber du med?;Jeg jobber som kokk.;Jeg har vondt i hodet.;Klokka er tre.;Har du noen spørsmål?;Ja, hvor stort er depositumet?;Jeg er fra Spania.;God natt.
Hva feiler det deg?;Jeg har vondt i halsen.;Jeg mangler en penn.;Jeg ser etter jobb.;Siden når?;Siden i går.;Til venstre.;Med kort.;Har du helseforsikring?;Ja, her er kortet mitt.;Jeg spiser ikke kjøtt.;Vi ses i morgen.
Fortell om deg selv.;Jeg heter Ana og kommer fra Spania.;Regningen, takk.;Det regner.;Har du erfaring?;Ja, to år.;Ja, to egg.;Det er for dyrt.;Når kan du begynne?;Neste måned.;I fjor.;På kjøkkenet.
Hva kan jeg hjelpe med?;Jeg vil melde flytting.;Jeg vil ha en kaffe.;Jeg bare ser.;Passet ditt, takk.;Vær så god.;Jeg er ikke sulten.;Sving til høyre.;Signer her.;Greit, takk.;Jeg kjeder meg.;God appetitt.` },
da: { units: `
hej;farvel;godmorgen;god eftermiddag;godnat;vær så venlig;tak;undskyld;ja;nej;vi ses senere;velkommen;Hvordan har du det?;Jeg har det rigtig godt;Rart at møde dig;Hvad hedder du?
jeg;du;han;hun;vi;navnet;landet;byen;alderen;sproget;vennen;Spanien;Jeg hedder Ana;Jeg kommer fra Spanien;Jeg bor i Berlin;Jeg taler lidt tysk
en;to;tre;fire;fem;seks;syv;otte;ni;ti;tyve;hundrede;Jeg er tyve år gammel;Hvad koster det her?;Det koster ti euro;Hvad er dit nummer?
mandag;tirsdag;onsdag;torsdag;fredag;lørdag;søndag;i dag;i morgen;i går;ugen;tidspunktet;Hvad er klokken?;Klokken er tre;I dag er det mandag;Vi ses i morgen
brødet;vandet;mælken;kaffen;æblet;kødet;fisken;osten;ægget;grøntsagerne;frugten;risen;Jeg vil gerne have en kaffe, tak;Regningen, tak;Jeg er sulten;Jeg spiser ikke kød
huset;lejligheden;værelset;køkkenet;badeværelset;sengen;bordet;stolen;døren;vinduet;nøglen;huslejen;Jeg leder efter en lejlighed;Hvor meget er huslejen?;Varmen virker ikke;Hvor er badeværelset?
stationen;toget;bussen;metroen;lufthavnen;billetten;gaden;venstre;højre;lige ud;stoppestedet;forsinkelsen;Hvor ligger stationen?;En billet til München, tak;Toget er forsinket;Drej til venstre
butikken;supermarkedet;pengene;prisen;billig;dyr;åben;lukket;posen;kortet;kontant;tøjet;Kan jeg betale med kort?;Det er for dyrt;Jeg kigger bare;Har I en større størrelse?
arbejdet;chefen;kollegaen;firmaet;kontrakten;lønnen;kontoret;CV'et;jobsamtalen;ferien;mødet;vagten;Jeg søger arbejde;Jeg arbejder som tjener;Hvornår starter jeg?;Vil du gentage det, tak?
lægen;sygehuset;apoteket;smerten;hovedet;maven;feberen;medicinen;lægetiden;sygesikringen;syg;hjælpen;Jeg har brug for en læge;Jeg har ondt i hovedet;Jeg vil bestille en tid;Ring efter en ambulance!
rådhuset;borgerservice;folkeregistreringen;passet;blanketten;underskriften;bankkontoen;skatten;tilladelsen;adressen;efternavnet;fødselsdatoen;Jeg vil melde flytning;Hvor skal jeg skrive under?;Jeg vil åbne en konto;Jeg forstår det ikke
være;have;gå;komme;gøre;spise;drikke;tale;lære;ville;kunne;behøve;Jeg vil lære tysk;Jeg skal til Tyskland;Taler du engelsk?;Jeg kan hjælpe dig
vejret;solen;regnen;sneen;vinden;skyen;kold;varm;foråret;sommeren;efteråret;vinteren;I dag er det koldt;Det regner;Hvordan er vejret?;Jeg kan lide sommeren
familien;moren;faren;broren;søsteren;sønnen;datteren;forældrene;bedstefaren;bedstemoren;partneren;barnet;Jeg har to brødre;Jeg er gift;Min familie bor i Spanien;Har du børn?
lykkelig;trist;træt;nervøs;rolig;vred;overrasket;bekymret;tilfreds;uoplagt;frygten;glæden;Jeg er lidt træt;Jeg er meget glad;Jeg savner min familie;Bare rolig
mobilen;telefonnummeret;beskeden;opkaldet;e-mailen;adgangskoden;opladeren;batteriet;skærmen;trådløst net;appen;dækningen;Hvad er koden til nettet?;Jeg har ingen dækning;Ring til mig senere;Jeg sender dig en besked
holdningen;imidlertid;desuden;derfor;selvom;måske;sikker;fordelen;ulempen;vigtig;mulig;grunden;Efter min mening er det sådan;Jeg er ikke enig;Det afhænger af prisen;Du har helt ret
bagagen;kufferten;flyrejsen;aflysningen;refusionen;bookingen;grænsen;tolden;mistet;stjålet;politianmeldelsen;indkvarteringen;Jeg har mistet min kuffert;Mit fly er aflyst;Jeg vil have pengene tilbage;Kan du hjælpe mig med det her?
næste år;sidste år;før;bagefter;allerede;ikke endnu;altid;aldrig;tit;drømmen;målet;erfaringen;I går arbejdede jeg ti timer;Næste år flytter jeg;Jeg har aldrig været i Hamborg;Jeg vil gerne studere der
ansøgningen;uddannelsen;eksamensbeviset;tidsfristen;opgaven;kunden;fakturaen;opsigelsen;overarbejdet;sygemeldingen;lønsedlen;forfremmelsen;Jeg sender min ansøgning i dag;Hvornår er fristen?;I dag er jeg sygemeldt;Jeg vil gerne bede om lønforhøjelse`,
talks: `
Godmorgen, kommer du for lejligheden?;Ja, jeg har en aftale.;Nej tak, jeg har allerede spist.;Toget er forsinket.;Hvad laver du til daglig?;Jeg arbejder som kok.;Jeg har ondt i hovedet.;Klokken er tre.;Har du nogen spørgsmål?;Ja, hvor højt er depositummet?;Jeg er fra Spanien.;Godnat.
Hvad er der i vejen?;Jeg har ondt i halsen.;Jeg mangler en kuglepen.;Jeg søger arbejde.;Siden hvornår?;Siden i går.;Til venstre.;Med kort.;Er du sygeforsikret?;Ja, her er mit kort.;Jeg spiser ikke kød.;Vi ses i morgen.
Fortæl om dig selv.;Jeg hedder Ana og kommer fra Spanien.;Regningen, tak.;Det regner.;Har du erfaring?;Ja, to år.;Ja, to æg.;Det er for dyrt.;Hvornår kan du starte?;Næste måned.;Sidste år.;I køkkenet.
Hvad kan jeg hjælpe med?;Jeg vil melde flytning.;Jeg vil have en kaffe.;Jeg kigger bare.;Dit pas, tak.;Værsgo.;Jeg er ikke sulten.;Drej til højre.;Skriv under her.;Fint, tak.;Jeg keder mig.;Velbekomme.` },
};

for (const [lang, x] of Object.entries(NORDIC)) {
  x.units.trim().split('\n').forEach((row, i) => {
    const all = [...UNITS[i].words, ...UNITS[i].phrases];
    row.split(';').forEach((text, j) => all[j][lang] = text);
  });
  x.talks.trim().split('\n').forEach((row, i) => row.split(';').forEach((text, j) => TALKS[i].turns[j >> 2][j % 4] += '|' + text));
}
