// text/pl/linienwaechter.js
// Rules and history texts of linienwaechter (pl). Loaded by linienwaechter-rules.html and linienwaechter-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.pl, {
    sudoku_rules_basics_title: "Podstawowa idea",
    sudoku_term_goal: "Cel",
    sudoku_term_input: "Wpisywanie liczb",
    sudoku_rules_end_title: "Kończenie łamigłówki",
    sudoku_term_win: "Rozwiązane",
    sudoku_term_difficulty: "Trudność",
    linienwaechter_rules_title: "Zasady gry Strażnicy linii",
    linienwaechter_rules_intro: "Szybki przewodnik po grze Strażnicy linii w serwisie PaperGames – przydatny, jeśli dawno w to nie grałeś lub dopiero się uczysz.",
    linienwaechter_term_board: "Plansza",
    linienwaechter_rules_board: "Grube linie dzielą kwadratową planszę na tyle obszarów, ile wierszy ma plansza.",
    linienwaechter_rules_goal: "Umieść dokładnie jednego strażnika w każdym obszarze. Każda łamigłówka generowana przez PaperGames ma dokładnie jedno rozwiązanie.",
    linienwaechter_term_lines: "Zasada linii",
    linienwaechter_rules_lines: "Strażnik obserwuje cały swój wiersz, całą swoją kolumnę oraz obie przekątne, bez względu na odległość. Żadni dwaj strażnicy nie mogą stać na linii pilnowanej przez jednego z nich – w każdym wierszu i każdej kolumnie znajduje się więc dokładnie jeden strażnik.",
    linienwaechter_rules_input: "Stuknij komórkę, aby postawić tam strażnika, i stuknij ponownie, aby go zdjąć. Dwaj strażnicy, którzy się widzą, lub dwaj w jednym obszarze, są pokazani biało na czarno.",
    linienwaechter_rules_difficulty: "Poziom łatwy używa planszy 6x6, średni 8x8, a trudny 10x10.",
    linienwaechter_rules_hint: "Przycisk \"Podpowiedź\" najpierw zaznacza strażnika, który nie jest częścią rozwiązania. Jeśli wszyscy Twoi strażnicy są poprawni, umieszcza kolejnego brakującego. Liczba podpowiedzi jest nieograniczona; łamigłówka rozwiązana z podpowiedziami nadal liczy się jako wygrana.",
    linienwaechter_rules_win: "Łamigłówka jest rozwiązana w momencie, gdy w każdym obszarze znajduje się jeden strażnik i żadni dwaj strażnicy się nie widzą.",
    linienwaechter_history_title: "Historia Strażników linii",
    linienwaechter_history_origins_title: "Od szachownicy",
    linienwaechter_history_origins_p1: "Ideą stojącą za Strażnikami linii jest problem ośmiu hetmanów. Kompozytor szachowy Max Bezzel postawił go w 1848 roku: umieść ośmiu hetmanów na szachownicy tak, aby żaden nie mógł zbić innego. Istnieje 92 sposoby na zrobienie tego, a matematycy tacy jak Carl Friedrich Gauss pracowali nad tą łamigłówką.",
    linienwaechter_history_origins_p2: "Hetman porusza się wzdłuż wierszy, kolumn i przekątnych – dokładnie po tych liniach, które obserwuje tu strażnik. Strażnicy w tej łamigłówce nigdy się nie poruszają; trzeba ich jedynie odpowiednio rozmieścić.",
    linienwaechter_history_names_title: "Obszary",
    linienwaechter_history_names_p1: "Strażnicy linii dodają obszary do starej łamigłówki: spośród wielu sposobów umieszczania strażników tylko jeden umieszcza strażnika w każdym obszarze. Obszary podpowiadają, od czego zacząć.",
    linienwaechter_history_names_p2: "Każda łamigłówka tutaj jest tworzona na świeżo na Twoim urządzeniu: wybierane jest prawidłowe rozmieszczenie, wokół niego rosną obszary, a łamigłówka jest zachowywana tylko wtedy, gdy wbudowany algorytm znajdzie dokładnie jedno rozwiązanie.",
  linienwaechter_sum_goal: "Umieść dokładnie jednego strażnika w każdym obszarze.",
  linienwaechter_sum_step1: "Stuknij komórkę, aby postawić strażnika, stuknij ponownie, aby go usunąć.",
  linienwaechter_sum_step2: "Strażnik widzi swój wiersz, kolumnę i oba skosy.",
  linienwaechter_sum_step3: "Żaden strażnik nie może stać na obserwowanej linii.",
  linienwaechter_pic_watch: "Krzyżyki pokazują każde pole, które ten strażnik obserwuje.",
  linienwaechter_sum_end: "Rozwiązane, gdy każdy obszar ma strażnika i żaden nie widzi innego.",
  linienwaechter_pic_solved: "Rozwiązana plansza: jeden strażnik na obszar."
});
I18n.markTextLoaded("pl");
