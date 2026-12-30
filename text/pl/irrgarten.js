// text/pl/irrgarten.js
// Rules and history texts of irrgarten (pl). Loaded by irrgarten-rules.html and irrgarten-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.pl, {
    ig_rules_title: "Zasady labiryntu",
    ig_rules_intro: "Kwadratowy labirynt z pól i ścian. Znajdź drogę od startu do celu.",
    ig_rules_basics_title: "Zasady",
    ig_term_move: "Chodzenie",
    ig_rules_move: "Zaczynasz na polu z kółkiem; celem jest chorągiewka. Oba mogą być wszędzie, na brzegu albo w środku. Stuknij pole obok siebie, aby na nie wejść, albo pole dalej w prostym, otwartym korytarzu, aby od razu tam przejść. Twoja droga pojawia się jako gruba linia.",
    ig_term_draw: "Rysowanie palcem",
    ig_rules_draw: "W ustawieniach możesz wybrać „Rysowanie palcem”: przesuwaj palec korytarzami, a koło będzie podążać od pola do pola. Dotykanie też działa.",
    ig_term_walls: "Ściany i cofanie",
    ig_rules_walls: "Nie można przechodzić przez ściany; krótki komunikat ci o tym powie. Powrót na pole, z którego przyszedłeś, usuwa je z drogi. Dotknij dowolnego pola na swojej drodze, by do niego wrócić.",
    ig_term_goal: "Cel",
    ig_rules_goal: "Ze startu wychodzą dwie lub trzy drogi, ale tylko jedna prowadzi do chorągiewki; pozostałe kończą się ślepymi zaułkami. Gdy dotrzesz do chorągiewki, labirynt jest rozwiązany. Każdy labirynt ma dokładnie jedną drogę od startu do celu.",
    ig_term_levels: "Poziomy",
    ig_rules_levels: "Łatwy (dla dzieci): 6 x 6 pól z długimi korytarzami i niewieloma rozgałęzieniami. Średni: 10 x 10. Trudny: 15 x 15. Bardzo trudny: 20 x 20. Im wyższy poziom, tym więcej rozgałęzień. Każdy poziom ma pięć labiryntów dla każdego rodzaju gry, jeden po drugim; każdy jest tworzony przez program ze stałej liczby, więc zawsze jest taki sam.",
    ig_term_help: "Wstecz i wskazówka",
    ig_rules_help: "„Wstecz” cofa o jedno pole. „Wskazówka” oznacza przerywanymi kółkami trzy kolejne pola właściwej drogi, także z ślepego zaułka.",
    ig_term_multi: "Kilka postaci",
    ig_rules_multi: "W ustawieniach możesz wybrać „Kilka postaci”: dwie lub trzy postacie startują w różnych miejscach, każda z własnym celem – dziecko (pełne kółko) do szkoły (puste kółko), pies (pełny kwadrat) do budy (pusty kwadrat), kot (pełny trójkąt) do koszyka (pusty trójkąt). Stuknij postać lub jej przycisk pod labiryntem, aby ją wybrać; wybrana ma pierścień. Każda postać ma dokładnie jedną drogę do swojego celu. Labirynt jest rozwiązany, gdy wszystkie dotrą na miejsce.",
    ig_history_title: "Historia labiryntów",
    ig_history_old_title: "Bardzo stare wzory",
    ig_history_old_p1: "Kręte wzory prowadzące do środka można znaleźć na kamieniach, monetach i podłogach wielu dawnych kultur. Wiele ma tylko jedną drogę bez wyboru; zagadki ze ślepymi zaułkami pojawiły się później.",
    ig_history_puzzle_title: "Żywopłoty i książki z zagadkami",
    ig_history_puzzle_p1: "Od XVI wieku sadzono w ogrodach labirynty z żywopłotów, w których goście mogli zabłądzić. W XIX i XX wieku labirynty na papierze stały się częścią czasopism dla dzieci i książek z zagadkami. Matematycy opisują je jako grafy, a programy mogą tworzyć nowe bez końca.",
    ig_history_here_title: "Ta wersja",
    ig_history_here_p1: "Każdy labirynt tworzy tu sam program: przechodzi przez siatkę i usuwa ściany, aż można dotrzeć do każdego pola. Żaden labirynt nie jest skopiowany z książki.",
  irrgarten_sum_goal: "Znajdź drogę do flagi.",
  irrgarten_sum_step1: "Dotknij pola obok siebie.",
  irrgarten_sum_step2: "Przez ściany nie przejdziesz.",
  irrgarten_sum_step3: "Ślepy zaułek? Dotknij wcześniejszego pola swojej drogi.",
  irrgarten_pic_start: "Kropka to ty, flaga to cel.",
  irrgarten_sum_end: "Rozwiązane, gdy dojdziesz do flagi.",
  irrgarten_pic_way: "Jest dokładnie jedna droga."
});
I18n.markTextLoaded("pl");
