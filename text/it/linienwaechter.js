// text/it/linienwaechter.js
// Rules and history texts of linienwaechter (it). Loaded by linienwaechter-rules.html and linienwaechter-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.it, {
    sudoku_rules_basics_title: "L'idea di base",
    sudoku_term_goal: "L'obiettivo",
    sudoku_term_input: "Inserire i numeri",
    sudoku_rules_end_title: "Completare uno schema",
    sudoku_term_win: "Risolto",
    sudoku_term_difficulty: "Difficoltà",
    linienwaechter_rules_title: "Regole di Guardiani di linea",
    linienwaechter_rules_intro: "Una guida rapida su come si gioca a Guardiani di linea su PaperGames, utile se sei arrugginito o stai imparando.",
    linienwaechter_term_board: "Il tabellone",
    linienwaechter_rules_board: "Linee spesse dividono il tabellone quadrato in tante aree quante sono le righe del tabellone.",
    linienwaechter_rules_goal: "Posiziona esattamente un guardiano in ogni area. Ogni rompicapo generato da PaperGames ha esattamente una soluzione.",
    linienwaechter_term_lines: "La regola delle linee",
    linienwaechter_rules_lines: "Un guardiano sorveglia l'intera riga, l'intera colonna e entrambe le diagonali, a qualsiasi distanza. Non possono esserci due guardiani su una linea sorvegliata da uno di essi; di conseguenza, c'è esattamente un guardiano anche in ogni riga e in ogni colonna.",
    linienwaechter_rules_input: "Tocca una casella per metterci un guardiano e toccala di nuovo per toglierlo. Due guardiani che si sorvegliano a vicenda, o due nella stessa area, sono mostrati in bianco su sfondo nero.",
    linienwaechter_rules_difficulty: "Facile usa un tabellone 6x6, Medio 8x8 e Difficile 10x10.",
    linienwaechter_rules_hint: "Il pulsante \"Suggerimento\" evidenzia prima un guardiano che non fa parte della soluzione. Se tutti i tuoi guardiani sono corretti, posiziona il successivo mancante. I suggerimenti sono illimitati; un rompicapo risolto con i suggerimenti conta comunque come vittoria.",
    linienwaechter_rules_win: "Il rompicapo è risolto nel momento in cui ogni area contiene un guardiano e nessun guardiano sorveglia un altro.",
    linienwaechter_history_title: "La storia di Guardiani di linea",
    linienwaechter_history_origins_title: "Dalla scacchiera",
    linienwaechter_history_origins_p1: "L'idea alla base di Guardiani di linea è il problema delle otto regine. Il compositore di scacchi Max Bezzel lo propose nel 1848: posizionare otto regine su una scacchiera in modo che nessuna possa catturarne un'altra. Esistono 92 modi per farlo, e matematici come Carl Friedrich Gauss hanno lavorato al rompicapo.",
    linienwaechter_history_origins_p2: "Una regina si muove lungo righe, colonne e diagonali, esattamente le linee che un guardiano sorveglia qui. I guardiani di questo rompicapo non si muovono mai; devono solo essere posizionati.",
    linienwaechter_history_names_title: "Aree",
    linienwaechter_history_names_p1: "Guardiani di linea aggiunge le aree al vecchio rompicapo: tra i molti modi di posizionare i guardiani, uno solo mette un guardiano in ogni area. Le aree ti dicono da dove cominciare.",
    linienwaechter_history_names_p2: "Ogni rompicapo qui viene creato da zero sul tuo dispositivo: viene scelta una disposizione valida, le aree vengono fatte crescere attorno ad essa e il rompicapo viene conservato solo se un risolutore integrato trova esattamente una soluzione.",
  linienwaechter_sum_goal: "Metti esattamente una guardia in ogni zona.",
  linienwaechter_sum_step1: "Tocca una casella per mettere una guardia, tocca di nuovo per toglierla.",
  linienwaechter_sum_step2: "Una guardia controlla la sua riga, colonna e entrambe le diagonali.",
  linienwaechter_sum_step3: "Nessuna guardia può stare su una linea sorvegliata.",
  linienwaechter_pic_watch: "Le croci mostrano tutte le caselle che questa guardia controlla.",
  linienwaechter_sum_end: "Risolto quando ogni zona ha una guardia e nessuna ne vede un’altra.",
  linienwaechter_pic_solved: "Una tavola risolta: una guardia per zona."
});
I18n.markTextLoaded("it");
