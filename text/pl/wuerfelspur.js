// text/pl/wuerfelspur.js
// Rules and history texts of wuerfelspur (pl). Loaded by wuerfelspur-rules.html and wuerfelspur-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.pl, {
    wuerfelspur_rules_title: "Zasady gry Kostkowy szlak",
    wuerfelspur_rules_intro: "Wyścig na kartce w kropki. Rzucasz kostką i rysujesz jedną linię od swojej ostatniej kropki w kierunku wskazanym w tabeli. Wygrywa ten, kto pierwszy dotrze do dolnego rzędu.",
    wuerfelspur_rules_basics_title: "Zasady",
    wuerfelspur_term_board: "Plansza",
    wuerfelspur_rules_board: "Siatka kropek: 7 w poziomie i 9 w pionie. Dwaj gracze zaczynają w górnym rzędzie na różnych kropkach: linia ciągła i linia przerywana. Tabela pod planszą wskazuje, jaki krok daje każda liczba.",
    wuerfelspur_term_roll: "Rzut kostką",
    wuerfelspur_rules_roll: "Gracze wykonują ruchy naprzemiennie. Stuknij Rzuć kostką i narysuj jedną linię od swojej ostatniej kropki, o jeden krok w kierunku wskazanym w tabeli dla wyrzuconej liczby. Kroki prowadzą w lewo, w prawo, w dół i po przekątnej w dół – nigdy w górę.",
    wuerfelspur_term_blocked: "Zablokowane kroki",
    wuerfelspur_rules_blocked: "Linia nie może wyjść poza siatkę, nie może kończyć się na kropce, na której jest już linia lub punkt startowy, ani nie może przecinać innej przekątnej. Jeśli wyrzucona liczba wskazuje taki krok, przepada on, a Ty zostajesz na miejscu. Jeśli żadna z sześciu liczb nie daje wolnego kroku, utknąłeś i wygrywa drugi gracz.",
    wuerfelspur_term_end: "Meta",
    wuerfelspur_rules_end: "Wygrywa ten, kto pierwszy dotrze do dolnego rzędu. Linia ciągła rzuca pierwsza, więc linia przerywana dostaje jeszcze jeden, ostatni rzut. Jeśli obie dotrą do dolnego rzędu w tej samej rundzie, gra kończy się remisem.",
    wuerfelspur_term_computer: "Komputer",
    wuerfelspur_rules_computer: "W grze z komputerem rysujesz linię ciągłą i rzucasz pierwszy; komputer sam rzuca dla linii przerywanej. Nie ma czego wybierać: kostka decyduje o każdym kroku.",
    wuerfelspur_term_settings: "Ustawienia",
    wuerfelspur_rules_settings: "Powyższe zasady opisują grę podstawową: 7 × 9 kropek, stała tabela, zewnętrzne punkty startowe, brak krzyżowania. Pod planszą możesz to zmienić w następnej grze: wewnętrzne punkty startowe (drugi i czwarty punkt), przekątne mogą się krzyżować (użyta kropka pozostaje zablokowana), większa plansza 9 × 13 kropek oraz, przeciwko komputerowi, strona, którą grasz. Opcja „Z wyborem” zmienia tabelę: 1 i 6 idą w dół, 3 w górę, a przy 2 wybierasz między w dół-lewo a w dół-prawo, przy 4 między w lewo a w prawo, przy 5 między w górę-lewo a w górę-prawo. Jeśli wolny jest tylko jeden z dwóch kroków, zostaje wybrany automatycznie; komputer wybiera krok z większą liczbą wolnych kropek wokół.",
    wuerfelspur_history_title: "Historia gry Kostkowy szlak",
    wuerfelspur_history_origins_title: "Gry na papierze w kropki",
    wuerfelspur_history_origins_p1: "Papier w kratkę i w kropki od dawna służy do gier ołówkowych: gry w kropki i kwadraty, Sprouts i wiele wyścigów, w których każdy gracz rysuje swoją ścieżkę. Potrzeba tylko kartki, długopisu i często kostki.",
    wuerfelspur_history_chance_title: "Przypadek jako sędzia",
    wuerfelspur_history_chance_p1: "Gdy o kroku decyduje kostka, nikt nie jest w stanie zaplanować idealnej ścieżki. Zabawa polega na szczęśliwych i pechowych rzutach oraz na ścieżce, która czasem osacza własnego twórcę. Gry wyścigowe z kostką należą do najstarszych rodzajów gier w kości.",
    wuerfelspur_history_here_title: "Kostkowy szlak tutaj",
    wuerfelspur_history_here_p1: "Pomysł wyszedł od kogoś, kto zobaczył krótki filmik z wyścigiem ołówkowym na kropkach. Zasady są tutaj nasze własne: nowa tabela kroków, w której nigdy nie idzie się w górę, zablokowany krok przepada, a drugi gracz dostaje ostatni rzut, aby obaj rzucili tyle samo razy.",
  wuerfelspur_sum_goal: "Dojdź jako pierwszy do dolnego rzędu.",
  wuerfelspur_sum_step1: "Dotknij „Rzuć kostką”.",
  wuerfelspur_sum_step2: "Od ostatniego punktu narysuj jeden krok w kierunku, który wskazuje liczba.",
  wuerfelspur_sum_step3: "Zablokowany krok przepada: zostajesz na miejscu.",
  wuerfelspur_pic_table: "Każda liczba ma swój kierunek.",
  wuerfelspur_pic_trails: "Dwie ścieżki od góry: jedna ciągła, jedna przerywana. Nigdy nie mają wspólnego punktu.",
  wuerfelspur_sum_end: "Kto pierwszy jest na dole, wygrywa. Linia przerywana może rzucić jeszcze raz."
});
I18n.markTextLoaded("pl");
