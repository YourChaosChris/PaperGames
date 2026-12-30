// text/pl/klappenkasten.js
// Rules and history texts of klappenkasten (pl). Loaded by klappenkasten-rules.html and klappenkasten-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.pl, {
    kk_rules_title: "Zasady gry Klappenkasten",
    kk_rules_intro: "Rzuć dwiema kośćmi i zamknij ponumerowane klapki, które razem dają wynik.",
    kk_rules_basics_title: "Zasady",
    kk_term_flaps: "Klapki",
    kk_rules_flaps: "Na początku każdej tury otwarte są klapki od 1 do 9. W wariancie z 12 klapkami są to numery od 1 do 12.",
    kk_term_turn: "Tura",
    kk_rules_turn: "Rzuć dwiema kośćmi. Zamknij klapkę z sumą oczek albo kilka otwartych klapek, które razem dają tę sumę – przy 5 i 3 to 8 albo 1 + 7, 2 + 6, 3 + 5, 1 + 2 + 5 lub 1 + 3 + 4. Potem rzucaj znowu.",
    kk_term_one: "Jedna kość",
    kk_rules_one: "Gdy klapka 7 i wszystkie wyższe są zamknięte, możesz rzucać jedną kością zamiast dwóch.",
    kk_term_end: "Koniec tury",
    kk_rules_end: "Jeśli żadna otwarta klapka nie pasuje do wyniku, tura się kończy. Numery wciąż otwartych klapek to twoje punkty za tę turę. Następny gracz zaczyna znowu ze wszystkimi klapkami otwartymi.",
    kk_term_win: "Wygrana",
    kk_rules_win: "Po wybranej liczbie rund wygrywa gracz z najmniejszą sumą punktów; przy równej liczbie jest remis. Kto zamknie wszystkie klapki, zamyka pudełko i od razu wygrywa.",
    kk_term_computer: "Komputer",
    kk_rules_computer: "Najpierw zamyka najwyższe klapki, a jedną kością rzuca, gdy daje to większą szansę, że jakaś klapka pasuje.",
    kk_term_help: "Pomoc",
    kk_rules_help: "„Cofnij” cofa ostatnie zamknięcie. Nie ma limitu czasu.",
    kk_history_title: "Historia gry Klappenkasten",
    kk_history_old_title: "Gra z gospody i ze statku",
    kk_history_old_p1: "„Shut the box”, jak mówi się w krajach anglojęzycznych, to tradycyjna gra w kości: rząd ponumerowanych klapek, dwie kości i trochę rachunków w pamięci. Często łączy się ją z rybakami, marynarzami i gospodami, ale gdzie i kiedy dokładnie powstała, nie jest wiarygodnie udokumentowane. Pudełka z 9 lub 12 klapkami sprzedaje się do dziś, a zasady różnią się nieco w zależności od domu – na przykład tym, kiedy wolno rzucać jedną kością.",
    kk_history_version_title: "Ta wersja",
    kk_history_version_p1: "Klappenkasten używa powszechnych zasad: klapki od 1 do 9 lub od 1 do 12, jedna kość po zamknięciu wysokich klapek i otwarte klapki jako punkty. Nazwa to zwykły niemiecki opis gry; rysunki powstały dla PaperGames.",
  klappenkasten_sum_goal: "Zamknij klapki i miej jak najmniej punktów.",
  klappenkasten_sum_step1: "Rzuć dwoma kośćmi.",
  klappenkasten_sum_step2: "Zamknij klapki, których suma odpowiada rzutowi.",
  klappenkasten_sum_step3: "Następnie rzuć ponownie.",
  klappenkasten_pic_roll: "5 i 3 daje 8.",
  klappenkasten_pic_close: "Możesz zamknąć 1 i 7.",
  klappenkasten_sum_end: "Jeśli nic nie pasuje, otwarte liczby to Twoje punkty. Wygrywa najmniejsza liczba punktów."
});
I18n.markTextLoaded("pl");
