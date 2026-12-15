/* =====================================================================
   FORMAZIONE MINI-COURSES · CODING & TECHNOLOGY — CONTENUTO (Italiano)
   Motore: ../../assets/engine.js · materiale reale delle lezioni: ../../assets/lessons-vibe.js
   - Traduci SOLO il testo tra virgolette. Mantieni chiavi, id, {segnaposto}, link,
     nomi di file, tag HTML e i numeri dopo  a:  (0 = prima opzione).
   - Verifiche del modulo: il tutor risponde prima a tutte le domande, poi controlla. Si vede
     solo il punteggio: nessuna risposta è segnata come giusta o sbagliata. Per superare: passPct (80%).
   - Ogni passo ha tre parti: exp (Spiegazione) · ex (Esempio) · you (Tocca a te).
     Ogni passo si apre solo quando si risolve “Tocca a te” del passo precedente.
   - ?region=uk|usa|apac|it|pl cambia l’ID del corso e il link del simulatore del BO.
   - ?review=1 : modalità revisione per il team (tutto aperto, verifiche completate, nulla viene salvato).
   ===================================================================== */
window.EM2 = {
  id: "mini-courses-coding",          // LMS training id
  lang: "it",
  title: "Mini-corsi Coding & Technology",
  chip: "Formazione per tutor · Mini-corsi",
  footer: "kodland · Formazione Mini-corsi · Coding & Technology",
  passPct: 80,

  regions: {
    uk:   { badge: "UK", name: "Regno Unito" },
    usa:  { badge: "US", name: "Stati Uniti" },
    apac: { badge: "APAC", name: "Asia-Pacifico" },
    it:   { badge: "IT", name: "Italia" },
    pl:   { badge: "PL", name: "Polonia" }
  },

  ui: {
    stepOf: "Passo {n} di {total}",
    nextUp: "Prossimo passo",
    finish: "Concludi la formazione",
    back: "← Indietro",
    next: "Continua →",
    start: "Iniziamo →",
    welcome: "Benvenuti",
    done: "Fatto",
    keyTakeaway: "Idea chiave:",
    howTitle: "Ogni passo funziona allo stesso modo",
    outcomesTitle: "Vogliamo che le tue lezioni siano eccellenti e che tutto ti vada bene. Alla fine di questa formazione:",
    secs: {
      exp: ["💡", "Spiegazione", "Cosa ti serve sapere"],
      ex:  ["👀", "Esempio", "Guardalo dal vivo"],
      you: ["✍️", "Tocca a te", "Provalo tu"]
    },
    regionLine: "{badge} · {name}",
    changeVersion: "Cambia versione",
    menu: "Menu",
    menuHide: "Nascondi il menu: il contenuto usa tutto lo schermo",
    menuShow: "Mostra il menu",
    reviewMode: "Modalità revisione",
    reviewTip: "Ogni passo è aperto e ogni verifica è già completata con le risposte giuste, così puoi rivedere il contenuto liberamente. Non si salva né si invia nulla all’LMS.",
    viewTutor: "👩‍🏫 Cosa vedi tu",
    viewStudent: "🧒 Cosa vede lo studente",
    tnLabel: "Teacher notes",
    cardN: "Scheda {n}",
    lessonN: "Lezione {n}",
    bonus: "Lezione bonus",
    timelineHint: "Tocca una lezione per vedere cosa succede, il suo obiettivo e cosa porta a casa ogni studente.",
    happens: "Cosa succede",
    goal: "Obiettivo della lezione",
    result: "Ogni studente porta a casa",
    openProject: "Apri e gioca",
    fileBox: "Trascina qui un file o clicca per caricarlo",
    choose: "Scegli…",
    openBo: "Apri {name} nel BO · corso {id}",
    idSoon: "ID in arrivo",
    boRegion: "ID del corso per la tua versione ({badge} · {region}): {id}. Confrontalo con l’ID del corso del tuo gruppo.",
    idsTitle: "Il video mostra un corso di esempio.",
    idsText: "Nelle tue lezioni reali, usa l’ID del corso della tua versione ({region}):",
    idsNote: "🔎 Confrontalo sempre con l’ID del corso del tuo gruppo prima di studiare una lezione.",
    videoSoon: "Video in arrivo: il link verrà aggiunto qui.",
    quizRight: "✅ Corretto! ",
    quizWrong: "❌ Non ancora. Rivedi il contenuto qui sopra e riprova.",
    wrongMark: "",
    checkAnswers: "Controlla le mie risposte",
    answered: "{n}/{total} risposte",
    retry: "↺ Riprova",
    checkPass: "✅ {right}/{total} corrette. Ottimo lavoro!",
    checkFail: "❌ {right}/{total} corrette. Ti serve il {pct}%. Rivedi il contenuto qui sopra e riprova.",
    checkLocked: "🔒 Prima completa il passo qui sopra.",
    checksHint: "Spunta ogni riga per concludere la formazione.",
    surveyTag: "La tua opinione · nessuna risposta sbagliata",
    lockRule: "Ogni passo si apre quando risolvi “Tocca a te” del passo precedente.",
    lockedNext: "Risolvi “Tocca a te” per aprire il passo successivo.",
    lockedStep: "🔒 Questo passo si apre quando risolvi “Tocca a te” del passo precedente.",
    startLocked: "",
    finalTitle: "Hai completato la formazione! 🎉",
    finalText: "Ora torna sulla <b>piattaforma LMS</b> e continua con il passo successivo.",
    close: "Chiudi",
    videoOpen: "Apri in una nuova scheda ↗",
    zoom: "Ingrandisci",
    devLink: "🛠 Sviluppatore",
    devAll: "Segna tutto come fatto"
  },

  intro: {
    kicker: "Percorso Coding & Technology",
    title: "Preparati a insegnare Vibe Coding",
    lead: "Se sei qui, sai già come funziona il nuovo formato dei corsi: lo hai già insegnato, oppure hai appena concluso la formazione base EM. In questa breve formazione ti prepariamo a conoscere tutto di <b>Vibe Coding</b>, così la tua prima lezione sarà bellissima.",
    meta: ["⏱ Circa 50 min, con la Lezione 1 da studiare in autonomia", "6 passi", "5 verifiche dei moduli", "Dopo la formazione base EM"],
    outcomes: [
      "Saprai di cosa parla il mini-corso Vibe Coding e quali obiettivi ha",
      "Sarai in grado di tenere la tua prima lezione",
      "Saprai esattamente su cosa concentrarti per ottenere un ottimo punteggio di qualità"
    ]
  },

  /* ================= IL CORSO ================= */
  courses: {
    vibe: {
      icon: "🤖", name: "Vibe Coding",
      bo: { uk: "2328", usa: "2329", apac: "2323", it: "2330", pl: "2331" },
      lessons: [
        { title: "Il tuo primo runner con l’AI", meta: "60 min · 11 schede + compiti",
          happens: "Qui insegni ai tuoi studenti a creare il loro primo progetto in Kodland Sparks, confrontare un prompt sbagliato con uno buono, conoscere le parti di un prompt e pianificare il loro videogioco.",
          goal: "Trasformare un prompt chiaro in un gioco funzionante e correggere il primo bug con l’AI.",
          result: "Il loro gioco runner (salto, ostacoli, punteggio, Game Over e Restart), pubblicato in Sparks come <b>V1</b>, cioè la <b>versione 1</b> del gioco, con il link nella scheda." },
        { title: "Prompt e nuove funzionalità", meta: "60 min · compiti",
          happens: "Mostri ai tuoi studenti come lavorare a piccoli passi e cosa rende davvero buono un prompt. Chiedono all’AI un piano e aggiungono una nuova meccanica, una velocità che cresce e una schermata iniziale.",
          goal: "Aggiungere funzionalità un prompt alla volta e testare ogni modifica.",
          result: "<b>V2</b> (versione 2) del runner, con una nuova meccanica, una velocità crescente e una schermata iniziale. La V1 resta nel loro portfolio." },
        { title: "Stile, struttura e il tuo eroe", meta: "60 min · compiti",
          happens: "I tuoi studenti scoprono cosa fanno HTML, CSS e JavaScript: dividono il codice in tre schede, cambiano un colore a mano in CSS, ridisegnano lo stile del gioco e inseriscono un eroe disegnato da loro.",
          goal: "Capire cosa fanno HTML, CSS e JavaScript.",
          result: "<b>V3</b> (versione 3): il runner in tre schede, con il loro eroe che corre nel gioco." },
        { title: "Il mondo del tuo gioco", meta: "60 min · compiti",
          happens: "I tuoi studenti creano il mondo del loro gioco: disegnano uno sfondo e degli ostacoli, li collegano al progetto e testano le meccaniche dopo ogni modifica.",
          goal: "Aggiungere un mondo di gioco senza rompere le meccaniche.",
          result: "<b>V4</b> (versione 4), con il loro sfondo e ostacoli a immagine, pubblicata in Sparks." },
        { title: "La pagina del tuo gioco", meta: "60 min · compiti",
          happens: "È il momento di rifinire e presentare! I tuoi studenti testano il gioco come veri giocatori, correggono i bug, provano Easy e Hard, scrivono una descrizione con le regole, creano una copertina e giocano ai giochi dei compagni.",
          goal: "Rifinire e presentare un gioco finito.",
          result: "Il gioco finito con la sua pagina in Sparks: una copertina e una descrizione con le regole." }
      ],
      bonus: { title: "Assembla il tuo gioco", meta: "Studio in autonomia · a casa",
        happens: "Questa è una <b>lezione bonus</b> per i tuoi studenti, in cui riuniscono tutto ciò che hanno imparato nei mini-corsi. È una <b>lezione di studio in autonomia</b>, quindi <b>non la tieni tu</b>: gli studenti la seguono a casa. Chi ha seguito anche Pixel Art e Sound Design apre il proprio runner e aggiunge grafiche, musica ed effetti sonori propri.",
        goal: "Riunire tre corsi in un unico gioco.",
        result: "Il runner con grafiche, musica e suoni propri, tutte le meccaniche funzionanti, pubblicato con una descrizione di ciò che ha aggiunto ogni corso." }
    }
  },

  steps: [
    /* ================= 1 ================= */
    { id: "vibe-meet", g: "🤖 Vibe Coding", t: "Conosci il corso", k: "5 min",
      bridge: "Conosciamo <b>Vibe Coding</b>: di cosa parla e cosa ha in mano ogni studente alla fine.",
      exp: [
        { t: "html", html: "<div class=\"goal\">🏁 Alla fine: il loro gioco runner, costruito con l’AI e pubblicato con una pagina tutta sua in Kodland Sparks.</div>" },
        { t: "facts", items: ["Età 8–17", "5 lezioni × 60 min + una lezione bonus", "Nessuna esperienza di coding richiesta", "Lezioni di gruppo, guidate da te", "Kodland Sparks Studio", "Assistente AI Aiko · mentore AI", "HTML · CSS · JavaScript"] },
        { t: "html", html: "<p>Il mini-corso Vibe Coding è pensato per studenti dagli <b>8 ai 17 anni</b> che vogliono sperimentare con il codice e l’AI e costruire il loro <b>primo gioco runner</b>. Lungo il percorso scoprono com’è davvero programmare con l’AI: come scrivere <b>prompt chiari</b>, come aggiungere nuove funzionalità a un videogioco e come testarlo e correggere i bug parlando con l’AI. Nessuna sintassi da memorizzare!</p><p>Alla fine, ogni studente ha un gioco con <b>il suo stile, il suo eroe e il suo mondo</b>, diviso in <b>HTML, CSS e JavaScript</b>, e la sua <b>pagina del progetto in Kodland Sparks</b>.</p>" }
      ],
      ex: [
        { t: "html", html: "<p>Questi sono esempi di progetti che gli studenti creano alla fine del corso. Aprili, giocaci e familiarizza con l’aspetto di un ottimo risultato.</p>" },
        { t: "projects", items: [
          { title: "Crystal Dash — 16-bit Runner", img: "../media/vibe-crystal-dash.jpg", href: "https://portfolio.kodland.org/DeBohpodast/cmrn729cf004mqv3fp20b1em3" },
          { title: "Game 3 Web", img: "../media/vibe-game3web.jpg", href: "https://portfolio.kodland.org/DeBohpodast/cmrn7ywpd007yqv3fvuanrprs" }
        ]}
      ],
      sub: { ex: "Cosa costruiranno i tuoi studenti" },
      you: [
        { t: "check", id: "vibe-course", title: "Verifica del modulo: conosci Vibe Coding",
          intro: "Quattro domande veloci sul corso. Rispondi a tutte e poi controlla. Ti serve il {pct}%.",
          questions: [
            { q: "A chi è rivolto Vibe Coding?",
              o: ["A studenti dagli 8 ai 17 anni, senza bisogno di esperienza di coding",
                  "A studenti dai 14 ai 17 anni che conoscono già JavaScript",
                  "A studenti dai 6 agli 8 anni che stanno imparando a leggere",
                  "Solo a studenti che hanno concluso un altro corso di coding"],
              a: 0 },
            { q: "Cosa costruisce ogni studente durante il corso?",
              o: ["Una serie di grafiche pixel per un gioco, in una sola pagina",
                  "Un sito web sul suo hobby preferito",
                  "Il suo gioco runner, costruito con l’AI",
                  "Un video che spiega come funziona un gioco runner"],
              a: 2 },
            { q: "Come ottengono gli studenti il codice del loro gioco?",
              o: ["Lo copiano riga per riga dallo schermo del tutor",
                  "Scrivono prompt chiari, l’AI li trasforma in codice e loro lo testano",
                  "Prima memorizzano la sintassi, poi digitano tutto il gioco",
                  "Scaricano un gioco già pronto e ne cambiano solo il nome"],
              a: 1 },
            { q: "Che aspetto ha il gioco finito?",
              o: ["Lo stesso gioco per ogni studente, con lo stesso eroe",
                  "Solo il codice, condiviso in chat con il tutor",
                  "Un elenco stampato dei prompt scritti dallo studente",
                  "Il suo stile, eroe e mondo, in HTML, CSS e JavaScript, con una pagina in Sparks"],
              a: 3 }
          ]}
      ],
      key: "Un unico gioco che cresce a ogni lezione, dal primo prompt a una pagina del gioco finito in Sparks." },

    /* ================= 2 ================= */
    { id: "vibe-lessons", g: "🤖 Vibe Coding", t: "Il corso, lezione per lezione", k: "8 min",
      bridge: "Ora ripercorri le lezioni, così sai sempre dove sono i tuoi studenti e dove stanno andando.",
      exp: [
        { t: "timeline", c: "vibe" }
      ],
      you: [
        { t: "check", id: "vibe-lessons", title: "Verifica del modulo: le lezioni",
          intro: "Quattro domande sul percorso del corso. Rispondi a tutte e poi controlla. Ti serve il {pct}%.",
          questions: [
            { q: "Alla fine della Lezione 1, i tuoi studenti pubblicano il gioco come <b>V1</b>. Cosa significa V1?",
              o: ["Versione 1: la prima versione funzionante del loro gioco",
                  "Visibilità 1: solo il tutor può vedere il gioco",
                  "Video 1: una registrazione dello studente che gioca",
                  "Livello 1: il livello più facile di un gioco già pronto"],
              a: 0 },
            { q: "Cosa aggiungono i tuoi studenti al loro runner nella <b>Lezione 2</b>?",
              o: ["Uno sfondo disegnato da loro e ostacoli a immagine",
                  "Una nuova meccanica, una velocità crescente e una schermata iniziale",
                  "Una copertina, una descrizione e le regole del gioco",
                  "Grafiche, musica ed effetti sonori propri"],
              a: 1 },
            { q: "In quale lezione i tuoi studenti dividono il codice in HTML, CSS e JavaScript e aggiungono un eroe disegnato da loro?",
              o: ["Lezione 1", "Lezione 2", "Lezione 3", "Lezione 5"],
              a: 2 },
            { q: "Cosa succede nella <b>Lezione 5</b>?",
              o: ["Gli studenti iniziano da zero un gioco nuovo di zecca",
                  "Gli studenti imparano le cinque parti di un prompt",
                  "Gli studenti giocano solo ai giochi degli altri",
                  "Gli studenti rifiniscono il gioco, creano copertina e descrizione con le regole e giocano ai giochi dei compagni"],
              a: 3 }
          ]}
      ],
      key: "Ogni lezione aggiunge un pezzo allo stesso gioco: sai sempre cosa viene dopo." },

    /* ================= 3 ================= */
    { id: "vibe-tools", g: "🤖 Vibe Coding", t: "Strumenti e piattaforma", k: "6 min",
      bridge: "Un breve e amichevole promemoria di due cose che già conosci dalla formazione base EM.",
      exp: [
        { t: "callout", kind: "tip", e: "🎓", html: "Qui ti ricordiamo come funziona <b>Kodland Sparks</b> e come trovare i <b>manuali delle lezioni</b> dei corsi nel nuovo formato. Ricorda: le lezioni non sono più sulla Wiki. La tua guida è nelle <b>Teacher notes</b> di ogni scheda nel BO.<br><br>Qui sotto trovi due brevi video. Ti senti a tuo agio e ricordi come trovare i contenuti? Vai direttamente alla verifica del modulo." },
        { t: "html", html: "<p><b>Gli strumenti di Kodland Sparks che userai in Vibe Coding</b></p><p>I tuoi studenti possono usare due tipi di AI:</p>" },
        { t: "qa", cols: 2, items: [
          ["🧑‍🏫 Mentore AI", "Si trova nel pannello dello Studio. <b>Vede il codice dello studente</b> e spiega errori e bug, ma <b>non scrive codice</b>."],
          ["🤖 Assistente AI Aiko", "Si apre sempre in <b>una scheda separata</b>. Aiko <b>scrive codice</b>, ma non vede direttamente il progetto dello studente, come invece fa il mentore AI."]
        ]},
        { t: "callout", kind: "warn", e: "🚫", html: "Altri strumenti AI (<b>ChatGPT, Gemini</b> e simili) non si possono usare in questo corso." }
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/1J5o9lLyBX-5wH3kHU5VeR70XREA_YDKr/preview", title: "Dov’è il materiale della lezione e come leggerlo" },
        { t: "ids", cs: ["vibe"] },
        { t: "video", src: "https://drive.google.com/file/d/1u5o_igOwtIGBLedXGWH4eNktCBqx7Onf/preview", title: "Come funziona Kodland Sparks" }
      ],
      sub: { ex: "Due brevi promemoria" },
      you: [
        { t: "check", id: "vibe-prep", sort: true, title: "Lo fai o no?",
          intro: "Quali di queste cose fai per preparare una lezione di Vibe Coding e usare Kodland Sparks, e quali non fai mai? Ordina ogni elemento e poi controlla: vedi solo il tuo punteggio. Ti serve il {pct}%.",
          o: ["✅ Lo faccio", "❌ Non lo faccio"],
          fail: "❌ {right}/{total} corrette. Rivedi i promemoria qui sopra e riprova.",
          questions: [
            { q: "Controllare l’ID del corso del mio gruppo prima di studiare la lezione", a: 0 },
            { q: "Cercare il manuale della lezione sulla Wiki", a: 1 },
            { q: "Leggere le Teacher notes di ogni scheda nel BO, partendo dalla scheda 1", a: 0 },
            { q: "Preparare delle slide per presentare la lezione", a: 1 },
            { q: "Accedere a Sparks con lo studente di prova e creare un progetto web vuoto nello Studio", a: 0 },
            { q: "Dare le mie credenziali da tutor a uno studente che non riesce ad accedere", a: 1 },
            { q: "Aprire Aiko e inviare una breve richiesta prima della lezione", a: 0 },
            { q: "Far usare ChatGPT a uno studente quando Aiko non risponde", a: 1 },
            { q: "Condividere lo schermo dalla lezione nel BO, per guidare il gruppo dalle schede", a: 0 },
            { q: "Chiedere al mentore AI di scrivere il codice del gioco", a: 1 }
          ]}
      ],
      key: "La lezione è nelle Teacher notes nel BO, il gioco si costruisce in Sparks: Aiko scrive, il mentore AI spiega." },

    /* ================= 4 ================= */
    { id: "vibe-teach", g: "🤖 Vibe Coding", t: "Insegnarlo bene", k: "10 min",
      bridge: "Ecco come guidi una lezione di Vibe Coding e le abitudini che rendono eccellenti le tue lezioni.",
      exp: [
        { t: "html", html: "<p><b>Guidi tu l’intero gruppo.</b> Tutti iniziano ogni scheda insieme: prima <b>spieghi e mostri sul tuo schermo</b>, poi i tuoi studenti lo fanno sui loro computer. Durante la pratica controlli gli schermi e aiuti.</p><p><b>La tua lezione in quattro fasi</b> (Lezione 1):</p>" },
        { t: "cycle", items: [
          ["1 · Inizio · 00–05", "Scheda 1. Nomi e stato d’animo, l’obiettivo del giorno, tutti accedono a Sparks."],
          ["2 · Spiega e mostra · 05–20", "Schede 2–5. Mostri ogni passo sul tuo schermo, poi lo fa il gruppo."],
          ["3 · Pratica · 20–50", "Schede 6–10. I tuoi studenti costruiscono il loro gioco; tu controlli gli schermi e aiuti."],
          ["4 · Dimostrazione e feedback · 50–60", "Scheda 11. Gli studenti mostrano i loro giochi, ritirano le monete e tu presenti i compiti."]
        ]},
        { t: "qa", cols: 2, items: [
          ["✋ Due regole dal minuto 1", "Concordale nella scheda 1: bloccati → alza la mano o scrivi in chat. Quando chiedi “<b>+ in chat</b>”, gli studenti scrivono + quando il loro passo funziona. Usalo a ogni punto di verifica."],
          ["🎉 Festeggia il primo “wow”", "Verso il minuto 30 il gioco di ogni studente gira per la prima volta. Dillo ad alta voce: “Il robot di Alex sta correndo!”"],
          ["⏳ Poco tempo?", "Al minuto 46, di’ a tutto il gruppo di passare alla scheda 10 e pubblicare il gioco così com’è. La scheda 9 va per prima."],
          ["🚫 Non tagliare mai", "La correzione del bug nella scheda 8, la pubblicazione e i compiti."],
          ["💬 Feedback nella dimostrazione", "<b>Nome + cosa è andato bene + un consiglio</b>: “Alex, il tuo robot salta in modo molto chiaro. Consiglio: fai arrivare i laser più in fretta.” Non confrontare mai gli studenti."],
          ["🧯 Se Aiko non risponde", "O il limite giornaliero di AI è finito? Il codice del runner già pronto è nel menu a comparsa della scheda 7: lo studente lo incolla e continua con il gruppo."]
        ]},
        { t: "html", html: "<p><b>Abitudini che dovresti avere, come futuro tutor di Vibe Coding</b></p><ul><li>Quando uno studente dice “l’AI mi ha rotto il gioco”, non correggere il codice al posto suo: chiedi <b>che prompt ha scritto</b> e aiutalo a renderlo più chiaro o a dividere il compito in passi più piccoli.</li><li>Ricorda ai tuoi studenti di <b>testare ogni modifica</b> prima di chiedere la successiva: è l’abitudine centrale del corso.</li><li><b>Mostra prima, poi lascia che lo facciano.</b> Apri la lezione nel BO e condividi lo schermo da lì: guidi il gruppo dalle schede.</li><li>Ricorda: <b>Aiko scrive, il mentore AI spiega.</b></li></ul>" },
        { t: "keys", items: [
          ["🧱", "Non saltare parti della lezione", "Inizio, ogni scheda, la dimostrazione e i compiti: la struttura porta i tuoi studenti al risultato."],
          ["💬", "Dai un feedback specifico", "Nome + cosa è andato bene + un consiglio. Non confrontare mai gli studenti."],
          ["📤", "Gli studenti consegnano dalla loro piattaforma", "Incollano il link nella scheda e cliccano loro stessi su Submit."],
          ["🚀", "Falli entusiasmare per la prossima volta", "Chiudi con una frase su cosa costruiranno nella lezione successiva."]
        ]}
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/1QrPlEUcj9wA8em6ieCYkoTu_R1Oo8VSo/preview", title: "Una lezione di Vibe Coding in azione" }
      ],
      sub: { ex: "Una lezione reale del corso" },
      you: [
        { t: "check", id: "vibe-teach", title: "Verifica del modulo: guidare la tua lezione",
          intro: "Quattro situazioni dalle tue lezioni. Rispondi a tutte e poi controlla. Ti serve il {pct}%.",
          questions: [
            { q: "Inizi una nuova scheda con il tuo gruppo. Come la guidi?",
              o: ["Lascio che ogni studente legga la scheda da solo e aspetto le domande",
                  "Prima la spiego e la mostro sul mio schermo, poi gli studenti la fanno mentre controllo gli schermi",
                  "Faccio tutto il compito io e gli studenti guardano soltanto",
                  "Salto la spiegazione per avere più tempo per la pratica"],
              a: 1 },
            { q: "Uno studente scrive in chat: “L’AI mi ha rotto il gioco!” Cosa fai?",
              o: ["Correggo io il codice, così non resta indietro",
                  "Gli dico di ricominciare un nuovo progetto dall’inizio",
                  "Chiedo che prompt ha scritto e lo aiuto a renderlo più chiaro",
                  "Gli lascio chiedere a ChatGPT una versione migliore"],
              a: 2 },
            { q: "Come capisci che il gruppo è pronto ad andare avanti?",
              o: ["Chiedo “+ in chat” quando il loro passo funziona",
                  "Aspetto che ogni studente finisca tutta la lezione",
                  "Vado avanti ogni 5 minuti, qualunque cosa succeda",
                  "Chiedo a uno studente e vado avanti se è pronto"],
              a: 0 },
            { q: "Nella dimostrazione, Mia fa giocare il suo gioco. Che feedback dai?",
              o: ["“Bel lavoro, oggi siete stati tutti bravi.”",
                  "“Il tuo gioco è meglio di quello di Leo.”",
                  "“Va bene, ma ci sono molti bug.”",
                  "“Mia, il tuo pinguino salta in modo fluidissimo. Consiglio: fai arrivare le palle di neve più in fretta.”"],
              a: 3 }
          ]}
      ],
      key: "Mostra prima, poi lo fanno loro: controlla gli schermi, chiedi “+ in chat” e dai un feedback con un nome e un consiglio." },

    /* ================= 5 ================= */
    { id: "vibe-prepare", g: "🤖 Vibe Coding", t: "Prepara la Lezione 1", k: "20 min",
      bridge: "Conosci il corso. Ora preparati per la tua prima lezione: studia la Lezione 1 nel BO, proprio come farai prima di ogni lezione.",
      exp: [
        { t: "boLink", c: "vibe", sim: "https://agathiceras.github.io/BO_Simulation_EM_Courses/index.html?lang=it#/course/{id}", btn: "Apri {name} nel BO · corso {id}" },
        { t: "html", html: "<ol class=\"do\"><li>Apri il corso con il pulsante qui sopra: il BO si apre a schermo intero. Per tornare alle domande, chiudilo con la <b>✕</b> a destra.</li><li>Apri la <b>Lezione 1</b> e leggi le Teacher notes della <b>scheda 1</b>: il piano di tutta la lezione.</li><li>Scorri ogni scheda con le sue Teacher notes e rispondi alle domande qui sotto.</li><li><b>Registrati</b> mentre insegni una parte della Lezione 1 come se i tuoi studenti fossero presenti: un video di circa <b>5 minuti</b>. Caricalo (per esempio su Google Drive, con accesso per chiunque abbia il link) e incolla il link nella <b>domanda 6</b>.</li></ol>" }
      ],
      you: [
        { t: "check", id: "vibe-l1", title: "Verifica del modulo: la tua Lezione 1",
          intro: "Rispondi mentre studi la Lezione 1 nel BO: tutte le domande riguardano ciò che fai <b>tu</b> nella prima lezione. Ti serve il {pct}%.",
          fail: "❌ {right}/{total} corrette. Cerca le risposte nella Lezione 1 nel BO e riprova.",
          questions: [
            { q: "Nella scheda 5 ripercorri con il gruppo, riga per riga, il prompt migliore. Quali cinque parti nomini?",
              o: ["Ruolo: chi è l’AI · Compito: cosa creare · Stile: che aspetto ha · Limiti: cosa non fare · Formato: com’è la risposta",
                  "Ruolo: chi lo gioca · Compito: quanto è difficile · Stile: quale eroe · Limiti: quanto è lungo · Formato: su quale dispositivo gira",
                  "Idea: che gioco è · Compito: cosa programmare · Stile: i colori · Regole: come si vince · Test: quale bug cercare per primo",
                  "Ruolo: chi è l’AI · Obiettivo: cosa imparare · Design: la musica · Limiti: quante righe · Formato: quale linguaggio usare"],
              a: 0 },
            { q: "Nella scheda 8 mostri come correggere un bug con Aiko. Quale richiesta compili con il gruppo?",
              o: ["<code class=\"tpl\">Il mio gioco runner ha un bug.<br>Ho fatto: [cosa hai fatto]<br>Voglio: [una nuova funzionalità]<br>Cosa vedo: [cosa c’è sullo schermo]<br>Correggi tutto quello che puoi e cambia ciò che serve. Inviami solo la parte nuova.<br>Ecco il mio codice:</code>",
                  "<code class=\"tpl\">Il mio gioco runner ha un bug.<br>Ho fatto: [cosa hai fatto]<br>Mi aspettavo: [cosa dovrebbe succedere]<br>È successo: [cosa è successo davvero]<br>Correggi solo questo bug. Non cambiare nient’altro. Inviami il codice completo.<br>Ecco il mio codice:</code>",
                  "<code class=\"tpl\">Il mio gioco runner è rotto.<br>Il problema: [cosa non va]<br>La causa: [quale riga è sbagliata]<br>Cosa ho provato: [cosa hai cambiato]<br>Riscrivi tutto il gioco in un nuovo stile. Inviami il codice completo.<br>Ecco il mio codice:</code>",
                  "<code class=\"tpl\">Correggi il mio gioco runner, per favore.<br>Cosa mi piace: [cosa funziona bene]<br>Cosa odio: [cosa non funziona]<br>Cosa voglio: [che aspetto dovrebbe avere]<br>Aggiungi anche due nuove funzionalità. Cambia quello che vuoi.<br>Ecco il mio codice:</code>"],
              a: 1 },
            { q: "È il minuto 46 e alcuni studenti stanno ancora lavorando al loro gioco. Cosa dici al gruppo?",
              o: ["Continuate finché il gioco non è perfetto, pubblicheremo la prossima lezione",
                  "Saltate la pubblicazione e fatela come compito",
                  "Passate alla scheda 10 e pubblicate il vostro gioco così com’è",
                  "Iniziamo insieme la scheda 9, poi pubblicate se c’è tempo"],
              a: 2 },
            { q: "Aiko di uno studente non risponde, oppure il limite giornaliero di AI è finito. Cosa fai?",
              o: ["Lo studente incolla il codice del runner già pronto dal menu a comparsa della scheda 7 e continua con il gruppo",
                  "Lo studente chiede a ChatGPT di scrivere il codice del gioco",
                  "Scrivo io tutto il gioco per lo studente in chat",
                  "Lo studente salta ai compiti e gioca ad altri giochi"],
              a: 0 },
            { q: "Nella scheda 10 mostri come pubblicare la V1. Cosa mostri al gruppo?",
              o: ["Salvare il progetto nello Studio: il tutor lo vede lì",
                  "Pubblicare con Visibility “Only me”, poi inviare il codice in chat",
                  "Fare uno screenshot del gioco e incollarlo nella scheda",
                  "Pubblicare con il nome e V1, Visibility resta Public, poi copiare il link nella scheda e cliccare su Submit"],
              a: 3 },
            { q: "🎥 Incolla il link al tuo video di 5 minuti in cui insegni una parte della Lezione 1.", input: true, ph: "https://drive.google.com/…", sample: "https://drive.google.com/… (il link al video del tutor)" }
          ]}
      ],
      key: "Non devi ricordare tutto: devi sapere <b>dove si trova</b> nelle Teacher notes." },

    /* ================= 6 ================= */
    { id: "quality", t: "La tua checklist di qualità", k: "2 min",
      bridge: "Ultimo passo! Tieni questa checklist per ogni lezione: è ciò che mantiene alta la qualità delle tue lezioni.",
      exp: [
        { t: "html", html: "<p>Prima di <b>ogni</b> lezione, non solo la Lezione 1, segui la stessa routine. Spunta ogni riga quando è vera per te.</p>" }
      ],
      you: [
        { t: "checks", items: [
          "📚 Studio ogni lezione nel BO prima di insegnarla: prima la scheda 1, poi le Teacher notes di ogni scheda",
          "🔎 Controllo che l’ID del corso sia quello del mio gruppo",
          "🤖 Prima della lezione accedo a Sparks con lo studente di prova, creo un progetto vuoto e invio una richiesta ad Aiko",
          "🖥 Condivido lo schermo dalla lezione nel BO e guido il gruppo scheda per scheda: prima mostro, poi lo fanno loro",
          "✋ Durante la pratica controllo gli schermi e chiedo “+ in chat” a ogni punto di verifica",
          "🚫 Non taglio mai la correzione del bug, la pubblicazione o i compiti",
          "💬 Nella dimostrazione: nome + cosa è andato bene + un consiglio, senza mai confrontare gli studenti",
          "📤 Ogni studente incolla il link nella scheda e clicca su Submit"
        ]}
      ],
      key: "Stessa routine, a ogni lezione: così la qualità resta alta." }
  ],

  end: {
    title: "Formazione completata. Tutto pronto! 🎉",
    lead: "Conosci Vibe Coding lezione per lezione e la Lezione 1 è studiata. Prima di ogni prossima lezione: l’ID del corso, la scheda 1, ogni scheda e Sparks pronto con lo studente di prova."
  }
};
