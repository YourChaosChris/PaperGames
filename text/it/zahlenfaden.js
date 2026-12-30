// text/it/zahlenfaden.js
// Rules and history texts of zahlenfaden (it). Loaded by zahlenfaden-rules.html and zahlenfaden-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.it, {
    zf_rules_title: "Regole di Filo dei numeri",
    zf_rules_intro: "Una griglia quadrata con alcune caselle numerate. Traccia un'unica linea che la percorra tutta.",
    zf_rules_basics_title: "Le regole",
    zf_term_line: "La linea",
    zf_rules_line: "La linea parte da 1 e va di casella in casella: su, giù, sinistra o destra, mai in diagonale. Tocca una casella accanto all'estremità oppure disegna con il dito a partire dall'estremità.",
    zf_term_numbers: "I numeri",
    zf_rules_numbers: "La linea deve passare per i numeri in ordine: 1, 2, 3 e così via. Finisce sul numero più alto.",
    zf_term_cut: "Tornare indietro",
    zf_rules_cut: "Tocca una casella della linea per accorciarla fin lì. «Annulla» ritira l'ultimo tocco o tratto.",
    zf_term_goal: "Lo scopo",
    zf_rules_goal: "L'enigma è risolto quando la linea ha visitato ogni casella esattamente una volta. Ogni enigma ha una sola soluzione.",
    zf_term_sizes: "Misure",
    zf_rules_sizes: "5 x 5, 6 x 6, 7 x 7 e 8 x 8 caselle. I nuovi enigmi nascono sul dispositivo; non c'è limite di tempo.",
    zf_term_help: "Suggerimento",
    zf_rules_help: "Il suggerimento segna la casella successiva. Se la linea è sbagliata, segna l'ultima casella ancora giusta.",
    zf_history_title: "Storia di Filo dei numeri",
    zf_history_old_title: "Passare per ogni casella",
    zf_history_old_p1: "Gli enigmi che chiedono di percorrere tutte le caselle di una scacchiera risalgono al giro del cavallo negli scacchi, studiato da più di mille anni. I matematici chiamano cammino hamiltoniano un percorso che visita ogni punto esattamente una volta, dal matematico irlandese William Rowan Hamilton e dal suo gioco di viaggio del 1857.",
    zf_history_path_title: "Numeri lungo il percorso",
    zf_history_path_p1: "Negli anni 2000 riviste e giornali hanno pubblicato molte griglie in cui numeri consecutivi formano un percorso. Negli ultimi anni è diventata popolare in rete una variante con pochi numeri, in cui si traccia la linea.",
    zf_history_here_title: "Questa versione",
    zf_history_here_p1: "Filo dei numeri è la nostra versione, con enigmi propri creati sul dispositivo da un valore casuale. Non ci sono muri, orologi né serie giornaliere, e le pagine sono disegnate per schermi e-ink.",
    zf_history_here_p1_store: "Filo dei numeri è la nostra versione, con enigmi propri creati sul dispositivo da un valore casuale..",
  zahlenfaden_sum_goal: "Disegna una linea attraverso ogni casella.",
  zahlenfaden_sum_step1: "Parti da 1 e tocca la casella vicino alla fine della linea.",
  zahlenfaden_sum_step2: "Sopra, sotto, sinistra o destra, mai in diagonale.",
  zahlenfaden_sum_step3: "Prosegui con i numeri in ordine: 1, 2, 3.",
  zahlenfaden_pic_start: "La linea parte da 1.",
  zahlenfaden_sum_end: "Vinto quando la linea ha visitato ogni casella una volta e finisce al numero più alto.",
  zahlenfaden_pic_solved: "Tutte e nove le caselle, nell'ordine giusto."
});
I18n.markTextLoaded("it");
