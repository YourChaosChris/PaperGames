// text/de/rings.js
// Rules and history texts of rings (de). Loaded by rings-rules.html and rings-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.de, {
    rg_rules_title: "Ringe drehen – Regeln",
    rg_rules_intro: "Drehe die Ringe, bis jeder Strahl nur eine Form zeigt.",
    rg_rules_basics_title: "Die Regeln",
    rg_term_rings: "Die Ringe",
    rg_rules_rings: "Drei bis fünf Ringe liegen ineinander, von innen nach außen nummeriert. Jeder Ring hat 8 Felder mit je einer Form: Kreis, Ring, Dreieck, Quadrat, Stern, Raute, Kreuz oder Mondsichel. Gefüllte und offene Formen lassen sich ohne Farbe unterscheiden.",
    rg_term_turn: "Drehen",
    rg_rules_turn: "Unter dem Bild hat jeder Ring zwei Knöpfe: ↺ dreht ihn um ein Feld nach links (gegen den Uhrzeigersinn), ↻ um ein Feld nach rechts (im Uhrzeigersinn). Der Ring springt sofort an seinen neuen Platz.",
    rg_term_goal: "Ziel",
    rg_rules_goal: "Gestrichelte Linien teilen das Bild in 8 Strahlen von der Mitte nach außen. Gelöst ist das Rätsel, wenn jeder Strahl auf allen Ringen dieselbe Form zeigt. Verschiedene Strahlen dürfen verschiedene Formen zeigen.",
    rg_term_coupled: "Gekoppelte Ringe",
    rg_rules_coupled: "Auf Schwer sind die Ringe gekoppelt: Wer einen Ring dreht, dreht den nächsten Ring nach außen um ein Feld in dieselbe Richtung mit. Der äußerste Ring dreht sich allein.",
    rg_term_levels: "Stufen",
    rg_rules_levels: "Leicht: 3 Ringe mit 4 Formenarten, 3 bis 5 Züge. Mittel: 4 Ringe mit 6 Arten, 5 bis 8 Züge. Schwer: 5 gekoppelte Ringe mit 8 Arten, 7 bis 11 Züge. Der Computer berechnet für jedes Rätsel die Mindestzahl der Züge; sie steht von Anfang an da.",
    rg_term_help: "Tipp",
    rg_rules_help: "„Tipp“ rahmt den Knopf eines Zugs ein, der dich der Lösung einen Schritt näher bringt. „Rückgängig“ nimmt den letzten Zug zurück; das zählt als Zug.",
    rg_rules_example_title: "Beispiel",
    rg_rules_example: "Ring 2 ist Ring 1 um ein Feld voraus. Ein Zug von Ring 2 nach links bringt auf jeden Strahl dieselbe Form.",
    rg_history_title: "Geschichte von Ringe drehen",
    rg_history_disk_title: "Albertis Chiffrierscheibe",
    rg_history_disk_p1: "1467 beschrieb der italienische Gelehrte Leon Battista Alberti in seiner Schrift über Geheimschriften eine Scheibe aus zwei Ringen, die ein Stift zusammenhält: einen festen äußeren Ring mit Buchstaben und einen drehbaren inneren Ring mit anderen Zeichen. Durch Drehen des inneren Rings bekam jeder Buchstabe ein anderes Zeichen. Sie gilt als erstes Beispiel einer Verschlüsselung mit mehreren Alphabeten.",
    rg_history_game_title: "Ringe als Rätsel",
    rg_history_game_p1: "Rätsel, bei denen Ringe oder Scheiben mit Bildern gedreht werden, bis alles zusammenpasst, gibt es heute in vielen Formen, als Spielzeug und in Rätselheften. Die Version hier – mit bis zu fünf Ringen und auf Schwer mit Ringen, die ihren Nachbarn mitdrehen – ist für PaperGames gemacht. Der Computer prüft jedes Rätsel und zählt die Mindestzahl der Züge.",
    rings_sum_goal: "Drehe die Ringe, bis jeder Strahl nur eine Form zeigt.",
    rings_sum_step1: "Jeder Ring hat zwei Knöpfe: ein Feld nach links oder rechts.",
    rings_sum_step2: "Ein Strahl ist ein Stück zwischen zwei gestrichelten Linien.",
    rings_sum_step3: "Bei Schwer dreht ein Ring den nächsten außen mit.",
    rings_sum_end: "Gelöst, wenn auf jedem Strahl alle Ringe dieselbe Form zeigen.",
    rings_pic_turn: "Eine Drehung des äußeren Rings nach rechts löst es.",
});
I18n.markTextLoaded("de");
