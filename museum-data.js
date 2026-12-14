/******************************************************************
 * Museum — l'elenco delle app
 *
 * Un oggetto per app.
 *
 * campi:
 *   id        nome del file dell'icona in icone/  (e chiave stabile)
 *   nome      come si chiama
 *   sotto     una riga sola: cos'e'
 *   testo     la descrizione della scheda
 *   url       dove si gioca / si usa
 *   repo      il codice
 *   tipo      gioco | strumento | scuola | svago
 *   tag       parole per la ricerca e i filtri
 *   nato      quando e' nata l'app (creazione del repo): serve a ordinare
 ******************************************************************/
const APP = [
  {
    id: 'alea', nome: 'Alea', sotto: 'Un dado con otto facce di carattere',
    testo: 'Si sceglie il valore massimo (d4, d20, d100 o quello che vuoi) e si lancia. Lo storico tiene tutti i tiri; con «senza ripetizioni» un numero non ricompare finché non sono usciti tutti, e a giro completo l’app avvisa. Otto temi ben distinti: heavy metal, high fantasy, sci-fi, arcade, casinò, pirati, horror e candy. Suono dei dadi, spento di serie.',
    url: 'https://fithzhood.github.io/alea/alea.html',
    repo: 'https://github.com/fithzhood/alea',
    tipo: 'strumento', tag: ['dado', 'dadi', 'sorteggio', 'temi', 'giochi da tavolo'], nato: '2026-09-17'
  },
  {
    id: 'animetracker', nome: 'Anime Tracker', sotto: 'A che puntata sono, serie per serie',
    testo: 'Ogni serie ha la sua copertina, l\'ultimo episodio visto e il prossimo da vedere, che si muovono con gli stessi tasti. Una stella segna quelle in pari, un pallino quelle finite.',
    url: 'https://fithzhood.github.io/animetracker/animetracker.html',
    repo: 'https://github.com/fithzhood/animetracker',
    tipo: 'strumento', tag: ['anime', 'serie', 'episodi', 'elenco'], nato: '2026-09-12'
  },
  {
    id: 'aqua', nome: 'Aqua Siege', sotto: 'Sopravvivenza a ondate, con l\'acqua come arma',
    testo: 'Si difende un pozzo da creature lente e numerose. L\'acqua si pompa, si mescola e diventa munizione: ogni ricetta ha un effetto diverso, e il ricettario si riempie giocando.',
    url: 'https://fithzhood.github.io/aqua-clear/aqua-clear.html',
    repo: 'https://github.com/fithzhood/aqua-clear',
    tipo: 'gioco', tag: ['sopravvivenza', 'ondate', 'azione', 'ricette'], nato: '2026-07-10'
  },
  {
    id: 'auguri', nome: 'Auguri', sotto: 'Due pulsantoni e un augurio',
    testo: 'Una pagina sola, fatta per essere aperta al volo su un telefono: due pulsanti grandi, niente altro intorno.',
    url: 'https://fithzhood.github.io/auguri/auguri.html',
    repo: 'https://github.com/fithzhood/auguri',
    tipo: 'svago', tag: ['auguri', 'pagina singola'], nato: '2026-08-02'
  },
  {
    id: 'brainflip', nome: 'BrainFlip', sotto: 'Quiz a flashcard, una domanda alla volta',
    testo: 'Si legge la domanda, si sceglie fra quattro risposte in colonna e si scopre subito se era quella. Le domande sono immagini: formule e figure di ottica come stanno sul foglio, non testo riscritto.',
    url: 'https://fithzhood.github.io/brainflip-clear/brainflip-clear.html',
    repo: 'https://github.com/fithzhood/brainflip-clear',
    tipo: 'scuola', tag: ['flashcard', 'quiz', 'fisica', 'ottica', 'ripasso'], nato: '2026-09-12'
  },
  {
    id: 'brick-builder', nome: 'Brick Builder', sotto: 'Costruire set LEGO pezzo per pezzo',
    testo: 'Prende i set veri dall\'archivio pubblico e li fa montare a schermo, un mattoncino alla volta, seguendo le istruzioni come si farebbe sul tavolo.',
    url: 'https://fithzhood.github.io/brick-builder/brick-builder.html',
    repo: 'https://github.com/fithzhood/brick-builder',
    tipo: 'strumento', tag: ['lego', 'costruzioni', '3d'], nato: '2026-07-08'
  },
  {
    id: 'campo-elettrico', nome: 'Campo Elettrico', sotto: 'Cariche sul piano e le linee che disegnano',
    testo: 'Si mettono cariche positive e negative dove si vuole, poi si lascia andare una carica di prova: seguendo il campo, la sua traccia è la linea di campo. Con l\'inerzia accesa si muove invece con la forza vera, e la linea tratteggiata accanto mostra quanto se ne allontana. «Campo completo» le disegna tutte.',
    url: 'https://fithzhood.github.io/campo-elettrico/campo-elettrico.html',
    repo: 'https://github.com/fithzhood/campo-elettrico',
    tipo: 'scuola', tag: ['fisica', 'elettrostatica', 'campo elettrico', 'linee di campo', 'simulazione'], nato: '2026-10-12'
  },
  {
    id: 'compasso', nome: 'Compasso', sotto: 'La matematica del liceo, un argomento alla volta',
    testo: 'Trentadue argomenti, dagli insiemi numerici agli integrali: spiegazioni con grafici interattivi e animazioni, esempi svolti, flashcard da scegliere e ripassare, esercizi con il controllo della risposta, quiz di teoria. Zenone, la tartaruga, dà suggerimenti e racconta i matematici.',
    url: 'https://fithzhood.github.io/compasso/compasso.html',
    repo: 'https://github.com/fithzhood/compasso',
    tipo: 'scuola', tag: ['matematica', 'liceo', 'flashcard', 'quiz', 'esercizi', 'grafici', 'animazioni', 'ripasso'], nato: '2026-09-08'
  },
  {
    id: 'coulomb', nome: 'Coulomb', sotto: 'Ripasso a domande: cariche elettriche e legge di Coulomb',
    testo: 'Domande a quattro risposte sulla carica elettrica, l’elettrizzazione, la legge di Coulomb, la costante dielettrica e le forze fra tre cariche, più esercizi con numeri sempre nuovi. Dopo ogni risposta, la spiegazione a passi. Pensata per chi ha DSA: carattere ad alta leggibilità, frasi corte, e un tasto che legge tutto ad alta voce.',
    url: 'https://fithzhood.github.io/coulomb/coulomb.html',
    repo: 'https://github.com/fithzhood/coulomb',
    tipo: 'scuola', tag: ['fisica', 'elettrostatica', 'quiz', 'esercizi', 'ripasso', 'dsa'], nato: '2026-10-21'
  },
  {
    id: 'cronoitalia', nome: 'CronoItalia', sotto: 'La carta d\'Italia che cambia con l\'anno',
    testo: 'Si sposta l\'anno e i confini degli stati italiani si ridisegnano. Accanto alla carta ci sono diorami a voxel delle scene di quel periodo.',
    url: 'https://fithzhood.github.io/cronoitalia/cronoitalia.html',
    repo: 'https://github.com/fithzhood/cronoitalia',
    tipo: 'scuola', tag: ['storia', 'geografia', 'italia', 'mappa', 'voxel'], nato: '2026-08-01'
  },
  {
    id: 'dice-roller', nome: 'Lancia Dadi', sotto: 'Dadi di ogni faccia, sul telefono',
    testo: 'Si sceglie quanti dadi e di che tipo, si tira, si legge il totale. Serve a chi gioca di ruolo o da tavolo e non ha i dadi sottomano.',
    url: 'https://fithzhood.github.io/dice-roller/dice.html',
    repo: 'https://github.com/fithzhood/dice-roller',
    tipo: 'strumento', tag: ['dadi', 'gioco da tavolo', 'ruolo'], nato: '2026-07-07'
  },
  {
    id: 'element', nome: 'Element Battle', sotto: 'Duelli a elementi, con i colpi contati',
    testo: 'Cinque elementi in mano, contati: ogni colpo tirato e\' un colpo in meno. Fuoco batte natura, natura batte acqua, acqua batte fuoco; luce e buio cambiano quanti attacchi restano.',
    url: 'https://fithzhood.github.io/element-clear/element-clear.html',
    repo: 'https://github.com/fithzhood/element-clear',
    tipo: 'gioco', tag: ['carte', 'elementi', 'roguelite', 'boss'], nato: '2026-08-28'
  },
  {
    id: 'faida', nome: 'Faida', sotto: 'Un automa cellulare a matrice di relazioni',
    testo: 'Sasso-carta-forbice portato all\'estremo: ogni coppia di colori puo\' vincere, perdere o ignorarsi, e da quelle regole nascono da sole fronti, sacche e tregue.',
    url: 'https://fithzhood.github.io/faida/faida.html',
    repo: 'https://github.com/fithzhood/faida',
    tipo: 'svago', tag: ['automa cellulare', 'simulazione', 'colori'], nato: '2026-08-19'
  },
  {
    id: 'flipflop', nome: 'FlipFlop', sotto: 'Lights-out su una griglia di carte',
    testo: 'Ogni tocco gira una carta e le quattro adiacenti. Si vince quando tutte mostrano la stessa faccia: la griglia va da 3x3 a 10x10.',
    url: 'https://fithzhood.github.io/flipflop-clear/flipflop-clear.html',
    repo: 'https://github.com/fithzhood/flipflop-clear',
    tipo: 'gioco', tag: ['puzzle', 'lights out', 'griglia'], nato: '2026-07-30'
  },
  {
    id: 'forgetful-fish', nome: 'Forgetful Fish', sotto: 'Il formato Dandan di Magic, contro il computer',
    testo: 'Un mazzo solo, condiviso fra i due giocatori, e creature che possono attaccare solo se sopra c\'e\' un\'isola. Partita completa contro un avversario automatico.',
    url: 'https://fithzhood.github.io/forgetful-fish/forgetful-fish.html',
    repo: 'https://github.com/fithzhood/forgetful-fish',
    tipo: 'gioco', tag: ['carte', 'magic', 'dandan', 'contro il computer'], nato: '2026-07-12'
  },
  {
    id: 'formazione-ia', nome: 'Come funziona un modello linguistico', sotto: 'Modulo di formazione, primo incontro',
    testo: 'Le slide di una lezione sull\'intelligenza artificiale: cosa fa davvero un modello quando scrive, e cosa non fa.',
    url: 'https://fithzhood.github.io/formazione-ia/modulo-1-presentazione.html',
    repo: 'https://github.com/fithzhood/formazione-ia',
    tipo: 'scuola', tag: ['intelligenza artificiale', 'lezione', 'slide'], nato: '2026-08-07'
  },
  {
    id: 'gesture-runner', nome: 'Gesture Runner', sotto: 'Un runner che si gioca con due pollici',
    testo: 'Si corre da soli: i pollici servono a disegnare i gesti che saltano, colpiscono e raccolgono. Il gioco insegna una mossa alla volta.',
    url: 'https://fithzhood.github.io/gesture-runner/gesture-runner.html',
    repo: 'https://github.com/fithzhood/gesture-runner',
    tipo: 'gioco', tag: ['runner', 'gesti', 'azione', 'orizzontale'], nato: '2026-08-18'
  },
  {
    id: 'gif-editor', nome: 'GIF Editor', sotto: 'Tagliare, montare e riscrivere GIF',
    testo: 'Apre GIF e WebP animate, ne cambia velocita\' e ordine dei fotogrammi, ritaglia, scrive sopra e risalva. Tutto nel browser, senza caricare niente da nessuna parte.',
    url: 'https://fithzhood.github.io/gif-editor/gif-editor.html',
    repo: 'https://github.com/fithzhood/gif-editor',
    tipo: 'strumento', tag: ['gif', 'immagini', 'montaggio', 'webp'], nato: '2026-08-16'
  },
  {
    id: 'goniometria', nome: 'Formulario di Goniometria', sotto: 'Le formule, con la legenda dei simboli',
    testo: 'Tutte le formule della goniometria in una pagina cercabile, ognuna con la legenda dei simboli e un esempio svolto. Nato dagli appunti a mano di un quaderno.',
    url: 'https://fithzhood.github.io/goniometria/formulario-goniometria.html',
    repo: 'https://github.com/fithzhood/goniometria',
    tipo: 'scuola', tag: ['matematica', 'goniometria', 'formule', 'ripasso'], nato: '2026-08-04'
  },
  {
    id: 'kuot', nome: 'Kuot', sotto: 'Citazioni, con la faccia di chi le ha dette',
    testo: 'Una raccolta di frasi da leggere una alla volta, ognuna con il ritratto dell\'autore. Si aggiungono, si cercano e si tengono in tasca.',
    url: 'https://fithzhood.github.io/kuot/kuot.html',
    repo: 'https://github.com/fithzhood/kuot',
    tipo: 'svago', tag: ['citazioni', 'frasi', 'raccolta', 'autori'], nato: '2026-09-12'
  },
  {
    id: 'palestra-goniometria', nome: 'Palestra di Goniometria', sotto: 'Esercizi, quiz e schede da ripasso',
    testo: 'La parte che si fa: teoria breve, esempi, flashcard e quiz sugli angoli e sulla circonferenza goniometrica.',
    url: 'https://fithzhood.github.io/goniometria/palestra-goniometria.html',
    repo: 'https://github.com/fithzhood/goniometria',
    tipo: 'scuola', tag: ['matematica', 'goniometria', 'esercizi', 'quiz'], nato: '2026-08-04'
  },
  {
    id: 'holdemz', nome: 'Holdemz', sotto: 'Texas hold\'em a un tavolo ellittico',
    testo: 'Quattro avversari, ognuno con un carattere suo, attorno a un tavolo dove il giro dei posti e\' l\'ordine di gioco. Si gioca fino a che ne resta uno.',
    url: 'https://fithzhood.github.io/holdemz-clear/holdemz-clear.html',
    repo: 'https://github.com/fithzhood/holdemz-clear',
    tipo: 'gioco', tag: ['carte', 'poker', 'contro il computer'], nato: '2026-08-27'
  },
  {
    id: 'horned-garden', nome: 'Horned Garden', sotto: 'Un rompicapo di logica a numeri',
    testo: 'Ogni casella dice quanti dei suoi vicini sono vivi. Da li\' si deduce il resto del giardino: un livello alla volta, senza fortuna.',
    url: 'https://fithzhood.github.io/horned-garden/horned-garden.html',
    repo: 'https://github.com/fithzhood/horned-garden',
    tipo: 'gioco', tag: ['puzzle', 'logica', 'deduzione'], nato: '2026-07-19'
  },
  {
    id: 'inkfinite', nome: 'Inkfinite', sotto: 'Una lavagna infinita per scrivere col pennino',
    testo: 'Si scrive, si sposta e si ingrandisce senza mai arrivare al bordo. Penna con pressione, evidenziatore, puntatore laser che svanisce, forme con i vertici da trascinare e un piano cartesiano. Fondo e quadretti a scelta, fino a nove pagine, e una minimappa per ritrovarsi.',
    url: 'https://fithzhood.github.io/inkfinite/inkfinite.html',
    repo: 'https://github.com/fithzhood/inkfinite',
    tipo: 'strumento', tag: ['lavagna', 'disegno', 'pennino', 'appunti', 'tablet', 'lezione'], nato: '2026-10-13'
  },
  {
    id: 'interlinea', nome: 'Interlinea', sotto: 'Sottotitoli tradotti dal vivo, per la LIM',
    testo: 'Ascolta chi parla, scrive quello che dice e mette accanto la traduzione, frase per frase; la frase in corso sta in basso, in grande. Whisper gira dentro il browser, sulla scheda grafica del PC: la prima volta si scarica, poi resta. La traduzione la fa Google.',
    url: 'https://fithzhood.github.io/interlinea/interlinea.html',
    repo: 'https://github.com/fithzhood/interlinea',
    tipo: 'strumento', tag: ['trascrizione', 'traduzione', 'sottotitoli', 'whisper', 'lim', 'lezione'], nato: '2026-12-03'
  },
  {
    id: 'leggio', nome: 'Leggio', sotto: 'Si fa leggere i testi ad alta voce',
    testo: 'Accetta testo incollato, epub e pdf e li legge con la voce del telefono, tenendo il segno. Comodo per ascoltare un capitolo mentre si fa altro.',
    url: 'https://fithzhood.github.io/leggio/leggio.html',
    repo: 'https://github.com/fithzhood/leggio',
    tipo: 'strumento', tag: ['lettura', 'voce', 'epub', 'pdf', 'accessibilita'], nato: '2026-08-25'
  },
  {
    id: 'looptrail', nome: 'Looptrail', sotto: 'Un piccolo roguelike da tavolo',
    testo: 'Si pesca una carta, si sceglie da che parte muoversi sull\'anello, e si vede dove si finisce. Artefatti, mercanti, missioni e ladri, un tabellone dopo l\'altro.',
    url: 'https://fithzhood.github.io/looptrail-clear/looptrail-clear.html',
    repo: 'https://github.com/fithzhood/looptrail-clear',
    tipo: 'gioco', tag: ['roguelike', 'tabellone', 'carte'], nato: '2026-07-09'
  },
  {
    id: 'lost-temples', nome: 'Lost Temples', sotto: 'Incastri di pentomini in un tempio',
    testo: 'Pezzi di forme diverse da far entrare tutti nella stanza, senza sovrapporli. Piu\' si scende, meno spazio si ha.',
    url: 'https://fithzhood.github.io/lost-temples/lost-temples.html',
    repo: 'https://github.com/fithzhood/lost-temples',
    tipo: 'gioco', tag: ['puzzle', 'pentomini', 'incastri'], nato: '2026-07-28'
  },
  {
    id: 'mandala', nome: 'Mandala Effect', sotto: 'Mandala disegnati da pendoli',
    testo: 'Pendoli che oscillano e lasciano una traccia simmetrica: si cambiano simmetria, velocita\', spessore e palette, e si guarda il disegno nascere. C\'e\' una modalita\' che va da sola, buona come salvaschermo.',
    url: 'https://fithzhood.github.io/mandala/mandala-effect.html',
    repo: 'https://github.com/fithzhood/mandala',
    tipo: 'svago', tag: ['disegno', 'generativo', 'pendoli', 'salvaschermo'], nato: '2026-08-20'
  },
  {
    id: 'marea', nome: 'Marea', sotto: 'Disequazioni di secondo grado, viste come un mare',
    testo: 'Si scrive una disequazione e si vede la parabola piegarsi e il livello del mare salire: la soluzione e\' la parte di barra che resta emersa (o sommersa).',
    url: 'https://fithzhood.github.io/marea/marea.html',
    repo: 'https://github.com/fithzhood/marea',
    tipo: 'scuola', tag: ['matematica', 'disequazioni', 'parabola', 'esercizi'], nato: '2026-08-26'
  },
  {
    id: 'mergemarket', nome: 'Merge Market', sotto: 'Si uniscono merci e si serve il mercato',
    testo: 'Due merci uguali fanno quella dopo. Il banco chiede certe merci a certi prezzi, e la cassa serve ad allargare il banco: un turno alla volta.',
    url: 'https://fithzhood.github.io/mergemarket-clear/mergemarket-clear.html',
    repo: 'https://github.com/fithzhood/mergemarket-clear',
    tipo: 'gioco', tag: ['merge', 'gestionale', 'griglia'], nato: '2026-08-01'
  },
  {
    id: 'mossglen', nome: 'Mossglen', sotto: 'Un villaggio tranquillo, rifatto versione dopo versione',
    testo: 'Un gioco di vita di paese ricostruito a tappe: ogni versione viene giudicata da un arbitro che non sa chi l\'ha scritta. La pagina raccoglie tutte le versioni, dalla prima all\'ultima.',
    url: 'https://fithzhood.github.io/mossglen/index.html',
    repo: 'https://github.com/fithzhood/mossglen',
    tipo: 'gioco', tag: ['cozy', 'villaggio', 'esperimento', 'versioni'], nato: '2026-08-15'
  },
  {
    id: 'murdoku', nome: 'Murdoku', sotto: 'Il compagno di indagine del libro',
    testo: 'Genera casi da risolvere, disegna le mappe delle stanze e tiene il conto degli indizi: si gioca con carta e matita accanto, oppure da solo qui dentro.',
    url: 'https://fithzhood.github.io/murdoku/murdoku.html',
    repo: 'https://github.com/fithzhood/murdoku',
    tipo: 'gioco', tag: ['deduzione', 'giallo', 'mappe', 'generatore'], nato: '2026-07-28'
  },
  {
    id: 'number-master', nome: 'Number Master', sotto: 'Gacha di carte e conti da far quadrare',
    testo: 'Si estraggono carte a punti e poi si combinano con le quattro operazioni per arrivare esattamente al numero chiesto.',
    url: 'https://fithzhood.github.io/number-master-clear/number-master-clear.html',
    repo: 'https://github.com/fithzhood/number-master-clear',
    tipo: 'gioco', tag: ['gacha', 'numeri', 'calcolo', 'puzzle'], nato: '2026-07-17'
  },
  {
    id: 'opera', nome: 'Opera', sotto: 'Una figura da portare dentro il contorno',
    testo: 'Una griglia di pulsanti: ognuno sposta, gira o ribalta la figura. Cento livelli, e ognuno si chiude in poche mosse se si trova quella giusta.',
    url: 'https://fithzhood.github.io/opera/opera.html',
    repo: 'https://github.com/fithzhood/opera',
    tipo: 'gioco', tag: ['puzzle', 'logica', 'livelli', 'rotazioni'], nato: '2026-08-24'
  },
  {
    id: 'ottovolante', nome: 'Ottovolante', sotto: 'Lo studio di funzione, in carrello sulle montagne russe',
    testo: 'Il binario è il grafico della funzione, e un omino ci corre sopra raccontando quello che incontra. Nel dominio pianta i cartelli e gira intorno agli asintoti, che sono muri di mattoni. Nel segno scava un tunnel dove il grafico scende sotto l’asse e cancella il semipiano dove non può stare. Nella derivata tiene una lancia da torneo parallela alla tangente e chiude la corsa sul bersaglio. Nella concavità il binario prende fuoco: l’omino passa da una piattaforma all’altra con il rampino o sparato da un cannone, senza toccare le fiamme. Per i limiti arrivano due amici, uno da sinistra e uno da destra, che gridano la loro quota. Ogni giro aggiunge una riga alla tabella dei segni. Tredici funzioni, dalla retta alle fratte con due asintoti, per la LIM o per il PC.',
    url: 'https://fithzhood.github.io/ottovolante/ottovolante.html',
    repo: 'https://github.com/fithzhood/ottovolante',
    tipo: 'scuola', tag: ['matematica', 'studio di funzione', 'limiti', 'derivate', 'segno', 'LIM'], nato: '2026-10-29'
  },
  {
    id: 'pipetta', nome: 'Pipetta', sotto: 'Che colore è? Lo dice la fotocamera',
    testo: 'Si punta il mirino su un oggetto, dal vivo o su una foto della galleria, e si legge il colore in HEX, RGB e HSL, da copiare con un tocco. Il nome è quello standard dei colori del web, tradotto in italiano, scelto con una formula che segue l’occhio e non i numeri. Si può bloccare l’inquadratura, ingrandire con la lente e salvare i colori trovati.',
    url: 'https://fithzhood.github.io/pipetta/pipetta.html',
    repo: 'https://github.com/fithzhood/pipetta',
    tipo: 'strumento', tag: ['colori', 'fotocamera', 'rgb', 'hex', 'contagocce', 'grafica'], nato: '2026-10-14'
  },
  {
    id: 'pokerogue', nome: 'PokeRogue Mobile', sotto: 'Il roguelite dei mostri tascabili, rifatto per il telefono',
    testo: 'Squadra da comporre, duecento ondate, biomi, uova e gacha: una riscrittura da zero pensata per lo schermo verticale e per il tocco.',
    url: 'https://fithzhood.github.io/pokerogue-clear/pokerogue-clear.html',
    repo: 'https://github.com/fithzhood/pokerogue-clear',
    tipo: 'gioco', tag: ['roguelite', 'mostri', 'squadra', 'lungo'], nato: '2026-07-31'
  },
  {
    id: 'pokerz', nome: 'Pokerz', sotto: 'Poker a cinque carte, due giri di scarto',
    testo: 'Quattro avversari, monete contate, e due occasioni per cambiare le carte in mano. Vince chi resta con qualcosa quando gli altri sono a zero.',
    url: 'https://fithzhood.github.io/pokerz-clear/pokerz-clear.html',
    repo: 'https://github.com/fithzhood/pokerz-clear',
    tipo: 'gioco', tag: ['carte', 'poker', 'contro il computer'], nato: '2026-08-27'
  },
  {
    id: 'quanto', nome: 'Quanto', sotto: 'La fisica del liceo, goccia a goccia',
    testo: 'Trentadue argomenti, dalle misure alla fisica dei quanti: spiegazioni con grafici e vettori interattivi, 175 video raccontati da Stilla, esempi svolti, flashcard, esercizi con le unità di misura, quiz. Venti laboratori da toccare: il cannone, le montagne russe, i circuiti, il banco ottico, il satellite.',
    url: 'https://fithzhood.github.io/quanto/quanto.html',
    repo: 'https://github.com/fithzhood/quanto',
    tipo: 'scuola', tag: ['fisica', 'liceo', 'video', 'laboratori', 'flashcard', 'quiz', 'esercizi', 'ripasso'], nato: '2026-10-18'
  },
  {
    id: 'quantum-mandate', nome: 'Quantum Mandate', sotto: 'Un\'intelligenza artificiale governa il mondo per 25 anni',
    testo: 'Venti regioni su una mappa a caselle ed eventi che arrivano in tempo reale. Si può consigliare, ordinare o agire da soli; chi rifiuta un ordine va punito o lasciato correre, e se l\'odio sale troppo l\'umanità stacca la spina. In italiano e in inglese.',
    url: 'https://fithzhood.github.io/quantum-mandate/quantum-mandate.html',
    repo: 'https://github.com/fithzhood/quantum-mandate',
    tipo: 'gioco', tag: ['strategia', 'tempo reale', 'mappa', 'intelligenza artificiale', 'inglese'], nato: '2026-12-12'
  },
  {
    id: 'randomcommander', nome: 'Random Commander', sotto: 'Quale mazzo tocca stasera',
    testo: 'I mazzi girano in tondo fra «da giocare», «in corso» e «giocati», e si spostano toccandoli; il sorteggio ne pesca uno. Ogni mazzo porta le sue bande di colore, nell\'ordine in cui sono state scelte.',
    url: 'https://fithzhood.github.io/randomcommander/randomcommander.html',
    repo: 'https://github.com/fithzhood/randomcommander',
    tipo: 'svago', tag: ['magic', 'commander', 'mazzi', 'sorteggio', 'carte'], nato: '2026-09-12'
  },
  {
    id: 'sacchetto', nome: 'Sacchetto', sotto: '2048 a piani, con le tessere pescate da un sacchetto',
    testo: 'Le tessere nuove escono dal tuo sacchetto, che fra un piano e l\'altro cresce con tessere, sigilli, mosse speciali e amuleti. Trenta piani a punti in 50 mosse, e ogni tre un boss che cambia le regole.',
    url: 'https://fithzhood.github.io/sacchetto/sacchetto.html',
    repo: 'https://github.com/fithzhood/sacchetto',
    tipo: 'gioco', tag: ['2048', 'roguelite', 'sacchetto', 'boss'], nato: '2026-12-08'
  },
  {
    id: 'scacchiera', nome: 'Scacchiera ∞', sotto: 'Limiti e valori di una funzione, segnati su una scacchiera',
    testo: 'Una scacchiera 9×9 con le coordinate da −∞ a +∞. Per ogni condizione, come f(2) = −1 o un limite che vale +∞, si piazza il segno giusto: pallino pieno, pallino vuoto o tratteggio. A esercizio risolto compaiono gli asintoti e si disegna il grafico di una funzione che rispetta tutte le condizioni. Otto livelli, ognuno con la sua spiegazione all’inizio; negli ultimi la scacchiera sparisce e restano gli assi.',
    url: 'https://fithzhood.github.io/scacchiera-limiti/scacchiera-limiti.html',
    repo: 'https://github.com/fithzhood/scacchiera-limiti',
    tipo: 'scuola', tag: ['matematica', 'limiti', 'asintoti', 'funzioni', 'grafici'], nato: '2026-11-05'
  },
  {
    id: 'scalaquaranta', nome: 'Scala Quaranta', sotto: 'Il solitario che si gioca con un pollice',
    testo: 'La versione a un giocatore del gioco di carte: scale e tris da calare, con la mano che sta tutta sullo schermo del telefono senza rimpicciolirsi.',
    url: 'https://fithzhood.github.io/scalaquaranta/scalaquaranta.html',
    repo: 'https://github.com/fithzhood/scalaquaranta',
    tipo: 'gioco', tag: ['carte', 'solitario', 'scale', 'telefono'], nato: '2026-08-06'
  },
  {
    id: 'spola', nome: 'Spola', sotto: 'Passa link e immagini fra telefono e PC',
    testo: "Quello che si incolla su un dispositivo compare sull'altro, gia' pronto da copiare con un tasto solo. Testo, link e immagini viaggiano cifrati, e si cancellano da soli dopo qualche ora: e' roba di passaggio, non un archivio. Sul telefono si trova anche nel menu Condividi di Android.",
    url: 'https://fithzhood.github.io/spola/spola.html',
    repo: 'https://github.com/fithzhood/spola',
    tipo: 'strumento', tag: ['appunti', 'condivisione', 'telefono', 'cifrato', 'link', 'immagini'], nato: '2026-09-03'
  },
  {
    id: 'slot', nome: 'Slot Regno', sotto: 'Una slot machine diventata roguelite',
    testo: 'Ventiquattro round, otto boss: ogni round chiede una cassa minima, e fra un round e l\'altro si comprano cimeli che cambiano le regole dei rulli.',
    url: 'https://fithzhood.github.io/slot-clear/slot-clear.html',
    repo: 'https://github.com/fithzhood/slot-clear',
    tipo: 'gioco', tag: ['roguelite', 'slot', 'negozio', 'boss'], nato: '2026-08-12'
  },
  {
    id: 'spellkeep', nome: 'SpellKeep', sotto: 'Duello di carte e torri contro il computer',
    testo: 'Il rifacimento per telefono di MArcomage: si alza la propria torre e si abbatte quella dell’avversario con 754 carte, ognuna con la sua illustrazione. Mattoni, gemme e reclute si producono a ogni turno e le keyword legano le carte fra loro. Mazzi da comporre, un negozio dopo ogni partita e sette sfide.',
    url: 'https://fithzhood.github.io/spellkeep/spellkeep.html',
    repo: 'https://github.com/fithzhood/spellkeep',
    tipo: 'gioco', tag: ['carte', 'torri', 'arcomage', 'contro il computer', 'strategia'], nato: '2026-10-02'
  },
  {
    id: 'spellkeep-carte', nome: 'SpellKeep Cards', sotto: 'Le 754 carte di SpellKeep, da sfogliare',
    testo: 'Le carte del gioco disegnate con lo stesso codice della partita: illustrazione, costo, rarità, keyword e testo. Si filtrano per rarità, keyword, tipo e valore del costo, livello, nome e testo; un cursore cambia la grandezza della griglia, e un tocco apre la carta in grande con la figura a piena risoluzione.',
    url: 'https://fithzhood.github.io/spellkeep/spellkeep-carte.html',
    repo: 'https://github.com/fithzhood/spellkeep',
    tipo: 'strumento', tag: ['carte', 'catalogo', 'spellkeep', 'arcomage'], nato: '2026-10-02'
  },
  {
    id: 'speziale', nome: 'Speziale', sotto: 'Deduzione con icone che non hanno un nome',
    testo: 'Le regole della bottega cambiano a ogni partita e non sono scritte da nessuna parte: si capiscono provando. Il congedo, alla fine, e\' quello che rende la partita giusta.',
    url: 'https://fithzhood.github.io/speziale/speziale.html',
    repo: 'https://github.com/fithzhood/speziale',
    tipo: 'gioco', tag: ['deduzione', 'regole nascoste', 'icone'], nato: '2026-08-04'
  },
  {
    id: 'squarex', nome: 'SquareX', sotto: 'Griglia 4x4, buff da comprare e un Glitch',
    testo: 'Si tirano i simboli sulla griglia e si contano le linee. Fra un round e l\'altro c\'e\' un negozio di buff, e il Glitch che ogni tanto nasconde una casella.',
    url: 'https://fithzhood.github.io/squarex-clear/squarex-clear.html',
    repo: 'https://github.com/fithzhood/squarex-clear',
    tipo: 'gioco', tag: ['griglia', 'punteggio', 'buff', 'roguelite'], nato: '2026-08-04'
  },
  {
    id: 'storia-romana', nome: 'Atlante di Storia Romana', sotto: 'Le carte, la cronologia, i collegamenti',
    testo: 'Materiale di ripasso sull\'antica Roma: carte con i confini che cambiano, cronologia, flashcard e quiz.',
    url: 'https://fithzhood.github.io/storia-romana/atlante-storia-romana.html',
    repo: 'https://github.com/fithzhood/storia-romana',
    tipo: 'scuola', tag: ['storia', 'roma', 'mappe', 'ripasso', 'quiz'], nato: '2026-08-04'
  },
  {
    id: 'tarocchi', nome: 'Tarocchi', sotto: 'Gli arcani maggiori, una carta al giorno',
    testo: 'Il mazzo degli arcani maggiori con il significato al dritto e al rovescio, e stese pronte per una domanda sola.',
    url: 'https://fithzhood.github.io/tarocchi/tarocchi.html',
    repo: 'https://github.com/fithzhood/tarocchi',
    tipo: 'svago', tag: ['tarocchi', 'carte', 'arcani'], nato: '2026-07-07'
  },
  {
    id: 'tritris', nome: 'TriTris', sotto: 'Tris a perdere, su tre plance insieme',
    testo: 'Si gioca in una casella libera di una qualsiasi delle tre griglie, e chi allinea tre segni PERDE. La CPU ha tre livelli, e si puo\' anche giocare in due.',
    url: 'https://fithzhood.github.io/tritris-clear/tritris-clear.html',
    repo: 'https://github.com/fithzhood/tritris-clear',
    tipo: 'gioco', tag: ['tris', 'a perdere', 'contro il computer', 'in due'], nato: '2026-08-04'
  },
  {
    id: 'twisty-codex', nome: 'Twisty Codex', sotto: 'Gli algoritmi di 45 rompicapi a rotazione',
    testo: 'Cubi e affini, dal 2x2 in su: per ognuno i metodi e gli algoritmi, con i diagrammi generati da un motore di cubo vero invece che disegnati a mano.',
    url: 'https://fithzhood.github.io/twisty-codex/twisty-codex.html',
    repo: 'https://github.com/fithzhood/twisty-codex',
    tipo: 'strumento', tag: ['cubo di rubik', 'algoritmi', 'guida', 'speedcubing'], nato: '2026-07-31'
  },
  {
    id: 'urdl', nome: 'URDL', sotto: 'Forza quattro su una plancia che gira',
    testo: 'La plancia ha quattro lati con un nome cardinale e si gioca solo da quello in alto; dopo ogni mossa ruota. I quattro pulsanti leggono sempre S W N E, ed e\' quella la trovata.',
    url: 'https://fithzhood.github.io/urdl-clear/urdl-clear.html',
    repo: 'https://github.com/fithzhood/urdl-clear',
    tipo: 'gioco', tag: ['forza quattro', 'rotazione', 'contro il computer', 'in due'], nato: '2026-08-26'
  },
  {
    id: 'weekscramble', nome: 'WeekScramble', sotto: 'Un\'attivita\' per ogni giorno, tirata a sorte',
    testo: 'Ogni attivita\' ha un peso: piu\' e\' alto, piu\' spesso esce. Lo scramble riempie i sette giorni pescando da un mazzo in cui ognuna compare tante volte quanto pesa, e le preferite pesano di piu\'.',
    url: 'https://fithzhood.github.io/weekscramble/weekscramble.html',
    repo: 'https://github.com/fithzhood/weekscramble',
    tipo: 'svago', tag: ['settimana', 'sorteggio', 'abitudini', 'pesi'], nato: '2026-09-12'
  }
];
