// text/it/irrgarten.js
// Rules and history texts of irrgarten (it). Loaded by irrgarten-rules.html and irrgarten-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.it, {
    ig_rules_title: "Regole del labirinto",
    ig_rules_intro: "Un labirinto quadrato di caselle e muri. Trova la strada dalla partenza al traguardo.",
    ig_rules_basics_title: "Le regole",
    ig_term_move: "Camminare",
    ig_rules_move: "Parti dalla casella con il cerchio; l'arrivo è la bandiera. Entrambi possono essere ovunque, sul bordo o al centro. Tocca una casella accanto a te per entrarci, oppure una casella più avanti in un corridoio dritto e aperto per andarci subito. La tua strada appare come una linea spessa.",
    ig_term_draw: "Tracciare con un dito",
    ig_rules_draw: "Nelle impostazioni puoi scegliere «Tracciare con un dito»: muovi il dito nei corridoi e il cerchio segue, casella per casella. Anche i tocchi funzionano.",
    ig_term_walls: "Muri e ritorno",
    ig_rules_walls: "Non si possono attraversare i muri; un breve avviso te lo dice. Tornando nella casella da cui sei arrivato, questa viene tolta dal percorso. Tocca una casella del percorso per tornare lì.",
    ig_term_goal: "Il traguardo",
    ig_rules_goal: "Dalla partenza escono due o tre strade, ma solo una porta alla bandiera; le altre finiscono in vicoli ciechi. Quando raggiungi la bandiera il labirinto è risolto. Ogni labirinto ha esattamente una strada dalla partenza all'arrivo.",
    ig_term_levels: "Livelli",
    ig_rules_levels: "Facile (per bambini): 6 x 6 caselle con corridoi lunghi e pochi bivi. Medio: 10 x 10. Difficile: 15 x 15. Molto difficile: 20 x 20. Più alto è il livello, più bivi ci sono. Ogni livello ha cinque labirinti per tipo di gioco, uno dopo l'altro; ognuno è creato dal programma da un numero fisso, quindi è sempre uguale.",
    ig_term_help: "Indietro e suggerimento",
    ig_rules_help: "«Indietro» torna indietro di una casella. «Suggerimento» cerchia con anelli tratteggiati le tre caselle successive del percorso giusto, anche da un vicolo cieco.",
    ig_term_multi: "Più personaggi",
    ig_rules_multi: "Nelle impostazioni puoi scegliere «Più personaggi»: due o tre personaggi partono da posti diversi, ognuno con il suo arrivo – il bambino (cerchio pieno) alla scuola (cerchio vuoto), il cane (quadrato pieno) alla cuccia (quadrato vuoto), il gatto (triangolo pieno) alla cesta (triangolo vuoto). Tocca un personaggio o il suo pulsante sotto il labirinto per sceglierlo; quello scelto ha un anello. Ogni personaggio ha esattamente una strada fino al suo arrivo. Il labirinto è risolto quando tutti sono arrivati.",
    ig_history_title: "La storia dei labirinti",
    ig_history_old_title: "Schemi antichissimi",
    ig_history_old_p1: "In molte culture antiche si trovano su pietre, monete e pavimenti schemi tortuosi che portano al centro. Molti hanno un solo percorso senza bivi; l’idea degli enigmi con vicoli ciechi è arrivata dopo.",
    ig_history_puzzle_title: "Siepi e libri di enigmi",
    ig_history_puzzle_p1: "Dal XVI secolo si piantavano nei giardini labirinti di siepi in cui i visitatori potevano perdersi. Nei secoli XIX e XX i labirinti di carta divennero comuni nelle riviste per bambini e nei libri di enigmi. I matematici li descrivono come grafi e i programmi possono crearne senza fine.",
    ig_history_here_title: "Questa versione",
    ig_history_here_p1: "Qui ogni labirinto è creato dal programma: percorre la griglia e abbatte muri finché ogni casella è raggiungibile. Nessun labirinto è copiato da un libro.",
  irrgarten_sum_goal: "Trova la via verso la bandiera.",
  irrgarten_sum_step1: "Tocca la casella vicino a te.",
  irrgarten_sum_step2: "Non puoi passare attraverso i muri.",
  irrgarten_sum_step3: "Bloccato? Tocca una casella precedente del tuo percorso per tornare indietro.",
  irrgarten_pic_start: "Il punto sei tu, la bandiera è l'obiettivo.",
  irrgarten_sum_end: "Vinto quando raggiungi la bandiera.",
  irrgarten_pic_way: "C'è una sola strada."
});
I18n.markTextLoaded("it");
