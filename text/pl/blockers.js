// text/pl/blockers.js
// Rules and history texts of blockers (pl). Loaded by blockers-rules.html and blockers-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.pl, {
    bl_rules_title: "Zasady: Zablokowana droga",
    bl_rules_intro: "Wyścig z kostką na szczyt planszy – ale klocki zagradzają drogę, a ty możesz je stawiać przed innymi.",
    bl_rules_basics_title: "Zasady",
    bl_term_board: "Plansza",
    bl_rules_board: "Ścieżki łączą pola; meta jest na górze. Każdy gracz ma pod planszą dom z 5 pionkami i wchodzi na planszę przez własne pole w dolnym rzędzie, oznaczone grubym pierścieniem. Na początku na ścieżkach stoi 6 klocków.",
    bl_term_move: "Ruch",
    bl_rules_move: "Rzuć kostką i przesuń jeden ze swoich pionków dokładnie o tyle pól. Z domu pierwszy krok prowadzi na twoje pole wejścia. Na każdym rozwidleniu możesz skręcić, ale ruch nie może dwa razy przejść przez to samo pole. Jeśli żaden pionek nie może wykorzystać rzutu, kolej przechodzi dalej.",
    bl_term_stones: "Klocki",
    bl_rules_stones: "Żaden pionek nie może przejść przez klocek. Pionek, który staje dokładnie na klocku, bierze go i stawia na dowolnym wolnym polu – nie w dolnym rzędzie i nie na mecie. Mety też nie można minąć: trzeba do niej dojść dokładną liczbą.",
    bl_term_hit: "Odsyłanie",
    bl_rules_hit: "Pionek, który stanie dokładnie na pionku innego gracza, odsyła go do domu – ale tylko w górnej połowie planszy, gdzie pola są okrągłe. W dolnej połowie pola są kwadratowe: tam pionki są bezpieczne i żaden ruch nie może skończyć się na pionku innego gracza. Dwa własne pionki nie mogą stać na tym samym polu.",
    bl_term_win: "Zwycięzca",
    bl_rules_win: "Sposób zakończenia gry wybiera się przed grą. „Jeden pionek na mecie” (domyślnie): wygrywa gracz, który pierwszy wprowadzi pionek na metę; każdy ma 5 pionków. „Wszystkie pionki na mecie”: każdy ma 3 lub 5 pionków, zależnie od wyboru; pionek, który dotrze do mety, schodzi z planszy, a meta znów jest wolna; na trzech ostatnich polach przed metą nie stoi żaden klocek. Wygrywa gracz, który pierwszy ma wszystkie pionki na mecie, a pozostali są uszeregowani według liczby pionków na mecie.",
    bl_term_players: "Gracze",
    bl_rules_players: "Od 2 do 6 graczy na jednym urządzeniu; każdego z nich może grać komputer (Łatwy, Średni lub Trudny). Pionki różnią się kształtem: koło, trójkąt, romb, gwiazda, pierścień (koło z białym środkiem) i krzyż.",
    bl_term_quick: "Szybka plansza",
    bl_rules_quick: "Przed grą wybierz „Plansza: Szybka”, aby partia była krótsza: własna, mniejsza plansza z czterema domkami, 9 krokami z każdego domku do mety, 4 pionkami na gracza i 6 klockami na starcie. Zamiast bezpiecznej dolnej połowy ma cztery pola odpoczynku (ośmiokąty z podwójną krawędzią): pionka na polu odpoczynku nie można odesłać, może tam stać tylko jeden pionek i nie wolno tam postawić klocka.",
    bl_term_blocks: "Liczba klocków",
    bl_rules_blocks: "Przed grą wybierz, ile klocków stoi na planszy na starcie: mało (4), normalnie (6) lub dużo (11). „Dużo” jest dostępne tylko na zwykłej planszy dla 2–4 graczy. Pozostałe zasady się nie zmieniają.",
    bl_rules_example_title: "Klocek na drodze",
    bl_rules_example: "Rysunek pokazuje pionek (koło) przed klockiem (czarny kwadrat). Z wynikiem 2 staje na klocku, bierze go i stawia na innym wolnym polu. Z wynikiem 3 nie może iść prosto, bo musiałby przejść przez klocek.",
    bl_history_title: "Historia gry Zablokowana droga",
    bl_history_origins_title: "Dawne gry wyścigowe",
    bl_history_origins_p1: "Gry wyścigowe, w których pionki posuwają się po rzucie kostką po trasie do celu, należą do najstarszych gier planszowych; Królewska gra z Ur to najstarsza gra, której zasady się zachowały. Odsyłanie i blokowanie to również stare pomysły: w pachisi pionek, który stanie na pionku przeciwnika, odsyła go na start, a w backgammonie mur pionków na kolejnych polach, zwany prime, zatrzymuje za sobą pionki przeciwnika.",
    bl_history_modern_title: "Zablokowana droga w PaperGames",
    bl_history_modern_p1: "W PaperGames w Zablokowaną drogę gra się na sieci ścieżek z 49 polami i metą na górze, z sześcioma klockami i do sześciu graczy. Trafiony klocek nie jest usuwany, lecz stawiany na nowo, więc droga do mety ciągle się zmienia. Domy wchodzą na planszę przez pola jednakowo oddalone od mety, a pionki różnią się kształtem, a nie kolorem, aby gra działała na czarno-białym e-papierze.",
    bl_history_modern_p1_store: "W PaperGames w Zablokowaną drogę gra się na sieci ścieżek z 49 polami i metą na górze, z sześcioma klockami i do sześciu graczy. Trafiony klocek nie jest usuwany, lecz stawiany na nowo, więc droga do mety ciągle się zmienia. Domy wchodzą na planszę przez pola jednakowo oddalone od mety, a pionki różnią się kształtem, a nie kolorem.",
    bl_history_quick_p: "Szybka plansza to własna, mniejsza plansza PaperGames do krótszych partii; pola odpoczynku, na których pionka nie można odesłać, zastępują tam bezpieczną dolną połowę.",
});
I18n.markTextLoaded("pl");
