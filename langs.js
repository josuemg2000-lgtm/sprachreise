// Traducciones extra. Mismo orden que data.js: por lección, 12 palabras y 4 frases; por conversación, 12 líneas.
const EXTRA = {
fr: { units: `
bonjour (salut);au revoir;bonjour (le matin);bon après-midi;bonne nuit;s'il vous plaît;merci;pardon;oui;non;à plus tard;bienvenue;Comment vas-tu ?;Je vais très bien;Enchanté;Comment tu t'appelles ?
je;tu;il;elle;nous;le nom;le pays;la ville;l'âge;la langue;l'ami;l'Espagne;Je m'appelle Ana;Je viens d'Espagne;J'habite à Berlin;Je parle un peu allemand
un;deux;trois;quatre;cinq;six;sept;huit;neuf;dix;vingt;cent;J'ai vingt ans;Combien ça coûte ?;Ça coûte dix euros;Quel est ton numéro ?
lundi;mardi;mercredi;jeudi;vendredi;samedi;dimanche;aujourd'hui;demain;hier;la semaine;l'heure;Quelle heure est-il ?;Il est trois heures;Aujourd'hui, c'est lundi;À demain
le pain;l'eau;le lait;le café;la pomme;la viande;le poisson;le fromage;l'œuf;les légumes;les fruits;le riz;Je voudrais un café, s'il vous plaît;L'addition, s'il vous plaît;J'ai faim;Je ne mange pas de viande
la maison;l'appartement;la chambre;la cuisine;la salle de bains;le lit;la table;la chaise;la porte;la fenêtre;la clé;le loyer;Je cherche un appartement;Quel est le prix du loyer ?;Le chauffage ne marche pas;Où est la salle de bains ?
la gare;le train;le bus;le métro;l'aéroport;le billet;la rue;à gauche;à droite;tout droit;l'arrêt;le retard;Où est la gare ?;Un billet pour Munich, s'il vous plaît;Le train est en retard;Tournez à gauche
le magasin;le supermarché;l'argent;le prix;bon marché;cher;ouvert;fermé;le sac;la carte;en espèces;les vêtements;Je peux payer par carte ?;C'est trop cher;Je regarde seulement;Vous avez une taille au-dessus ?
le travail;le patron;le collègue;l'entreprise;le contrat;le salaire;le bureau;le CV;l'entretien;les vacances;la réunion;le poste (horaire);Je cherche du travail;Je travaille comme serveur;Quand est-ce que je commence ?;Pouvez-vous répéter, s'il vous plaît ?
le médecin;l'hôpital;la pharmacie;la douleur;la tête;l'estomac;la fièvre;le médicament;le rendez-vous;l'assurance maladie;malade;l'aide;J'ai besoin d'un médecin;J'ai mal à la tête;Je voudrais prendre rendez-vous;Appelez une ambulance !
la mairie;le service des inscriptions;la déclaration de domicile;le passeport;le formulaire;la signature;le compte bancaire;l'impôt;le permis;l'adresse;le nom de famille;la date de naissance;Je voudrais déclarer mon domicile;Où dois-je signer ?;Je voudrais ouvrir un compte;Je ne comprends pas
être;avoir;aller;venir;faire;manger;boire;parler;apprendre;vouloir;pouvoir;avoir besoin;Je veux apprendre l'allemand;Je vais aller en Allemagne;Tu parles anglais ?;Je peux t'aider
le temps (météo);le soleil;la pluie;la neige;le vent;le nuage;froid;chaud;le printemps;l'été;l'automne;l'hiver;Il fait froid aujourd'hui;Il pleut;Quel temps fait-il ?;J'aime l'été
la famille;la mère;le père;le frère;la sœur;le fils;la fille;les parents;le grand-père;la grand-mère;le partenaire;l'enfant;J'ai deux frères;Je suis marié;Ma famille vit en Espagne;Tu as des enfants ?
heureux;triste;fatigué;nerveux;calme;fâché;surpris;inquiet;content;ennuyé;la peur;la joie;Je suis un peu fatigué;Je suis très content;Ma famille me manque;Ne t'inquiète pas
le portable;le numéro de téléphone;le message;l'appel;le courriel;le mot de passe;le chargeur;la batterie;l'écran;le wifi;l'application;le réseau;Quel est le mot de passe du wifi ?;Je n'ai pas de réseau;Appelle-moi plus tard;Je t'envoie un message`,
talks: `
Bonjour, vous venez pour l'appartement ?;Oui, j'ai rendez-vous.;Non merci, j'ai déjà mangé.;Le train est en retard.;Que faites-vous dans la vie ?;Je travaille comme cuisinier.;J'ai mal à la tête.;Il est trois heures.;Avez-vous des questions ?;Oui, combien est la caution ?;Je viens d'Espagne.;Bonne nuit.
Qu'est-ce qui vous arrive ?;J'ai mal à la gorge.;Il me manque un stylo.;Je cherche du travail.;Depuis quand ?;Depuis hier.;Vers la gauche.;Par carte.;Vous avez une assurance ?;Oui, voici ma carte.;Je ne mange pas de viande.;À demain.
Parlez-moi de vous.;Je m'appelle Ana et je viens d'Espagne.;L'addition, s'il vous plaît.;Il pleut.;Avez-vous de l'expérience ?;Oui, deux ans.;Oui, deux œufs.;C'est trop cher.;Quand pouvez-vous commencer ?;Le mois prochain.;L'année dernière.;Dans la cuisine.
Comment puis-je vous aider ?;Je voudrais déclarer mon domicile.;Je voudrais un café.;Je regarde seulement.;Votre passeport, s'il vous plaît.;Le voici.;Je n'ai pas faim.;Tournez à droite.;Signez ici.;D'accord, merci.;Je m'ennuie.;Bon appétit.` },
it: { units: `
ciao;arrivederci;buongiorno;buon pomeriggio;buonanotte;per favore;grazie;scusa;sì;no;a più tardi;benvenuto;Come stai?;Sto molto bene;Piacere;Come ti chiami?
io;tu;lui;lei;noi;il nome;il paese;la città;l'età;la lingua;l'amico;la Spagna;Mi chiamo Ana;Vengo dalla Spagna;Abito a Berlino;Parlo un po' di tedesco
uno;due;tre;quattro;cinque;sei;sette;otto;nove;dieci;venti;cento;Ho vent'anni;Quanto costa questo?;Costa dieci euro;Qual è il tuo numero?
lunedì;martedì;mercoledì;giovedì;venerdì;sabato;domenica;oggi;domani;ieri;la settimana;l'ora;Che ore sono?;Sono le tre;Oggi è lunedì;A domani
il pane;l'acqua;il latte;il caffè;la mela;la carne;il pesce;il formaggio;l'uovo;la verdura;la frutta;il riso;Vorrei un caffè, per favore;Il conto, per favore;Ho fame;Non mangio carne
la casa;l'appartamento;la camera;la cucina;il bagno;il letto;il tavolo;la sedia;la porta;la finestra;la chiave;l'affitto;Cerco un appartamento;Quanto è l'affitto?;Il riscaldamento non funziona;Dov'è il bagno?
la stazione;il treno;l'autobus;la metropolitana;l'aeroporto;il biglietto;la strada;a sinistra;a destra;sempre dritto;la fermata;il ritardo;Dov'è la stazione?;Un biglietto per Monaco, per favore;Il treno è in ritardo;Giri a sinistra
il negozio;il supermercato;i soldi;il prezzo;economico;caro;aperto;chiuso;la busta;la carta;in contanti;i vestiti;Posso pagare con la carta?;È troppo caro;Sto solo guardando;Ha una taglia più grande?
il lavoro;il capo;il collega;l'azienda;il contratto;lo stipendio;l'ufficio;il curriculum;il colloquio;le ferie;la riunione;il turno;Cerco lavoro;Lavoro come cameriere;Quando comincio?;Può ripetere, per favore?
il medico;l'ospedale;la farmacia;il dolore;la testa;lo stomaco;la febbre;la medicina;l'appuntamento;l'assicurazione sanitaria;malato;l'aiuto;Ho bisogno di un medico;Ho mal di testa;Vorrei prendere un appuntamento;Chiamate un'ambulanza!
il municipio;l'ufficio anagrafe;l'iscrizione anagrafica;il passaporto;il modulo;la firma;il conto in banca;la tassa;il permesso;l'indirizzo;il cognome;la data di nascita;Vorrei registrare la residenza;Dove devo firmare?;Vorrei aprire un conto;Non lo capisco
essere;avere;andare;venire;fare;mangiare;bere;parlare;imparare;volere;potere;avere bisogno;Voglio imparare il tedesco;Andrò in Germania;Parli inglese?;Posso aiutarti
il tempo (meteo);il sole;la pioggia;la neve;il vento;la nuvola;freddo;caldo;la primavera;l'estate;l'autunno;l'inverno;Oggi fa freddo;Sta piovendo;Che tempo fa?;Mi piace l'estate
la famiglia;la madre;il padre;il fratello;la sorella;il figlio;la figlia;i genitori;il nonno;la nonna;il partner;il bambino;Ho due fratelli;Sono sposato;La mia famiglia vive in Spagna;Hai figli?
felice;triste;stanco;nervoso;tranquillo;arrabbiato;sorpreso;preoccupato;contento;annoiato;la paura;la gioia;Sono un po' stanco;Sono molto contento;Mi manca la mia famiglia;Non ti preoccupare
il cellulare;il numero di telefono;il messaggio;la chiamata;la posta elettronica;la password;il caricabatterie;la batteria;lo schermo;la rete wifi;l'applicazione;il segnale;Qual è la password del wifi?;Non ho segnale;Chiamami dopo;Ti mando un messaggio`,
talks: `
Buongiorno, è qui per l'appartamento?;Sì, ho un appuntamento.;No grazie, ho già mangiato.;Il treno è in ritardo.;Che lavoro fa?;Lavoro come cuoco.;Ho mal di testa.;Sono le tre.;Ha qualche domanda?;Sì, quanto è la cauzione?;Vengo dalla Spagna.;Buonanotte.
Che cosa si sente?;Ho mal di gola.;Mi manca una penna.;Cerco lavoro.;Da quando?;Da ieri.;A sinistra.;Con la carta.;Ha l'assicurazione sanitaria?;Sì, ecco la mia tessera.;Non mangio carne.;A domani.
Mi parli di lei.;Mi chiamo Ana e vengo dalla Spagna.;Il conto, per favore.;Sta piovendo.;Ha esperienza?;Sì, due anni.;Sì, due uova.;È troppo caro.;Quando può cominciare?;Il mese prossimo.;L'anno scorso.;In cucina.
Come posso aiutarla?;Vorrei registrare la residenza.;Vorrei un caffè.;Sto solo guardando.;Il passaporto, per favore.;Ecco a lei.;Non ho fame.;Giri a destra.;Firmi qui.;Va bene, grazie.;Mi annoio.;Buon appetito.` },
pt: { units: `
olá;adeus;bom dia;boa tarde;boa noite;por favor;obrigado;desculpa;sim;não;até logo;bem-vindo;Como estás?;Estou muito bem;Muito prazer;Como te chamas?
eu;tu;ele;ela;nós;o nome;o país;a cidade;a idade;o idioma;o amigo;a Espanha;Chamo-me Ana;Venho de Espanha;Moro em Berlim;Falo um pouco de alemão
um;dois;três;quatro;cinco;seis;sete;oito;nove;dez;vinte;cem;Tenho vinte anos;Quanto custa isto?;Custa dez euros;Qual é o teu número?
segunda-feira;terça-feira;quarta-feira;quinta-feira;sexta-feira;sábado;domingo;hoje;amanhã;ontem;a semana;a hora;Que horas são?;São três horas;Hoje é segunda-feira;Até amanhã
o pão;a água;o leite;o café;a maçã;a carne;o peixe;o queijo;o ovo;os legumes;a fruta;o arroz;Queria um café, por favor;A conta, por favor;Tenho fome;Não como carne
a casa;o apartamento;o quarto;a cozinha;a casa de banho;a cama;a mesa;a cadeira;a porta;a janela;a chave;a renda;Procuro um apartamento;Quanto é a renda?;O aquecimento não funciona;Onde fica a casa de banho?
a estação;o comboio;o autocarro;o metro;o aeroporto;o bilhete;a rua;à esquerda;à direita;sempre em frente;a paragem;o atraso;Onde fica a estação?;Um bilhete para Munique, por favor;O comboio está atrasado;Vire à esquerda
a loja;o supermercado;o dinheiro;o preço;barato;caro;aberto;fechado;o saco;o cartão;em dinheiro;a roupa;Posso pagar com cartão?;É demasiado caro;Estou só a ver;Tem um tamanho maior?
o trabalho;o chefe;o colega;a empresa;o contrato;o salário;o escritório;o currículo;a entrevista;as férias;a reunião;o turno;Procuro trabalho;Trabalho como empregado de mesa;Quando começo?;Pode repetir, por favor?
o médico;o hospital;a farmácia;a dor;a cabeça;o estômago;a febre;o medicamento;a consulta;o seguro de saúde;doente;a ajuda;Preciso de um médico;Dói-me a cabeça;Queria marcar uma consulta;Chame uma ambulância!
a câmara municipal;o registo de residentes;a inscrição de residência;o passaporte;o formulário;a assinatura;a conta bancária;o imposto;a autorização;a morada;o apelido;a data de nascimento;Quero registar a minha morada;Onde tenho de assinar?;Quero abrir uma conta;Não percebo
ser;ter;ir;vir;fazer;comer;beber;falar;aprender;querer;poder;precisar;Quero aprender alemão;Vou para a Alemanha;Falas inglês?;Posso ajudar-te
o tempo (clima);o sol;a chuva;a neve;o vento;a nuvem;frio;quente;a primavera;o verão;o outono;o inverno;Hoje está frio;Está a chover;Que tempo está?;Gosto do verão
a família;a mãe;o pai;o irmão;a irmã;o filho;a filha;os pais;o avô;a avó;o parceiro;a criança;Tenho dois irmãos;Sou casado;A minha família vive em Espanha;Tens filhos?
feliz;triste;cansado;nervoso;calmo;zangado;surpreendido;preocupado;contente;aborrecido;o medo;a alegria;Estou um pouco cansado;Fico muito contente;Tenho saudades da minha família;Não te preocupes
o telemóvel;o número de telefone;a mensagem;a chamada;o e-mail;a palavra-passe;o carregador;a bateria;o ecrã;a rede wifi;a aplicação;a rede móvel;Qual é a palavra-passe do wifi?;Não tenho rede;Liga-me depois;Vou mandar-te uma mensagem`,
talks: `
Bom dia, vem por causa do apartamento?;Sim, tenho uma marcação.;Não, obrigado, já comi.;O comboio está atrasado.;O que faz na vida?;Trabalho como cozinheiro.;Dói-me a cabeça.;São três horas.;Tem alguma pergunta?;Sim, quanto é a caução?;Sou de Espanha.;Boa noite.
O que se passa?;Dói-me a garganta.;Falta-me uma caneta.;Procuro trabalho.;Desde quando?;Desde ontem.;Para a esquerda.;Com cartão.;Tem seguro de saúde?;Sim, aqui está o meu cartão.;Não como carne.;Até amanhã.
Fale-me de si.;Chamo-me Ana e venho de Espanha.;A conta, por favor.;Está a chover.;Tem experiência?;Sim, dois anos.;Sim, dois ovos.;É demasiado caro.;Quando pode começar?;No próximo mês.;No ano passado.;Na cozinha.
Em que posso ajudar?;Quero registar a minha morada.;Quero um café.;Estou só a ver.;O passaporte, por favor.;Aqui tem.;Não tenho fome.;Vire à direita.;Assine aqui.;Está bem, obrigado.;Estou aborrecido.;Bom apetite.` },
nl: { units: `
hallo;tot ziens;goedemorgen;goedemiddag;goedenacht;alsjeblieft;dank je;sorry;ja;nee;tot later;welkom;Hoe gaat het?;Het gaat heel goed;Aangenaam;Hoe heet je?
ik;jij;hij;zij;wij;de naam;het land;de stad;de leeftijd;de taal;de vriend;Spanje;Ik heet Ana;Ik kom uit Spanje;Ik woon in Berlijn;Ik spreek een beetje Duits
een;twee;drie;vier;vijf;zes;zeven;acht;negen;tien;twintig;honderd;Ik ben twintig jaar oud;Hoeveel kost dit?;Het kost tien euro;Wat is je nummer?
maandag;dinsdag;woensdag;donderdag;vrijdag;zaterdag;zondag;vandaag;morgen;gisteren;de week;de tijd;Hoe laat is het?;Het is drie uur;Vandaag is het maandag;Tot morgen
het brood;het water;de melk;de koffie;de appel;het vlees;de vis;de kaas;het ei;de groente;het fruit;de rijst;Ik wil graag een koffie, alstublieft;De rekening, alstublieft;Ik heb honger;Ik eet geen vlees
het huis;het appartement;de kamer;de keuken;de badkamer;het bed;de tafel;de stoel;de deur;het raam;de sleutel;de huur;Ik zoek een appartement;Hoeveel is de huur?;De verwarming doet het niet;Waar is de badkamer?
het station;de trein;de bus;de metro;de luchthaven;het kaartje;de straat;links;rechts;rechtdoor;de halte;de vertraging;Waar is het station?;Een kaartje naar München, alstublieft;De trein heeft vertraging;Sla linksaf
de winkel;de supermarkt;het geld;de prijs;goedkoop;duur;open;gesloten;de tas;de pinpas;contant;de kleding;Kan ik met de kaart betalen?;Het is te duur;Ik kijk alleen even;Heeft u een grotere maat?
het werk;de baas;de collega;het bedrijf;het contract;het salaris;het kantoor;het cv;het sollicitatiegesprek;de vakantie;de vergadering;de dienst;Ik zoek werk;Ik werk als ober;Wanneer begin ik?;Kunt u dat herhalen, alstublieft?
de dokter;het ziekenhuis;de apotheek;de pijn;het hoofd;de maag;de koorts;het medicijn;de afspraak;de zorgverzekering;ziek;de hulp;Ik heb een dokter nodig;Ik heb hoofdpijn;Ik wil een afspraak maken;Bel een ambulance!
het gemeentehuis;het bevolkingsloket;de inschrijving;het paspoort;het formulier;de handtekening;de bankrekening;de belasting;de vergunning;het adres;de achternaam;de geboortedatum;Ik wil me inschrijven;Waar moet ik tekenen?;Ik wil een rekening openen;Ik begrijp het niet
zijn;hebben;gaan;komen;doen;eten;drinken;spreken;leren;willen;kunnen;nodig hebben;Ik wil Duits leren;Ik ga naar Duitsland;Spreek je Engels?;Ik kan je helpen
het weer;de zon;de regen;de sneeuw;de wind;de wolk;koud;heet;de lente;de zomer;de herfst;de winter;Vandaag is het koud;Het regent;Wat voor weer is het?;Ik hou van de zomer
de familie;de moeder;de vader;de broer;de zus;de zoon;de dochter;de ouders;de opa;de oma;de partner;het kind;Ik heb twee broers;Ik ben getrouwd;Mijn familie woont in Spanje;Heb je kinderen?
gelukkig;verdrietig;moe;zenuwachtig;rustig;boos;verrast;bezorgd;tevreden;verveeld;de angst;de vreugde;Ik ben een beetje moe;Ik ben heel blij;Ik mis mijn familie;Maak je geen zorgen
de mobiele telefoon;het telefoonnummer;het bericht;het telefoontje;de e-mail;het wachtwoord;de oplader;de batterij;het scherm;de wifi;de app;het bereik;Wat is het wifi-wachtwoord?;Ik heb geen bereik;Bel me later;Ik stuur je een bericht`,
talks: `
Goedemorgen, komt u voor het appartement?;Ja, ik heb een afspraak.;Nee dank u, ik heb al gegeten.;De trein heeft vertraging.;Wat voor werk doet u?;Ik werk als kok.;Ik heb hoofdpijn.;Het is drie uur.;Heeft u nog vragen?;Ja, hoe hoog is de borg?;Ik kom uit Spanje.;Goedenacht.
Wat scheelt eraan?;Ik heb keelpijn.;Ik mis een pen.;Ik zoek werk.;Sinds wanneer?;Sinds gisteren.;Naar links.;Met de kaart.;Bent u verzekerd?;Ja, hier is mijn pas.;Ik eet geen vlees.;Tot morgen.
Vertel eens over uzelf.;Ik heet Ana en ik kom uit Spanje.;De rekening, alstublieft.;Het regent.;Heeft u ervaring?;Ja, twee jaar.;Ja, twee eieren.;Het is te duur.;Wanneer kunt u beginnen?;Volgende maand.;Vorig jaar.;In de keuken.
Waarmee kan ik u helpen?;Ik wil me inschrijven.;Ik wil een koffie.;Ik kijk alleen even.;Uw paspoort, alstublieft.;Alstublieft.;Ik heb geen honger.;Sla rechtsaf.;Teken hier.;Goed, dank u.;Ik verveel me.;Eet smakelijk.` },
};

// Junta las traducciones con las lecciones de data.js
for (const [lang, x] of Object.entries(EXTRA)) {
  x.units.trim().split('\n').forEach((row, i) => {
    const all = [...UNITS[i].words, ...UNITS[i].phrases];
    row.split(';').forEach((text, j) => all[j][lang] = text);
  });
  x.talks.trim().split('\n').forEach((row, i) => row.split(';').forEach((text, j) => TALKS[i].turns[j >> 2][j % 4] += '|' + text));
}
