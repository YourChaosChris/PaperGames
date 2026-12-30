// text/pl/rings.js
// Rules and history texts of rings (pl). Loaded by rings-rules.html and rings-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.pl, {
    rg_rules_title: "Obracanie pierścieni – zasady",
    rg_rules_intro: "Obracaj pierścienie, aż każdy promień pokaże tylko jeden kształt.",
    rg_rules_basics_title: "Zasady",
    rg_term_rings: "Pierścienie",
    rg_rules_rings: "Od trzech do pięciu pierścieni leży jeden w drugim, ponumerowane od środka na zewnątrz. Każdy pierścień ma 8 pól, na każdym kształt: koło, pierścień, trójkąt, kwadrat, gwiazda, romb, krzyż albo sierp księżyca. Kształty pełne i puste można odróżnić bez kolorów.",
    rg_term_turn: "Obracanie",
    rg_rules_turn: "Pod rysunkiem każdy pierścień ma dwa przyciski: ↺ obraca go o jedno pole w lewo (przeciwnie do ruchu wskazówek zegara), ↻ o jedno pole w prawo (zgodnie z ruchem wskazówek). Pierścień od razu przeskakuje na nowe miejsce.",
    rg_term_goal: "Cel",
    rg_rules_goal: "Przerywane linie dzielą rysunek na 8 promieni od środka na zewnątrz. Łamigłówka jest rozwiązana, gdy każdy promień pokazuje ten sam kształt na wszystkich pierścieniach. Różne promienie mogą pokazywać różne kształty.",
    rg_term_coupled: "Sprzężone pierścienie",
    rg_rules_coupled: "Na poziomie trudnym pierścienie są sprzężone: obrót pierścienia obraca też następny pierścień na zewnątrz o jedno pole w tę samą stronę. Najbardziej zewnętrzny pierścień obraca się sam.",
    rg_term_levels: "Poziomy",
    rg_rules_levels: "Łatwy: 3 pierścienie z 4 rodzajami kształtów, od 3 do 5 ruchów. Średni: 4 pierścienie z 6 rodzajami, od 5 do 8 ruchów. Trudny: 5 sprzężonych pierścieni z 8 rodzajami, od 7 do 11 ruchów. Komputer oblicza najmniejszą liczbę ruchów dla każdej łamigłówki; jest ona widoczna od początku.",
    rg_term_help: "Podpowiedź",
    rg_rules_help: "„Podpowiedź” obramowuje przycisk ruchu, który przybliża cię o krok do rozwiązania. „Cofnij” wycofuje ostatni ruch; liczy się to jako ruch.",
    rg_rules_example_title: "Przykład",
    rg_rules_example: "Pierścień 2 wyprzedza pierścień 1 o jedno pole. Jeden obrót pierścienia 2 w lewo daje ten sam kształt na każdym promieniu.",
    rg_history_title: "Historia gry Obracanie pierścieni",
    rg_history_disk_title: "Tarcza szyfrująca Albertiego",
    rg_history_disk_p1: "W 1467 roku włoski uczony Leon Battista Alberti opisał w traktacie o szyfrach tarczę z dwóch pierścieni połączonych sworzniem: stały pierścień zewnętrzny z literami i obrotowy pierścień wewnętrzny z innymi znakami. Obracając pierścień wewnętrzny, przypisywało się każdej literze inny znak. Uważa się ją za pierwszy przykład szyfru z wieloma alfabetami.",
    rg_history_game_title: "Pierścienie jako łamigłówka",
    rg_history_game_p1: "Łamigłówki, w których obraca się pierścienie lub tarcze z obrazkami, aż wszystko do siebie pasuje, istnieją dziś w wielu postaciach, jako zabawki i w książkach z zagadkami. Wersja tutaj - z najwyżej pięcioma pierścieniami i, na poziomie trudnym, pierścieniami obracającymi sąsiada - powstała dla PaperGames. Komputer sprawdza każdą łamigłówkę i liczy najmniejszą liczbę ruchów.",
  rings_sum_goal: "Obracaj pierścienie, aż każdy promień pokaże jeden kształt.",
  rings_sum_step1: "Każdy pierścień ma dwa przyciski: jedno pole w lewo lub w prawo.",
  rings_sum_step2: "Promień to jeden wycinek między dwoma liniami przerywanymi.",
  rings_sum_step3: "Na poziomie trudnym pierścień obraca także kolejny na zewnątrz.",
  rings_sum_end: "Rozwiązane, gdy każdy promień pokazuje ten sam kształt na każdym pierścieniu.",
  rings_pic_turn: "Jeden obrót zewnętrznego pierścienia w prawo to rozwiązuje."
});
I18n.markTextLoaded("pl");
