// text/de/zahlenschloss.js
// Rules and history texts of zahlenschloss (de). Loaded by zahlenschloss-rules.html and zahlenschloss-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.de, {
    zahlenschloss_rules_title: "Regeln von Zahlenschloss",
    zahlenschloss_rules_intro: "Ein Schloss geht mit einem geheimen Code auf. Einige Zahlen verraten, wie nah sie dem Code sind. Du musst nicht raten: Alles, was du brauchst, folgt aus den Hinweisen.",
    zahlenschloss_rules_basics_title: "Die Regeln",
    zahlenschloss_term_code: "Der Code",
    zahlenschloss_rules_code: "Der Code hat drei Ziffern (Leicht und Mittel) oder vier Ziffern (Schwer). Keine Ziffer kommt zweimal vor, und der Code darf mit 0 beginnen.",
    zahlenschloss_term_clues: "Die Hinweise",
    zahlenschloss_rules_clues: "Jeder Hinweis ist eine Zahl mit so vielen Ziffern wie der Code, dazu ein Satz: wie viele ihrer Ziffern an der richtigen Stelle im Code stehen und wie viele im Code vorkommen, aber an einer anderen Stelle. „Keine Ziffer ist richtig“ heißt: Keine ihrer Ziffern kommt im Code vor. Jedes Rätsel hat genau eine Lösung, und du brauchst jeden Hinweis dafür.",
    zahlenschloss_term_notes: "Notizen",
    zahlenschloss_rules_notes: "Tippe eine Ziffer in einem Hinweis an, um sie durchzustreichen, zum Beispiel wenn du weißt, dass sie nicht im Code ist; noch einmal tippen holt sie zurück. „Rückgängig“ nimmt deine letzte Notiz zurück. Notizen sind nur für dich und zählen nie.",
    zahlenschloss_term_enter: "Das Schloss öffnen",
    zahlenschloss_rules_enter: "Tippe den Code mit den Zifferntasten in die leeren Felder und dann auf „Aufschließen“. Ein falscher Code zählt als Fehler, du kannst aber sofort weiterprobieren. Der Tipp-Knopf nennt einen Schluss aus einem oder zwei Hinweisen. „Lösung zeigen“ setzt nach einer Rückfrage den Code in die Felder; das Rätsel zählt dann als aufgegeben.",
    zahlenschloss_term_levels: "Stufen",
    zahlenschloss_rules_levels: "Leicht hat drei Ziffern und immer einen Hinweis ohne richtige Ziffer. Mittel hat drei Ziffern, und jeder Hinweis hat mindestens eine richtige Ziffer. Schwer hat vier Ziffern. Jedes Rätsel hat eine Nummer; dieselbe Nummer ist immer dasselbe Rätsel.",
    zahlenschloss_history_title: "Die Geschichte von Zahlenschloss",
    zahlenschloss_history_origins_title: "Richtige Stelle, falsche Stelle",
    zahlenschloss_history_origins_p1: "Die Idee, richtige Ziffern an der richtigen Stelle von richtigen Ziffern an der falschen Stelle zu unterscheiden, stammt aus einem alten Spiel mit Papier und Bleistift, oft „Bulls and Cows“ genannt. Einer denkt sich eine Zahl mit verschiedenen Ziffern aus, der andere rät und bekommt nach jedem Versuch diese Antwort. Das Spiel ist vielleicht hundert Jahre alt; um 1970 wurde es eines der ersten Spiele auf Universitätsrechnern.",
    zahlenschloss_history_puzzle_title: "Ein Rätsel mit festen Hinweisen",
    zahlenschloss_history_puzzle_p1: "Später wurde aus dem Ratespiel ein Rätsel: Alle Antworten stehen von Anfang an da, und der Code muss aus ihnen erschlossen werden. Solche Schloss-Rätsel mit fünf Hinweisen verbreiteten sich in den 2010er Jahren stark im Internet und stehen heute in Rätselheften und Schulbüchern. Die Idee gehört niemandem.",
    zahlenschloss_history_here_title: "Zahlenschloss hier",
    zahlenschloss_history_here_p1: "Eine Spielerin hat die Idee geschickt. PaperGames macht eigene Rätsel: Ein Rechner probiert jeden möglichen Code durch, behält nur Rätsel mit genau einer Lösung und streicht jeden Hinweis, der nicht nötig ist.",
    zahlenschloss_sum_goal: "Finde den geheimen Code.",
    zahlenschloss_sum_step1: "Lies die Hinweise: Wie viele Ziffern stimmen, und stehen sie richtig?",
    zahlenschloss_sum_step2: "Keine Ziffer kommt im Code zweimal vor.",
    zahlenschloss_sum_step3: "Tippe den Code ein und dann auf Aufschließen.",
    zahlenschloss_pic_clue: "Der Hinweis 471 sagt: Eine Ziffer steht richtig, eine kommt woanders vor.",
    zahlenschloss_sum_end: "Mit dem richtigen Code geht das Schloss auf. Ein falscher zählt als Fehler, du darfst weiter.",
    zahlenschloss_pic_open: "427: Die 4 stimmte, die 7 gehört woandershin, die 1 kommt nicht vor.",
});
I18n.markTextLoaded("de");
