// text/de/pentomino.js
// Rules and history texts of pentomino (de). Loaded by pentomino-rules.html and pentomino-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.de, {
    pt_rules_title: "Legepuzzle – Regeln",
    pt_rules_intro: "Fülle ein Rechteck mit Teilen aus fünf Quadraten.",
    pt_rules_basics_title: "Die Regeln",
    pt_term_pieces: "Die Teile",
    pt_rules_pieces: "Es gibt genau zwölf Arten, fünf Quadrate Kante an Kante zusammenzusetzen, wenn gedrehte und gespiegelte Formen als gleich zählen. Jedes Teil trägt seinen üblichen Buchstaben – F, I, L, N, P, T, U, V, W, X, Y, Z – und sein eigenes schwarz-weißes Muster.",
    pt_term_lay: "Legen",
    pt_rules_lay: "Wähle ein Teil unter dem Feld. Drehen ↻ und Spiegeln ⇋ ändern, wie es liegt; sein Punkt markiert ein Quadrat. Tippe auf das Feld, wohin der Punkt soll: Passt das Teil, wird es gelegt. Tippe ein gelegtes Teil an, um es wieder aufzunehmen. Ziehen ist nicht nötig. Passt es mit dem Punkt dort nicht, werden die anderen Felder des Teils der Reihe nach auf dieses Feld probiert, in fester Reihenfolge.",
    pt_term_free: "Freies Legen",
    pt_rules_free: "Lege die Teile, bis das Rechteck voll ist – jede Füllung zählt. Leicht: 5 Teile in 5 × 5. Mittel: 8 Teile in 5 × 8. Schwer: alle 12 in 6 × 10, 5 × 12, 4 × 15 oder 3 × 20.",
    pt_term_fixed: "Startteile vorgegeben",
    pt_rules_fixed: "Auf 6 × 10 liegen einige Teile fest (gestrichelte Innenrahmen); die übrigen passen auf genau eine Weise dazu. Leicht: 3 Teile zu legen, Mittel: 5, Schwer: 7.",
    pt_term_pattern: "Muster legen",
    pt_rules_pattern: "Es erscheint eine zufällige Form aus 3 Teilen (Leicht), 4 (Mittel) oder 5 (Schwer), die Kante an Kante zusammenliegen. Die schwarzen Felder sind gesperrt. Lege genau die Teile unter dem Brett so, dass sie die Form ausfüllen. Jede Form ist lösbar, und es gibt keine Zeitgrenze.",
    pt_term_blocks: "Sperrfelder",
    pt_rules_blocks: "Ein Brett 7 × 7 mit neun schwarzen, gesperrten Feldern und ein Satz aus zehn Teilen: je eines aus 1, 2, 3 und 4 Quadraten und sechs aus fünf Quadraten (L, N, P, T, U, Y). Zusammen decken sie genau die 40 freien Felder. Jedes Rätsel hat eine Nummer von 1 bis 99999: Dieselbe Nummer ergibt immer dasselbe Rätsel, du kannst sie also weitergeben. Bleibt das Feld leer, wird eine Nummer gelost. Jedes Rätsel ist lösbar, und es gibt keine Zeitgrenze.",
    pt_term_help: "Tipp",
    pt_rules_help: "Der Tipp markiert, wohin das nächste Teil passt. Versperrt ein gelegtes Teil jeden Weg zum Ziel, nennt er dieses Teil.",
    pt_rules_example_title: "Beispiel",
    pt_rules_example: "Ein gelöstes leichtes Feld: Fünf Teile füllen das Quadrat 5 × 5.",
    pt_history_title: "Geschichte des Legepuzzles",
    pt_history_early_title: "Dudeney und Golomb",
    pt_history_early_p1: "Das früheste bekannte Rätsel mit allen zwölf Teilen steht in Henry Dudeneys Buch The Canterbury Puzzles von 1907. Der Name „Pentomino“ stammt vom Mathematiker Solomon Golomb, der diese Formen ab 1953 beschrieb; bekannt machte sie die Rätselkolumne von Martin Gardner im Scientific American.",
    pt_history_count_title: "Die Lösungen gezählt",
    pt_history_count_p1: "Wie viele Arten gibt es, 6 × 10 zu füllen? C. B. und Jenifer Haselgrove rechneten es 1960 mit dem Computer aus: 2339, gedrehte oder gespiegelte Kopien einer ganzen Lösung nicht mitgezählt. Für 5 × 12 sind es 1010, für 4 × 15 sind es 368 und für 3 × 20 nur 2.",
    pt_history_blocks_title: "Sperrfelder",
    pt_history_blocks_p1: "Rätsel, bei denen einige Felder eines Bretts gesperrt sind und der Rest mit Teilen aus Quadraten gefüllt wird, gehen auf die Pentomino-Aufgaben des 20. Jahrhunderts zurück: 1958 ließ Dana Scott einen Computer alle Arten finden, ein Brett 8 × 8 mit den zwölf Pentominos um ein Loch von 2 × 2 in der Mitte zu füllen. Die Variante hier hat ein eigenes Brett 7 × 7, einen eigenen Satz aus zehn Teilen und eine Rätselnummer, die bestimmt, welche neun Felder gesperrt sind."
});
I18n.markTextLoaded("de");
