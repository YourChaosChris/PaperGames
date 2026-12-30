// text/it/glidelanes.js
// Rules and history texts of glidelanes (it). Loaded by glidelanes-rules.html and glidelanes-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.it, {
    aw_rules_title: "Via libera – regole",
    aw_rules_intro: "Manda ogni freccia fuori dal campo.",
    aw_rules_basics_title: "Le regole",
    aw_term_move: "Muovere",
    aw_rules_move: "Tocca una freccia. Scivola fuori dal campo nella direzione della sua punta, ma solo se tutte le caselle dalla punta al bordo sono libere. Una freccia di più caselle segue la sua punta; nemmeno il suo stesso corpo deve essere di mezzo.",
    aw_term_blocked: "Bloccata",
    aw_rules_blocked: "Se un'altra freccia è di mezzo, la freccia toccata resta dov'è e quella che ostacola riceve una cornice punteggiata. Non c'è penalità: togli prima quella freccia.",
    aw_term_glide: "Frecce che scivolano (Difficile e Maestro)",
    aw_rules_glide: "In Difficile una freccia bloccata non resta ferma: scivola in avanti, con il corpo che segue la testa, fino alla freccia successiva e lì si ferma. Questo può bloccare altre frecce per sempre: pensa prima di toccare. Annulla toglie una mossa, e Suggerimento cerca una via d'uscita dalla posizione attuale. Le frecce lì hanno fino a due angoli, su 11 × 11 caselle.",
    aw_term_master: "Maestro",
    aw_rules_master: "Come Difficile, ma senza suggerimenti né cornice per la freccia di mezzo. Ogni tocco che non fa uscire una freccia conta come errore; la riga di informazioni mostra gli errori e puoi sempre continuare.",
    aw_term_goal: "Scopo",
    aw_rules_goal: "Svuota tutto il campo. Ogni rompicapo è costruito in modo da avere una soluzione, e togliere una freccia non ne blocca mai un'altra: quindi non puoi restare bloccato. Il minimo di mosse è il numero di frecce; anche annullare conta come mossa.",
    aw_term_levels: "Livelli",
    aw_rules_levels: "Facile: 5 × 5 caselle con frecce corte. Medio: 7 × 7 con frecce da due a quattro caselle. Difficile: 11 × 11 con frecce che scivolano, fino a sette caselle e due angoli. Maestro: come Difficile, si contano gli errori. Gran maestro: 15 × 15, con frecce scorrevoli fino a 15 caselle e sei svolte, anche qui si contano gli errori. Le immagini usano una delle dodici sagome a celle. I suggerimenti funzionano in Gran maestro e nelle immagini.",
    aw_term_help: "Suggerimento",
    aw_rules_help: "«Suggerimento» segna una freccia che ora può uscire.",
    aw_rules_example_title: "Esempio",
    aw_rules_example: "La freccia lunga punta a destra, ma quella corta le sbarra la strada. La freccia corta può uscire verso l'alto; dopo la strada è libera per quella lunga.",
    aw_history_title: "Storia di Via libera",
    aw_history_slide_title: "Pezzi che scorrono",
    aw_history_slide_p1: "I rompicapi in cui i pezzi scorrono dentro una cornice sono antichi. Il più noto è il gioco del quindici: quindici blocchetti numerati in una scatola con posto per sedici. Lo inventò Noyes Palmer Chapman, direttore delle poste di Canastota, nello stato di New York. Dal dicembre 1879 l'artigiano del legno di Boston Matthias Rice lo produsse come «Gem Puzzle», e nel 1880 divenne una mania in America e presto anche in Europa. Sam Loyd sostenne in seguito di averlo inventato, ma non c'entrava nulla.",
    aw_history_arrows_title: "Frecce che escono",
    aw_history_arrows_p1: "Nel rompicapo delle frecce ogni pezzo può muoversi in una sola direzione ed esce dal campo invece di scorrere avanti e indietro. Questi rompicapi sono diventati popolari negli ultimi anni nei giochi per schermi tattili; non se ne conosce un inventore preciso. I rompicapi qui sono fatti per PaperGames: costruiti all'indietro, perché ogni campo si possa svuotare.",
  glidelanes_sum_goal: "Togli tutte le frecce dalla griglia.",
  glidelanes_sum_step1: "Tocca una freccia.",
  glidelanes_sum_step2: "Scivola nel verso della punta se la strada è libera.",
  glidelanes_sum_step3: "Bloccata? Rimuovi prima la freccia che blocca.",
  glidelanes_pic_block: "La freccia a destra blocca l'altra.",
  glidelanes_pic_free: "Ora la strada è libera.",
  glidelanes_sum_end: "Vinto quando la griglia è vuota."
});
I18n.markTextLoaded("it");
