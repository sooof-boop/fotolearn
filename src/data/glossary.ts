export interface GlossaryTerm {
  term: string
  short: string   // definizione breve (tooltip / card compatta)
  long: string    // spiegazione estesa nella schermata glossario
  related?: string[]  // termini correlati
  lessonId?: number   // prima lezione in cui compare
  emoji?: string
}

export const glossaryTerms: GlossaryTerm[] = [
  // ── SENSORE & OTTICA ──────────────────────────────────────────────────────
  {
    term: 'Sensore',
    short: 'Il "chip" che cattura la luce al posto della pellicola.',
    long: 'Il sensore è il cuore digitale della fotocamera: converte la luce in segnale elettrico. Più è grande, più luce raccoglie, meno rumore produce. Il Micro 4/3 misura 17,3×13 mm.',
    related: ['Micro 4/3', 'Crop factor', 'Rumore'],
    lessonId: 1,
    emoji: '🔬',
  },
  {
    term: 'Micro 4/3',
    short: 'Standard di sensore usato dal tuo Olympus (17×13mm).',
    long: 'Formato di sensore sviluppato da Olympus e Panasonic. Il sensore misura 17,3×13 mm — circa 4× più piccolo di un full frame. Il vantaggio: ottiche più compatte, IBIS efficace, corpo leggero.',
    related: ['Sensore', 'Crop factor', 'Full Frame'],
    lessonId: 1,
    emoji: '📐',
  },
  {
    term: 'Crop factor',
    short: 'Moltiplicatore per convertire la focale reale in equivalente FF.',
    long: 'Il Micro 4/3 ha un crop factor di 2×. Un obiettivo da 25mm si comporta come un 50mm su una fotocamera full frame. Utile per calcolare l\'angolo di campo reale: focale × 2 = equivalente FF.',
    related: ['Micro 4/3', 'Full Frame', 'Focale'],
    lessonId: 1,
    emoji: '✂️',
  },
  {
    term: 'Full Frame',
    short: 'Sensore grande 36×24mm (formato pellicola 35mm).',
    long: 'Il sensore "full frame" replica le dimensioni della pellicola 35mm: 36×24 mm. È il riferimento per calcolare gli "equivalenti". Più grande del Micro 4/3 (4×), raccoglie più luce ma richiede ottiche più grandi e costose.',
    related: ['Micro 4/3', 'Crop factor', 'Sensore'],
    emoji: '🖼️',
  },
  {
    term: 'EVF',
    short: 'Electronic ViewFinder: mirino elettronico che mostra l\'esposizione live.',
    long: 'Il mirino elettronico è un piccolo display OLED nell\'oculare. A differenza delle reflex (che mostrano l\'immagine ottica), l\'EVF mostra esattamente come sarà la foto — esposizione, bilanciamento del bianco, profondità di campo — tutto in tempo reale.',
    related: ['Esposizione', 'Bilanciamento del bianco'],
    lessonId: 1,
    emoji: '👁️',
  },
  {
    term: 'Focale',
    short: 'Distanza (in mm) che determina l\'angolo di campo dell\'obiettivo.',
    long: 'La lunghezza focale determina quanta scena "entra" nell\'inquadratura. Valori bassi (14mm, 25mm) = grandangolo, più scena, prospettiva ampia. Valori alti (75mm, 150mm) = teleobiettivo, soggetti più vicini, prospettiva compressa. Sul Micro 4/3, moltiplica per 2 per l\'equivalente FF.',
    related: ['Crop factor', 'Micro 4/3'],
    emoji: '🔭',
  },

  // ── ESPOSIZIONE ───────────────────────────────────────────────────────────
  {
    term: 'Esposizione',
    short: 'Quantità di luce che raggiunge il sensore in uno scatto.',
    long: 'Un\'esposizione "corretta" significa che la foto non è troppo scura (sottoesposta) né troppo chiara (sovraesposta). Si controlla attraverso tre variabili: diaframma, tempo di scatto e ISO — il triangolo dell\'esposizione.',
    related: ['Diaframma', 'Tempo di scatto', 'ISO', 'Istogramma'],
    lessonId: 5,
    emoji: '☀️',
  },
  {
    term: 'Triangolo dell\'esposizione',
    short: 'Il trio diaframma + tempo + ISO che controlla l\'esposizione.',
    long: 'Diaframma, tempo di scatto e ISO sono interdipendenti: cambiare uno richiede di compensare con gli altri. Es: apertura più chiusa → meno luce → compensi alzando ISO o allungando il tempo. Capire questo triangolo è la chiave del controllo manuale.',
    related: ['Diaframma', 'Tempo di scatto', 'ISO'],
    lessonId: 5,
    emoji: '🔺',
  },
  {
    term: 'Diaframma',
    short: 'Apertura dell\'obiettivo che controlla quanta luce passa (f/1.8, f/8…).',
    long: 'Il diaframma è un iris nell\'obiettivo che si apre o chiude. Si misura in f-stop (f/1.8, f/4, f/8…). Controintuitivo: numero piccolo = apertura grande = più luce + sfondo sfocato. Numero grande = apertura piccola = meno luce + tutto a fuoco.',
    related: ['f-stop', 'Profondità di campo', 'Bokeh', 'Triangolo dell\'esposizione'],
    lessonId: 2,
    emoji: '⭕',
  },
  {
    term: 'f-stop',
    short: 'Unità di misura del diaframma (f/1.8, f/5.6, f/11…).',
    long: 'Gli f-stop sono i "gradini" del diaframma. Ogni stop dimezza o raddoppia la quantità di luce: f/2.8 fa passare il doppio della luce di f/4. La scala standard: f/1.4 → f/2 → f/2.8 → f/4 → f/5.6 → f/8 → f/11 → f/16.',
    related: ['Diaframma', 'Stop'],
    lessonId: 2,
    emoji: '📊',
  },
  {
    term: 'Profondità di campo',
    short: 'Quanto è estesa la zona a fuoco in una foto (ampia o stretta).',
    long: 'Con diaframma aperto (f/1.8) la zona a fuoco è stretta — solo il soggetto è nitido, lo sfondo è sfocato. Con diaframma chiuso (f/8–f/11) tutto rimane a fuoco. La profondità di campo dipende anche dalla distanza dal soggetto e dalla focale.',
    related: ['Diaframma', 'Bokeh', 'f-stop'],
    lessonId: 2,
    emoji: '📏',
  },
  {
    term: 'Bokeh',
    short: 'Sfocatura estetica dello sfondo, tipica delle aperture ampie.',
    long: 'Dal giapponese "boke" (sfocato, sfumato). È la qualità visiva della sfocatura fuori fuoco. Un bokeh morbido e circolare è considerato esteticamente piacevole. Si ottiene con diaframma aperto (f/1.8–f/2.8), soggetto vicino, sfondo lontano.',
    related: ['Profondità di campo', 'Diaframma'],
    lessonId: 2,
    emoji: '🫧',
  },
  {
    term: 'Tempo di scatto',
    short: 'Per quanto tempo il sensore è esposto alla luce (1/500s, 1/30s…).',
    long: 'Chiamato anche "velocità dell\'otturatore". Tempi brevi (1/500s, 1/1000s) congelano il movimento — sport, animali. Tempi lunghi (1/15s, 1s) creano effetti mosso — acqua setosa, light painting. Sotto 1/60s senza stabilizzazione rischi il mosso da mossa della mano.',
    related: ['Effetto mosso', 'IBIS', 'Triangolo dell\'esposizione'],
    lessonId: 3,
    emoji: '⏱️',
  },
  {
    term: 'Effetto mosso',
    short: 'Sfocatura da movimento, intenzionale o indesiderata.',
    long: 'Il mosso si crea quando il soggetto o la fotocamera si muovono durante l\'esposizione. Può essere indesiderato (shake della mano, soggetto in movimento) oppure creativo (streak di luci, acqua setosa). La regola empirica: usa almeno 1/focale×2 per evitare il mosso involontario.',
    related: ['Tempo di scatto', 'IBIS', 'Panning'],
    lessonId: 3,
    emoji: '💨',
  },
  {
    term: 'ISO',
    short: 'Sensibilità del sensore alla luce (200, 800, 3200…).',
    long: 'ISO misura quanto il sensore "amplifica" il segnale luminoso. ISO basso (200–400): immagine pulita, serve molta luce. ISO alto (3200–25600): permette di scattare al buio ma introduce rumore digitale. L\'E-M10 II inizia a mostrare rumore visibile intorno a ISO 1600–3200.',
    related: ['Rumore', 'Auto ISO', 'Triangolo dell\'esposizione'],
    lessonId: 4,
    emoji: '📡',
  },
  {
    term: 'Rumore',
    short: 'Granelli o macchie nell\'immagine, tipici degli ISO alti.',
    long: 'Il rumore digitale (analogo alla "grana" della pellicola) appare come pixel casuali colorati, specialmente nelle zone scure. È il prezzo degli ISO alti. Puoi ridurlo in post-produzione con Lightroom/Darktable, ma è meglio usare la luce naturale o un treppiede.',
    related: ['ISO', 'RAW'],
    lessonId: 4,
    emoji: '🌫️',
  },
  {
    term: 'Auto ISO',
    short: 'Modalità che lascia alla cam scegliere automaticamente il valore ISO.',
    long: 'Con Auto ISO, la fotocamera sceglie il valore ISO minimo necessario per una buona esposizione, rispettando le impostazioni di diaframma e tempo che hai scelto. Puoi impostare un tetto massimo (es. ISO 3200) per limitare il rumore. Utile in situazioni di luce variabile.',
    related: ['ISO', 'Modalità A', 'Modalità S'],
    lessonId: 4,
    emoji: '🤖',
  },

  // ── STABILIZZAZIONE ───────────────────────────────────────────────────────
  {
    term: 'IBIS',
    short: 'In-Body Image Stabilization: stabilizzazione meccanica nel corpo macchina.',
    long: 'L\'IBIS del tuo E-M10 II muove fisicamente il sensore per compensare le vibrazioni della mano. Opera su 3 assi (pitch, yaw, roll) e guadagna circa 3-4 stop di esposizione. Es: puoi scattare a 1/15s dove senza IBIS avresti bisogno di 1/125s.',
    related: ['Tempo di scatto', 'Stop', 'Effetto mosso'],
    lessonId: 3,
    emoji: '🛡️',
  },

  // ── MODALITÀ FOTOCAMERA ───────────────────────────────────────────────────
  {
    term: 'Modalità P',
    short: 'Program: la cam sceglie diaframma e tempo, tu controlli il resto.',
    long: 'In modalità P, la fotocamera seleziona automaticamente la coppia diaframma+tempo per una buona esposizione. Puoi però ruotare la ghiera per spostare la combinazione mantenendo la stessa esposizione ("Program shift"). Utile per imparare senza pensare all\'esposizione base.',
    related: ['Modalità A', 'Modalità S', 'Modalità M'],
    emoji: '🅿️',
  },
  {
    term: 'Modalità A',
    short: 'Aperture Priority: scegli il diaframma, la cam calcola il tempo.',
    long: 'La modalità più usata dai fotografi. Tu controlli il diaframma (quindi profondità di campo e quantità di luce), la cam sceglie il tempo giusto. Perfetta per ritratti (f/1.8–f/2.8) e paesaggi (f/8–f/11).',
    related: ['Diaframma', 'Modalità S', 'Modalità M', 'Profondità di campo'],
    lessonId: 2,
    emoji: '🅰️',
  },
  {
    term: 'Modalità S',
    short: 'Shutter Priority: scegli il tempo, la cam calcola il diaframma.',
    long: 'Tu scegli il tempo di scatto (es. 1/1000s per sport, 1/15s per motion blur creativo), la cam sceglie il diaframma. Utile quando vuoi controllare il congelamento o l\'effetto mosso del soggetto in movimento.',
    related: ['Tempo di scatto', 'Modalità A', 'Modalità M', 'Effetto mosso'],
    lessonId: 3,
    emoji: '🅢',
  },
  {
    term: 'Modalità M',
    short: 'Manual: controllo totale su diaframma, tempo e ISO.',
    long: 'In modalità M hai il controllo completo di tutto. Sei tu a decidere ogni parametro. L\'istogramma e il metro di esposizione ti guidano. Essenziale per studio, notturna, e tutte le situazioni in cui la cam "si inganna" con la luce.',
    related: ['Diaframma', 'Tempo di scatto', 'ISO', 'Istogramma', 'Triangolo dell\'esposizione'],
    lessonId: 5,
    emoji: '🎛️',
  },

  // ── STRUMENTI VISIVI ──────────────────────────────────────────────────────
  {
    term: 'Istogramma',
    short: 'Grafico che mostra la distribuzione delle luci nell\'immagine.',
    long: 'L\'istogramma è un grafico a barre: sull\'asse orizzontale ci sono le tonalità (sinistra=nero, destra=bianco), sull\'asse verticale quanti pixel hanno quella tonalità. Idealmente le curve non "sbordano" ai lati — altrimenti hai zone bruciate (destra) o completamente nere (sinistra).',
    related: ['Esposizione', 'ETTR', 'Modalità M'],
    lessonId: 5,
    emoji: '📊',
  },
  {
    term: 'ETTR',
    short: 'Expose To The Right: sovraesponi leggermente per catturare più dettaglio.',
    long: '"Esporre a destra" significa tenere l\'istogramma il più a destra possibile senza bruciare le alte luci. Il sensore cattura più informazioni nelle aree chiare — in post puoi recuperare le ombre, ma non le alte luci bruciate. Tecnica avanzata, utile soprattutto in RAW.',
    related: ['Istogramma', 'RAW', 'Esposizione'],
    lessonId: 5,
    emoji: '➡️',
  },
  {
    term: 'Bilanciamento del bianco',
    short: 'Corregge il colore della luce (luce fredda/calda/neutra).',
    long: 'Diverse fonti di luce hanno "temperature colore" diverse: la luce del sole a mezzogiorno è fredda/blu, le lampade a incandescenza sono calde/arancioni. Il bilanciamento del bianco fa sì che il bianco sembri davvero bianco nell\'immagine. Auto WB funziona bene nella maggior parte dei casi.',
    related: ['EVF', 'RAW'],
    emoji: '🌡️',
  },

  // ── FILE & POST-PRODUZIONE ────────────────────────────────────────────────
  {
    term: 'RAW',
    short: 'Formato grezzo che registra tutti i dati del sensore, senza compressione.',
    long: 'Il file RAW (ORF nel caso Olympus) contiene tutte le informazioni catturate dal sensore — non elaborato, non compresso. Ti dà massima libertà in post-produzione: puoi cambiare esposizione ±2 stop, correggi il bilanciamento del bianco, recuperi le ombre. Il JPEG invece è già "cotto".',
    related: ['JPEG', 'ETTR', 'Bilanciamento del bianco'],
    lessonId: 1,
    emoji: '🗃️',
  },
  {
    term: 'JPEG',
    short: 'Formato compresso, pronto per condividere ma meno flessibile in editing.',
    long: 'Il JPEG è elaborato direttamente dalla cam: applica nitidezza, contrasto, bilanciamento del bianco, poi comprime l\'immagine. Pronto da condividere senza editing, file piccolo. Svantaggio: hai meno margine di correzione in post rispetto al RAW.',
    related: ['RAW'],
    emoji: '📸',
  },

  // ── COMPOSIZIONE ─────────────────────────────────────────────────────────
  {
    term: 'Regola dei terzi',
    short: 'Dividi il frame in 9 parti e posiziona i soggetti sulle intersezioni.',
    long: 'Immagina una griglia 3×3 sul tuo frame. Posizionare il soggetto alle intersezioni delle linee (i 4 "power point") crea una composizione visivamente più interessante del centro. Molte cam mostrano questa griglia nel mirino o sullo schermo.',
    emoji: '⚔️',
  },
  {
    term: 'Panning',
    short: 'Tecnica di ripresa in cui segui il soggetto in movimento con la cam.',
    long: 'Il panning consiste nel seguire un soggetto in movimento (auto, ciclista) con la fotocamera durante uno scatto a tempo lento (1/30s–1/60s). Risultato: il soggetto è relativamente nitido, lo sfondo è mosso orizzontalmente — senso dinamico di velocità.',
    related: ['Tempo di scatto', 'Effetto mosso'],
    emoji: '🏎️',
  },

  // ── ALTRO ─────────────────────────────────────────────────────────────────
  {
    term: 'Stop',
    short: 'Unità di misura che rappresenta il raddoppio/dimezzamento della luce.',
    long: 'Uno "stop" è una variazione di esposizione che raddoppia o dimezza la quantità di luce. Funziona uguale per tutti e tre i parametri: aprire il diaframma di 1 stop = raddoppia la luce. Accorciare il tempo di 1 stop = dimezza la luce. Alzare ISO di 1 stop = raddoppia la sensibilità.',
    related: ['f-stop', 'Diaframma', 'Tempo di scatto', 'ISO', 'IBIS'],
    emoji: '📶',
  },
  {
    term: 'Live View',
    short: 'Schermo posteriore della cam usato per inquadrare invece del mirino.',
    long: 'Sul tuo E-M10 II puoi inquadrare sia attraverso l\'EVF che tramite il display touch posteriore (live view). Il live view è comodo per angoli bassi o alti, selfie o video. L\'EVF è preferibile in piena luce (meglio visibile) e per la stabilità del corpo macchina.',
    related: ['EVF'],
    emoji: '📱',
  },
]

// Termini ordinati alfabeticamente per la schermata glossario
export const glossaryByLetter = glossaryTerms
  .slice()
  .sort((a, b) => a.term.localeCompare(b.term, 'it'))
  .reduce<Record<string, GlossaryTerm[]>>((acc, term) => {
    const letter = term.term[0].toUpperCase()
    if (!acc[letter]) acc[letter] = []
    acc[letter].push(term)
    return acc
  }, {})

// Termini per lezione (tooltips inline durante la lezione)
export const termsByLesson = (lessonId: number) =>
  glossaryTerms.filter(t => t.lessonId === lessonId)

// Lookup rapido per term
export const getTerm = (term: string) =>
  glossaryTerms.find(t => t.term.toLowerCase() === term.toLowerCase())
