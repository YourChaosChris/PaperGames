// text/de/animalchess.js
// Rules and history texts of animalchess (de). Loaded by animalchess-rules.html and animalchess-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.de, {
    animalchess_rules_title: "Tierschach: Regeln",
    animalchess_rules_intro: "So spielt PaperGames Tierschach (Dou Shou Qi).",
    animalchess_rules_basics_title: "Die Grundidee",
    animalchess_term_board: "Das Brett",
    animalchess_rules_board: "Das Brett hat 7 Spalten und 9 Reihen. In der Mitte liegen zwei Flüsse aus 2 mal 3 Feldern. In der Mitte jeder Grundreihe liegt eine Höhle (ein kleines Haus), darum drei Fallen (durchkreuzte Kreise).",
    animalchess_term_animals: "Die Tiere",
    animalchess_rules_animals: "Jede Seite hat acht Tiere, vom schwächsten zum stärksten: 1 Ratte, 2 Katze, 3 Hund, 4 Wolf, 5 Leopard, 6 Tiger, 7 Löwe, 8 Elefant. Weiß hat weiße Scheiben, Schwarz schwarze. Die Zahl auf jedem Stein ist sein Rang. Weiß beginnt.",
    animalchess_term_move: "Ziehen",
    animalchess_rules_move: "Wer am Zug ist, zieht ein Tier ein Feld waagerecht oder senkrecht, nie schräg. Kein Tier darf in die eigene Höhle.",
    animalchess_term_capture: "Schlagen",
    animalchess_rules_capture: "Zieh auf ein fremdes Tier mit gleichem oder niedrigerem Rang, um es zu schlagen. Die Ratte darf auch den Elefanten schlagen, und der Elefant darf die Ratte schlagen.",
    animalchess_term_water: "Wasser",
    animalchess_rules_water: "Nur die Ratte darf ins Wasser. Zwischen Wasser und Land wird nicht geschlagen: Eine Ratte im Wasser schlägt nur eine Ratte im Wasser, und kein Tier an Land schlägt eine Ratte im Wasser.",
    animalchess_term_jump: "Springen",
    animalchess_rules_jump: "Löwe und Tiger springen gerade über einen Fluss, waagerecht oder senkrecht, und dürfen dort, wo sie landen, ein Tier mit gleichem oder niedrigerem Rang schlagen. Schwimmt eine Ratte (egal welcher Seite) im Weg, ist der Sprung nicht möglich.",
    animalchess_term_trap: "Fallen",
    animalchess_rules_trap: "Ein Tier, das in einer Falle der anderen Seite steht, hat keine Stärke: Jedes Tier dieser Seite darf es schlagen. Die eigenen Fallen schaden deinen Tieren nicht.",
    animalchess_rules_end_title: "Wie eine Partie endet",
    animalchess_term_win: "Gewinnen",
    animalchess_rules_win: "Du gewinnst, wenn du ein Tier in die Höhle der anderen Seite ziehst oder alle ihre Tiere schlägst. Aufgeben ist jederzeit möglich.",
    animalchess_term_draw: "Unentschieden",
    animalchess_rules_draw: "Unentschieden ist es, wenn jemand nicht ziehen kann, wenn dieselbe Stellung mit derselben Seite am Zug zum dritten Mal entsteht oder wenn beide Seiten je 50 Züge ohne Schlagen gemacht haben. Die letzten beiden sind PaperGames-Regeln gegen endloses Hin und Her.",
    animalchess_rules_versions_title: "Welche Fassung hier gespielt wird",
    animalchess_rules_versions: "Es gibt viele Fassungen dieses Spiels. Manche vertauschen Hund und Wolf, manche spiegeln die Aufstellung, manche verbieten dem Elefanten, die Ratte zu schlagen, oder lassen eine Ratte aus dem Wasser an Land schlagen, und bei manchen verliert, wer nicht ziehen kann. PaperGames spielt die oben beschriebene Fassung.",
    animalchess_rules_sources_title: "Quellen",
    animalchess_history_title: "Die Geschichte des Tierschachs",
    animalchess_history_origins_title: "Aus China",
    animalchess_history_origins_p1: "Dou Shou Qi heißt ungefähr „Spiel der kämpfenden Tiere“. Es ist in China ein bekanntes Kinder- und Familienspiel. Man nennt es auch Dschungelschach oder Tierschach.",
    animalchess_history_age_title: "Wie alt ist es?",
    animalchess_history_age_p1: "Sicher weiß das niemand. Oft heißt es, es stamme aus der Zeit um 1900. Manche vermuten, dass es aus älteren chinesischen Brettspielen entstanden ist, belegen lässt sich das nicht.",
    animalchess_history_modern_title: "Bei PaperGames",
    animalchess_history_modern_p1: "PaperGames zeichnet eigene Tiere in Schwarz-Weiß, damit man das Spiel auf E-Ink lesen kann, und schreibt den Rang auf jeden Stein.",
    animalchess_rules_sources: "Wikipedia, \"Jungle (board game)\": https://en.wikipedia.org/wiki/Jungle_(board_game) · Leiden University, \"Dou Shou Qi\": https://liacs.leidenuniv.nl/~visjk/doushouqi/about.html"
});
I18n.markTextLoaded("de");
