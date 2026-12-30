// text/de/poch.js
// Rules and history texts of poch (de). Loaded by poch-rules.html and poch-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.de, {
    poch_rules_title: "Poch Regeln",
    poch_rules_intro: "Poch ist ein altes Kartenspiel mit 32 Karten und Chips. Jede Runde hat drei Abschnitte: Für bestimmte Karten werden Mulden ausgezahlt, die Spieler setzen auf ihren besten Satz gleicher Karten, und zuletzt spielen alle ihre Karten in Reihen aus. Nach sechs Runden gewinnt, wer die meisten Chips hat.",
    poch_rules_basics_title: "Die Regeln",
    poch_term_pools: "Die Mulden",
    poch_rules_pools: "Das Brett hat neun Mulden: Ass, König, Dame, Bube, Zehn, Hochzeit (König und Dame), Sequenz (7, 8 und 9), Poch und die Mittelmulde. Vor jeder Runde legt jeder Spieler einen Chip in jede Mulde, das sind 9 Chips. Alle Karten werden bis auf eine verteilt, die aufgedeckt liegt: Ihre Farbe ist die Zahlfarbe.",
    poch_term_first: "Abschnitt 1: Auszahlen",
    poch_rules_first: "Wer Ass, König, Dame, Bube oder Zehn der Zahlfarbe hält, nimmt die Chips aus der jeweiligen Mulde. König und Dame der Zahlfarbe zusammen gewinnen auch die Hochzeit-Mulde, 7, 8 und 9 der Zahlfarbe zusammen die Sequenz-Mulde. Eine Mulde, die niemand gewinnt, weil niemand die Karte hält oder sie aufgedeckt liegt, bleibt für die nächste Runde stehen und wächst.",
    poch_term_pochen: "Abschnitt 2: Pochen",
    poch_rules_pochen: "Mitmachen dürfen nur Spieler mit zwei, drei oder vier Karten gleichen Werts, und zwar mit ihrem besten Satz. Der erste Spieler links vom Geber passt oder setzt 1; danach geht man mit, erhöht um 1 (insgesamt bis 4) oder steigt aus. Wer einen Einsatz nicht bezahlen kann, kann nur aussteigen. Vier gleiche schlagen drei, drei schlagen ein Paar; ein höherer Wert schlägt einen niedrigeren; dasselbe Paar mit einer Karte der Zahlfarbe schlägt eines ohne. Der beste Satz gewinnt die Poch-Mulde und alle Einsätze. Passen alle, bleibt die Poch-Mulde stehen; ein einzelner Spieler mit einem Satz bekommt sie sofort.",
    poch_term_play: "Abschnitt 3: Ausspielen",
    poch_rules_play: "Der Gewinner des Pochens (oder der Spieler links vom Geber) spielt eine beliebige Karte aus. Die nächsthöhere Karte derselben Farbe muss, wer sie hat, spielen, dann die nächste, bis zum Ass. Fehlt die nächste Karte – schon gespielt oder die aufgedeckte –, spielt der zuletzt Spielende wieder aus. Wer zuerst seine letzte Karte spielt, gewinnt die Mittelmulde und von jedem anderen Spieler einen Chip für jede Karte, die er noch hat.",
    poch_term_end: "Das Spielende",
    poch_rules_end: "Ein Spiel hat sechs Runden; es endet früher, wenn jemand die 9 Chips für eine Runde nicht bezahlen kann. Wer die meisten Chips hat, gewinnt. Chips sind im Spiel nur Punkte; es geht um kein Geld.",
    poch_term_computer: "Der Computer",
    poch_rules_computer: "Leicht passt meist und spielt irgendeine Karte aus. Mittel erhöht mit Drilling, Vierling oder einem hohen Paar und spielt eine Karte aus, auf die niemand folgen kann. Schwer zählt zusätzlich, wie viele Spieler noch im Einsatz sind, und plant die Reihen aus den eigenen Karten. Die Tipp-Taste schlägt vor, was Schwer tun würde.",
    poch_history_title: "Die Geschichte von Poch",
    poch_history_origins_title: "Ein sehr altes Spiel",
    poch_history_origins_p1: "Poch ist mindestens fünfhundert Jahre alt und wird erstmals im 15. Jahrhundert erwähnt. In Deutschland hieß es Pochen oder Pochspiel, in Frankreich La Poque, gespielt mit einem besonderen Brett für die Chips. Poch zählt zu den Vorläufern des Pokers, und ähnliche Spiele mit einem Chipbrett werden in vielen Ländern bis heute gespielt.",
    poch_history_here_title: "Poch hier",
    poch_history_here_p1: "PaperGames macht aus Poch ein Spiel für eine Person gegen einen bis drei Computer. Es hat ein eigenes Brett mit neun Mulden und eigene Formulierungen, dauert sechs Runden und braucht kein Geld, und die Computer warten zwischen ihren Zügen.",
    poch_sum_goal: "Habe nach sechs Runden die meisten Chips.",
    poch_sum_step1: "Teil 1: Hohe Karten der Zahlfarbe gewinnen ihr Feld.",
    poch_sum_step2: "Teil 2: Mit gleichen Karten setzt du, gehst mit oder passt.",
    poch_sum_step3: "Teil 3: Die Karten werden in einer Folge derselben Farbe ausgespielt.",
    poch_pic_pay: "Herz zahlt: König und Dame nehmen ihre Felder und die Hochzeit.",
    poch_pic_sets: "Vier schlagen drei, drei schlagen ein Paar.",
    poch_pic_run: "Nach der 7 kommt die 8, dann die 9, bis zum Ass.",
    poch_sum_end: "Wer zuerst alle Karten los ist, bekommt die Mitte.",
});
I18n.markTextLoaded("de");
