// text/de/rechengitter.js
// Rules and history texts of rechengitter (de). Loaded by rechengitter-rules.html and rechengitter-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.de, {
    mc_rules_title: "Rechengitter – Regeln",
    mc_rules_intro: "Setze die Zahlen 1 bis 9 so ein, dass jede Rechnung aufgeht.",
    mc_rules_basics_title: "Die Regeln",
    mc_term_grid: "Das Gitter",
    mc_rules_grid: "Neun Kästchen in drei Zeilen und drei Spalten, zwischen benachbarten Kästchen ein Rechenzeichen (+, −, ×, :) und am Ende jeder Zeile und unter jeder Spalte das Ergebnis. Jede Zahl von 1 bis 9 kommt in genau ein Kästchen. Einige Zahlen sind vorgegeben.",
    mc_term_order: "Von links nach rechts",
    mc_rules_order: "Eine Zeile wird von links nach rechts gerechnet, eine Spalte von oben nach unten – ein Schritt nach dem anderen, ohne Punkt vor Strich: 3 + 4 × 2 ergibt 7 × 2 = 14, nicht 11. Manche Schulfassungen dieses Rätsels rechnen mit Punkt vor Strich; hier gilt immer von links nach rechts.",
    mc_term_whole: "Ganze Zahlen",
    mc_rules_whole: "Jedes Zwischenergebnis und jedes Ergebnis ist eine ganze Zahl größer als 0; eine Division geht also immer auf.",
    mc_term_levels: "Stufen",
    mc_rules_levels: "Leicht: nur + und −, 4 Zahlen vorgegeben. Mittel: auch ×, 3 vorgegeben. Schwer: alle vier Rechenzeichen mit mindestens einem :, 2 vorgegeben. Jedes Rätsel hat genau eine Lösung und ist ohne Raten lösbar.",
    mc_term_help: "Spielen",
    mc_rules_help: "Tippe auf ein leeres Kästchen, dann auf eine Zahl unter dem Feld; tippe dieselbe Zahl noch einmal oder auf Löschen, um das Kästchen zu leeren. Eine Zahl, die schon in einem anderen Kästchen steht, wandert hierher. Ist eine Zeile oder Spalte voll, zeigt ein Haken oder ein Kreuz, ob sie aufgeht. Der Tipp-Knopf markiert zuerst eine falsche Zahl, sonst füllt er ein Kästchen aus, das sich jetzt erschließen lässt.",
    mc_rules_example_title: "Beispiel",
    mc_rules_example: "Ein gelöstes Rechengitter. Mittlere Zeile: 9 − 1 = 8, dann 8 × 3 = 24 – von links nach rechts gerechnet, nicht 9 − 3 = 6.",
    mc_history_title: "Geschichte des Rechengitters",
    mc_history_magic_title: "Das magische Quadrat",
    mc_history_magic_p1: "Das bekannteste Zahlenrätsel mit den Zahlen 1 bis 9 in einem 3 × 3-Gitter ist das magische Quadrat, in dem jede Zeile, Spalte und Diagonale 15 ergibt. In China heißt es Lo Shu (Luoshu) und ist mit einer Legende um eine Schildkröte verbunden. Wie alt es wirklich ist, bleibt unklar: Die Angaben in den Quellen liegen weit auseinander.",
    mc_history_today_title: "Rechnungen in Zeilen und Spalten",
    mc_history_today_p1: "Das Rechengitter behält das 3 × 3-Gitter mit den Zahlen 1 bis 9, verlangt aber in jeder Zeile und Spalte eine andere Rechnung. Rätsel dieser Art stehen in Schulheften und Rätselsammlungen, teils mit Punkt vor Strich. Wo diese Form zuerst erschien, konnte PaperGames nicht herausfinden; der Name Rechengitter beschreibt einfach, was man sieht.",
    rechengitter_sum_goal: "Setz die Zahlen 1 bis 9 so ein, dass alle Ergebnisse stimmen.",
    rechengitter_sum_step1: "Jede Zahl kommt genau einmal vor.",
    rechengitter_sum_step2: "Rechne Zeilen von links nach rechts, Spalten von oben nach unten.",
    rechengitter_sum_step3: "Tippe ein Kästchen an, dann eine Zahl.",
    rechengitter_pic_row: "Schritt für Schritt: 3 + 4 ist 7, dann 7 × 2.",
    rechengitter_pic_start: "Einige Zahlen sind vorgegeben.",
    rechengitter_sum_end: "Gelöst, wenn jede Zeile und Spalte stimmt.",
    rechengitter_pic_done: "Alle Ergebnisse stimmen.",
});
I18n.markTextLoaded("de");
