export interface LessonCard {
  id: string
  type: 'info' | 'fact' | 'diagram' | 'tip'
  title: string
  body: string
  highlight?: string   // riquadro colorato sotto (tipo "Ricorda")
  visual?: string      // id del diagramma SVG da renderizzare
}

export interface QuizQuestion {
  q: string
  options: string[]
  correct: number      // indice risposta corretta
  explanation: string
}

export interface Mission {
  title: string
  description: string
  steps: string[]
  successMessage: string
  emoji: string
}

export interface Lesson {
  id: number
  title: string
  subtitle: string
  emoji: string
  durationMin: number
  cards: LessonCard[]
  quiz: QuizQuestion[]
  mission: Mission
}

export const lessons: Lesson[] = [
  // ─── LEZIONE 1 ────────────────────────────────────────────────────────────
  {
    id: 1,
    title: 'Il sensore Micro 4/3',
    subtitle: 'Come funziona il cuore della tua cam',
    emoji: '🔬',
    durationMin: 5,
    cards: [
      {
        id: 'l1-intro',
        type: 'info',
        title: 'Il sensore Micro 4/3',
        body: 'Il tuo Olympus ha un sensore Micro 4/3: misura 17,3×13 mm. Piccolo ma potente — e ha conseguenze importanti su angolo di campo, profondità di campo e rumore.',
      },
      {
        id: 'l1-diagram',
        type: 'diagram',
        title: 'Full Frame vs Micro 4/3',
        body: 'Il sensore full frame (36×24mm) è circa 4× più grande. Più superficie = più luce raccolta = meno rumore. Ma il Micro 4/3 compensa con ottiche più compatte e stabilizzazione IBIS a 5 assi.',
        visual: 'sensor-compare',
      },
      {
        id: 'l1-crop',
        type: 'fact',
        title: 'Il crop factor 2×',
        body: 'Con il Micro 4/3, ogni obiettivo cattura un angolo di campo più stretto. Un 25mm si comporta come un 50mm equivalente full frame — l\'angolo "normale" dell\'occhio umano.',
        highlight: '25mm MFT = 50mm equivalente full frame',
      },
      {
        id: 'l1-evf',
        type: 'tip',
        title: 'L\'EVF: il tuo vantaggio',
        body: 'A differenza di una reflex, il mirino elettronico (EVF) mostra esattamente come sarà la foto — esposizione, bilanciamento del bianco, profondità di campo — tutto in tempo reale, prima di scattare.',
        highlight: 'EVF = anteprima live dell\'esposizione',
      },
    ],
    quiz: [
      {
        q: 'Qual è il crop factor del sensore Micro 4/3?',
        options: ['1×', '1.5×', '2×', '2.7×'],
        correct: 2,
        explanation: 'Il Micro 4/3 ha un crop factor di 2×. Un obiettivo da 25mm si comporta come un 50mm su full frame.',
      },
      {
        q: 'Quanto misura (circa) il sensore del tuo Olympus E-M10 II?',
        options: ['36×24mm', '23×15mm', '17×13mm', '13×9mm'],
        correct: 2,
        explanation: 'Il sensore Micro 4/3 misura 17,3×13mm — circa 4 volte più piccolo di un full frame.',
      },
      {
        q: 'Cosa mostra l\'EVF rispetto a una reflex tradizionale?',
        options: [
          'L\'immagine ottica diretta dall\'obiettivo',
          'L\'anteprima live con esposizione e WB in tempo reale',
          'La foto dell\'ultimo scatto',
          'Un\'immagine ritardata di 0.5 secondi',
        ],
        correct: 1,
        explanation: 'L\'EVF è un display elettronico che mostra l\'anteprima della foto con tutti i parametri applicati — un vantaggio enorme per imparare l\'esposizione.',
      },
    ],
    mission: {
      emoji: '👁️',
      title: 'Prima foto con l\'EVF',
      description: 'Usa il mirino elettronico per fare la tua prima foto consapevole. Avvicina l\'occhio al mirino e lascia che il sensore di prossimità spenga lo schermo.',
      steps: [
        'Avvicina l\'occhio al mirino (EVF) — lo schermo LCD si spegnerà automaticamente',
        'Guarda come l\'immagine nel mirino cambia se giri la ghiera di esposizione',
        'Inquadra un soggetto qualsiasi e scatta',
        'Nota la differenza rispetto a usare lo schermo',
      ],
      successMessage: 'Hai usato l\'EVF! Hai notato come il mirino mostra già l\'esposizione finale? È uno dei superpoteri del tuo Olympus.',
    },
  },

  // ─── LEZIONE 2 ────────────────────────────────────────────────────────────
  {
    id: 2,
    title: 'Diaframma & profondità di campo',
    subtitle: 'f/1.8 vs f/11 — cosa cambia davvero',
    emoji: '🔵',
    durationMin: 5,
    cards: [
      {
        id: 'l2-intro',
        type: 'info',
        title: 'Il diaframma',
        body: 'Il diaframma è il "foro" dentro l\'obiettivo che regola quanta luce entra. Si misura in f-stop: f/1.8, f/4, f/8, f/11... Più il numero è basso, più il foro è grande.',
        highlight: 'f piccolo = foro grande = più luce',
      },
      {
        id: 'l2-dof',
        type: 'diagram',
        title: 'Profondità di campo',
        body: 'Con f/1.8 (diaframma aperto) solo il soggetto a fuoco è nitido — lo sfondo sfuma in un "bokeh" cremoso. Con f/11 (diaframma chiuso) tutto rimane nitido, dal primo piano allo sfondo.',
        visual: 'dof-compare',
      },
      {
        id: 'l2-crop-dof',
        type: 'fact',
        title: 'Micro 4/3 e profondità di campo',
        body: 'Con il crop factor 2×, per ottenere lo stesso bokeh di un full frame devi aprire il diaframma di 2 stop. Il tuo 25mm f/1.8 dà un bokeh simile a un 50mm f/3.5 su full frame. Molto meno sfocat di quanto sembri sulla carta.',
        highlight: '25mm f/1.8 MFT ≈ 50mm f/3.5 su full frame',
      },
      {
        id: 'l2-when',
        type: 'tip',
        title: 'Quando usare cosa',
        body: 'Ritratti → f/1.8–f/2.8 per isolare il soggetto. Paesaggi → f/8–f/11 per nitidezza totale. Street → f/5.6–f/8 per comodità (meno da pensare). Macro → f/8–f/16 per profondità di campo accettabile.',
      },
    ],
    quiz: [
      {
        q: 'Quale diaframma crea più sfocatura dello sfondo (bokeh)?',
        options: ['f/16', 'f/8', 'f/4', 'f/1.8'],
        correct: 3,
        explanation: 'f/1.8 è il diaframma più aperto (numero più basso = foro più grande = profondità di campo più ridotta = più bokeh).',
      },
      {
        q: 'Per fotografare un paesaggio con tutto a fuoco, quale diaframma scegli?',
        options: ['f/1.8', 'f/2.8', 'f/5.6', 'f/11'],
        correct: 3,
        explanation: 'f/11 chiude il diaframma aumentando la profondità di campo — tutto rimane nitido dal primo piano allo sfondo.',
      },
      {
        q: 'Sul Micro 4/3, f/1.8 su un 25mm dà un bokeh equivalente a quale impostazione su full frame?',
        options: ['50mm f/1.8', '50mm f/2.8', '50mm f/3.5', '50mm f/5.6'],
        correct: 2,
        explanation: 'Con il crop factor 2×, la profondità di campo raddoppia. f/1.8 sul MFT equivale a circa f/3.5 su full frame.',
      },
    ],
    mission: {
      emoji: '🔵',
      title: 'Diaframma in azione',
      description: 'Fai due foto dello stesso soggetto cambiando solo il diaframma — una con apertura massima, una con apertura minima. Confronta il bokeh.',
      steps: [
        'Metti la fotocamera in modalità A (priorità diaframma) — ruota la ghiera MODE',
        'Avvicina un oggetto a 30-50cm dalla fotocamera',
        'Scatta con f/1.8 (o il valore più basso del tuo obiettivo)',
        'Scatta la stessa scena con f/11',
        'Confronta le due foto: vedi la differenza nello sfondo?',
      ],
      successMessage: 'Perfetto! Hai visto come cambia la profondità di campo. Il diaframma è uno degli strumenti più potenti per la narrativa visiva.',
    },
  },

  // ─── LEZIONE 3 ────────────────────────────────────────────────────────────
  {
    id: 3,
    title: 'Tempo di scatto',
    subtitle: 'Congela il movimento o crea blur creativo',
    emoji: '⚡',
    durationMin: 5,
    cards: [
      {
        id: 'l3-intro',
        type: 'info',
        title: 'L\'otturatore',
        body: 'Il tempo di scatto (o velocità dell\'otturatore) controlla per quanto tempo il sensore è esposto alla luce. Si misura in secondi: 1/1000s, 1/250s, 1/30s, 1s...',
        highlight: 'Veloce = congela. Lento = mosso.',
      },
      {
        id: 'l3-freeze',
        type: 'fact',
        title: 'Congelare il movimento',
        body: 'Per fermare un soggetto in movimento usa tempi veloci: 1/500s per una persona che cammina, 1/1000s per uno sportivo, 1/2000s+ per un uccello in volo. Più il soggetto è veloce, più veloce deve essere l\'otturatore.',
        highlight: 'Regola pratica: 1/[focale equivalente] come minimo per soggetti fermi',
      },
      {
        id: 'l3-blur',
        type: 'tip',
        title: 'Il blur creativo',
        body: 'Tempi lenti creano effetti artistici: scie di auto di notte, acqua setosa nelle cascate, light painting. Hai bisogno di un treppiede — l\'IBIS del tuo Olympus non basta per tempi sotto 1/10s.',
      },
      {
        id: 'l3-ibis',
        type: 'fact',
        title: 'L\'IBIS del tuo Olympus',
        body: 'L\'E-M10 Mark II ha la stabilizzazione IBIS a 3 assi integrata nel corpo — compensa i tremori della mano. Puoi scattare a mano libera fino a circa 1/15s senza mosse indesiderate. Con un\'ottica stabilizzata arrivi anche più in basso.',
        highlight: 'IBIS ≈ 3-4 stop di vantaggio rispetto a senza stabilizzazione',
      },
    ],
    quiz: [
      {
        q: 'Quale tempo di scatto congela meglio un bambino che corre?',
        options: ['1/30s', '1/60s', '1/250s', '1/1000s'],
        correct: 3,
        explanation: '1/1000s è abbastanza veloce da congelare quasi ogni movimento. 1/250s va bene per soggetti lenti, ma un bambino che corre richiede almeno 1/500s.',
      },
      {
        q: 'Quale effetto crea un tempo di 2 secondi su una cascata?',
        options: [
          'Congela ogni goccia d\'acqua',
          'Rende l\'acqua sfocata e setosa',
          'Nessun effetto visibile',
          'Rende l\'immagine completamente bianca',
        ],
        correct: 1,
        explanation: 'Un tempo lungo permette all\'acqua di "scorrere" sul sensore durante l\'esposizione, creando quell\'effetto seta tipico della fotografia di paesaggio.',
      },
      {
        q: 'Quanti stop di stabilizzazione offre l\'IBIS dell\'E-M10 Mark II?',
        options: ['1 stop', '2 stop', '3-4 stop', '6-7 stop'],
        correct: 2,
        explanation: 'L\'E-M10 Mark II ha la stabilizzazione a 3 assi — circa 3-4 stop di vantaggio. I modelli top come l\'OM-5 e l\'E-M1 hanno la stabilizzazione a 5 assi (5-7 stop).',
      },
    ],
    mission: {
      emoji: '⚡',
      title: 'Ferma il tempo',
      description: 'Congela qualcosa in movimento — anche l\'acqua del rubinetto va benissimo. Usa la modalità S (priorità otturatore).',
      steps: [
        'Metti la fotocamera in modalità S (priorità otturatore)',
        'Imposta 1/1000s sulla ghiera',
        'Fotografa qualcosa in movimento: acqua, mano che si muove, un foglio che cade',
        'Ora prova con 1/30s — riesci a fare una foto mossa di proposito?',
        'Confronta le due immagini',
      ],
      successMessage: 'Hai scoperto il potere dell\'otturatore! Ora sai come "disegnare" con il tempo — congelando o fluidificando il movimento a tuo piacimento.',
    },
  },

  // ─── LEZIONE 4 ────────────────────────────────────────────────────────────
  {
    id: 4,
    title: 'ISO e rumore digitale',
    subtitle: 'Quando alzare la sensibilità e quando no',
    emoji: '🌙',
    durationMin: 5,
    cards: [
      {
        id: 'l4-intro',
        type: 'info',
        title: 'Cos\'è l\'ISO',
        body: 'L\'ISO è la sensibilità del sensore alla luce. ISO 200 è la base del tuo Olympus — nitido, pochi rumori. ISO 6400 amplifica il segnale per ambienti bui, ma introduce grana (rumore) digitale.',
        highlight: 'ISO basso = qualità alta. ISO alto = più luce ma più rumore.',
      },
      {
        id: 'l4-tradeoff',
        type: 'fact',
        title: 'Il compromesso',
        body: 'Il Micro 4/3 ha un sensore più piccolo del full frame — raccoglie meno luce a parità di ISO. L\'E-M10 II inizia a mostrare rumore visibile intorno a ISO 1600-3200. Full frame equivalenti lo gestiscono meglio.',
        highlight: 'Regola pratica: stai sotto ISO 1600 quando puoi',
      },
      {
        id: 'l4-auto',
        type: 'tip',
        title: 'Auto ISO intelligente',
        body: 'Il tuo Olympus ha un Auto ISO con limiti impostabili. Vai su Menu → Camera 1 → ISO Auto. Imposta Max ISO a 1600 e Max velocità otturatore a 1/250s — la fotocamera gestisce il resto senza mai sforare.',
      },
      {
        id: 'l4-noise',
        type: 'tip',
        title: 'Rumore vs motion blur',
        body: 'Se la scena è buia hai due opzioni: alzare l\'ISO (rumore) o abbassare il tempo (rischio mosso). Il rumore si può ridurre in post. Il mosso è quasi impossibile da correggere. Spesso conviene alzare l\'ISO e usare l\'IBIS.',
      },
    ],
    quiz: [
      {
        q: 'A quale ISO inizia a essere visibile il rumore sul tuo E-M10 Mark II?',
        options: ['ISO 200', 'ISO 800', 'ISO 1600–3200', 'ISO 6400+'],
        correct: 2,
        explanation: 'L\'E-M10 Mark II inizia a mostrare rumore visibile intorno a ISO 1600-3200. Mantieni l\'ISO più basso possibile per la migliore qualità.',
      },
      {
        q: 'In un ambiente buio, cosa conviene fare per evitare il mosso senza rinunciare alla qualità?',
        options: [
          'Abbassare sempre il tempo di scatto',
          'Usare flash sempre',
          'Alzare l\'ISO e usare l\'IBIS per compensare',
          'Aprire il diaframma e abbassare l\'ISO',
        ],
        correct: 2,
        explanation: 'L\'IBIS del tuo Olympus compensa i tremori della mano permettendoti di scattare con tempi più lenti. Alzare l\'ISO introduce rumore, ma è meglio del mosso.',
      },
      {
        q: 'Qual è l\'ISO base (nativo) dell\'E-M10 Mark II?',
        options: ['ISO 100', 'ISO 200', 'ISO 400', 'ISO 800'],
        correct: 1,
        explanation: 'L\'ISO base del tuo Olympus è ISO 200 — il punto di minimo rumore e massima qualità dell\'immagine.',
      },
    ],
    mission: {
      emoji: '🌙',
      title: 'Caccia alla luce scarsa',
      description: 'Fai una foto in un ambiente con poca luce — una stanza con solo lampade accese la sera. Prova diversi valori ISO e confronta il rumore.',
      steps: [
        'Aspetta la sera e spegni alcune luci — lascia solo le lampade',
        'Metti la fotocamera in modalità M (manuale) o A con Auto ISO spento',
        'Fai una foto con ISO 400',
        'Fai la stessa foto con ISO 3200',
        'Zoomma al 100% sulle foto: vedi la differenza nel rumore?',
      ],
      successMessage: 'Hai visto il rumore digitale con i tuoi occhi! Ora sai quando è accettabile alzare l\'ISO e quando è meglio trovare un\'altra soluzione (flash, treppiede).',
    },
  },

  // ─── LEZIONE 5 ────────────────────────────────────────────────────────────
  {
    id: 5,
    title: 'Il triangolo dell\'esposizione',
    subtitle: 'Diaframma + tempo + ISO insieme',
    emoji: '📐',
    durationMin: 6,
    cards: [
      {
        id: 'l5-intro',
        type: 'info',
        title: 'Tre controlli, un risultato',
        body: 'Diaframma, tempo di scatto e ISO lavorano sempre insieme. Cambiane uno e devi compensare con gli altri per mantenere la stessa esposizione. Questo si chiama triangolo dell\'esposizione.',
        visual: 'exposure-triangle',
      },
      {
        id: 'l5-ev',
        type: 'fact',
        title: 'Gli EV (Exposure Value)',
        body: 'Ogni "stop" di luce raddoppia o dimezza l\'esposizione. Aprire il diaframma di 1 stop (es. da f/4 a f/2.8) fa entrare il doppio di luce — devi compensare dimezzando il tempo (1/200 → 1/400) o abbassando l\'ISO.',
        highlight: '+1 stop diaframma = ÷2 tempo OPPURE ÷2 ISO',
      },
      {
        id: 'l5-scenarios',
        type: 'tip',
        title: 'Scenari pratici',
        body: 'Ritratto in esterno soleggiato: f/2.8 — 1/500s — ISO 200. Paesaggio montagna: f/8 — 1/125s — ISO 200. Concerto in locale buio: f/1.8 — 1/125s — ISO 3200. Street di notte: f/2.8 — 1/60s — ISO 1600.',
      },
      {
        id: 'l5-histogram',
        type: 'tip',
        title: 'L\'istogramma: il tuo alleato',
        body: 'Il tuo Olympus mostra l\'istogramma in tempo reale nell\'EVF. Picco a sinistra = sottoesposto (buio). Picco a destra = sovraesposto (bruciato). Punta al centro o leggermente a destra per la migliore qualità in RAW.',
        highlight: 'Esponi a destra (ETTR) per il massimo dettaglio in ombra',
      },
    ],
    quiz: [
      {
        q: 'Stai scattando a f/4 — 1/200s — ISO 400. Vuoi aprire a f/2.8 mantenendo la stessa esposizione. Cosa cambi?',
        options: [
          'Vai a 1/100s (più lento)',
          'Vai a 1/400s (più veloce)',
          'Vai a ISO 800 (più alto)',
          'Non cambi nulla',
        ],
        correct: 1,
        explanation: 'Aprire da f/4 a f/2.8 fa entrare 1 stop di luce in più. Per compensare devi dimezzare il tempo: 1/200 → 1/400s.',
      },
      {
        q: 'L\'istogramma ha un picco schiacciato completamente a sinistra. Cosa significa?',
        options: [
          'La foto è sovraesposta',
          'La foto è perfettamente esposta',
          'La foto è sottoesposta',
          'L\'ISO è troppo alto',
        ],
        correct: 2,
        explanation: 'Il picco a sinistra indica ombre schiacciate = sottoesposizione. Devi aumentare l\'esposizione aprendo il diaframma, rallentando il tempo o alzando l\'ISO.',
      },
      {
        q: 'Quale combinazione dà la massima qualità per un ritratto in piena luce?',
        options: [
          'f/1.8 — 1/60s — ISO 3200',
          'f/2.8 — 1/500s — ISO 200',
          'f/8 — 1/30s — ISO 800',
          'f/4 — 1/125s — ISO 1600',
        ],
        correct: 1,
        explanation: 'f/2.8 isola il soggetto con un bel bokeh, 1/500s congela ogni micro-movimento, ISO 200 è il base nativo — massima qualità senza compromessi.',
      },
    ],
    mission: {
      emoji: '📐',
      title: 'Modalità Manuale M',
      description: 'Per la prima volta in modalità completamente manuale. Fai una foto perfettamente esposta usando l\'istogramma come guida.',
      steps: [
        'Metti la fotocamera in modalità M (manuale)',
        'Attiva la visualizzazione dell\'istogramma nell\'EVF (Info button)',
        'Parti da f/4 — 1/125s — ISO 400',
        'Guarda l\'istogramma: è troppo a sinistra? Alza l\'ISO o apri il diaframma',
        'Aggiusta fino a quando l\'istogramma è centrato o leggermente a destra',
        'Scatta! Hai fatto la tua prima foto in manuale guidato dall\'istogramma',
      ],
      successMessage: 'Hai padronanza della modalità manuale! Questo è il momento in cui molti fotografi sentono di aver "capito" la fotografia. Benvenuta nel club 📸',
    },
  },
]

export const getLessonById = (id: number) => lessons.find(l => l.id === id)
