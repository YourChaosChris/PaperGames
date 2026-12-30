// text/it/nonogram.js
// Rules and history texts of nonogram (it). Loaded by nonogram-rules.html and nonogram-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.it, {
    nonogram_rules_title: "Regole dei Nonogrammi",
    nonogram_rules_intro: "Una guida rapida a come PaperGames gioca ai Nonogrammi (chiamati anche Griddlers) - utile se sei arrugginito, o se stai imparando.",
    nonogram_rules_basics_title: "L'idea di base",
    nonogram_term_clues: "Leggere gli indizi",
    nonogram_rules_clues: "Ogni riga e colonna ha un indizio: una sequenza di numeri che indica la lunghezza di ogni blocco consecutivo di celle piene in quella linea, in ordine, separati da almeno una cella vuota. Un indizio \"3 1\" significa una sequenza di tre celle piene, poi uno spazio, poi un'altra cella piena, da qualche parte in quella linea.",
    nonogram_term_filling: "Riempire e segnare",
    nonogram_rules_filling: "Usa la modalità Riempi per colorare una cella che sei sicuro faccia parte del disegno, e la modalità Segna X per barrare una cella che sei sicuro sia vuota - segnare è puramente un aiuto per la memoria e non ha effetto sulla vittoria, ma aiuta a escludere possibilità mentre risolvi gli indizi.",
    nonogram_rules_end_title: "Completare uno schema",
    nonogram_term_win: "Risolto",
    nonogram_rules_win: "Lo schema è risolto nell'istante in cui le tue celle piene corrispondono esattamente al disegno nascosto - le celle segnate non devono essere per forza corrette, contano solo quelle piene.",
    nonogram_history_title: "La storia dei Nonogrammi",
    nonogram_history_origins_title: "Due inventori, due continenti",
    nonogram_history_origins_p1: "Il rompicapo nasce in Giappone alla fine degli anni Ottanta. Nel 1987 la grafica giapponese Non Ishida vinse a Tokyo un concorso di design con immagini a griglia fatte di finestre di grattacieli con la luce accesa o spenta; da qui nacque la sua idea del rompicapo, e nel 1988 pubblicò tre di questi enigmi illustrati come «Window Art Puzzles». L’autore giapponese di rompicapi Tetsuya Nishio inventò lo stesso tipo di gioco in modo indipendente e lo pubblicò su un’altra rivista.",
    nonogram_history_origins_p2: "Il collezionista britannico di rompicapi James Dalgety vide gli enigmi di Ishida e aiutò a pubblicarli fuori dal Giappone. Fu lui a coniare il nome «Nonogram», da «Non» (il nome di Ishida) e «-gram» (da «diagram»). Dal 1990 il quotidiano britannico The Sunday Telegraph pubblicò gli enigmi ogni settimana; nel 1998 i suoi lettori scelsero con un concorso il nuovo nome «Griddlers». Oggi il rompicapo è noto con diversi nomi, tra cui Picross e Hanjie.",
    nonogram_history_spread_title: "Dalle riviste al Game Boy",
    nonogram_history_spread_p1: "Nintendo rese popolare il rompicapo in tutto il mondo con il nome 'Picross' (una fusione di 'picture' e 'crossword'), pubblicando giochi Picross per Game Boy e Super Famicom a partire dal 1995 - per molti giocatori fuori dal Giappone, quella serie portatile fu il loro primo incontro con questo formato.",
    nonogram_history_spread_p2: "Il fascino del rompicapo si rivelò capace di viaggiare ben oltre i videogiochi dedicati: le pagine di enigmistica dei giornali lo adottarono insieme al Sudoku durante il boom dei rompicapi degli anni 2000, di solito con il nome Griddlers o Hanjie, e resta ancora oggi un classico di libri di enigmistica e app.",
    nonogram_history_modern_title: "Un rompicapo che (di solito) non richiede di indovinare",
    nonogram_history_modern_p1: "Un Nonogramma ben costruito è pensato per essere risolvibile con la sola deduzione logica pura, riga per riga, senza mai dover indovinare - che è esattamente la proprietà verificata negli schemi di PaperGames prima di essere inclusi, usando un risolutore a propagazione di vincoli che conferma che gli indizi di ogni immagine ammettono una e una sola griglia valida.",
    nonogram_history_modern_p2: "Questo però non vale per ogni possibile insieme di indizi: come per Campo Minato, è stato dimostrato che risolvere i Nonogrammi in generale è NP-completo, il che significa che uno schema abbastanza grande o deliberatamente avverso può richiedere un vero e proprio tentativo per tentativi per essere risolto - gli schemi ben progettati per i risolutori umani sono costruiti apposta per evitarlo, il che è di per sé una piccola forma d'arte.",
  nonogram_sum_goal: "Scurisci le caselle giuste fino a quando l'immagine nascosta appare.",
  nonogram_sum_step1: "I numeri accanto a una riga sono i suoi blocchi neri, in ordine. Tra due blocchi c'è almeno una casella vuota.",
  nonogram_sum_step2: "Scegli «Riempi» e tocca una casella di cui sei sicuro.",
  nonogram_sum_step3: "Scegli «Segna X» per le caselle che restano vuote. Le croci sono solo note.",
  nonogram_pic_full: "3 1 in cinque caselle: c'è solo un modo per piazzarlo.",
  nonogram_pic_overlap: "Un 4 in cinque caselle inizia a sinistra o uno più a destra. Le tre caselle del mezzo sono nere in ogni caso.",
  nonogram_sum_end: "Risolto quando esattamente le caselle dell'immagine sono nere.",
  nonogram_pic_solved: "Un'immagine finita con i suoi numeri."
});
I18n.markTextLoaded("it");
