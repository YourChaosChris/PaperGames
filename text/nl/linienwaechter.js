// text/nl/linienwaechter.js
// Rules and history texts of linienwaechter (nl). Loaded by linienwaechter-rules.html and linienwaechter-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.nl, {
    sudoku_rules_basics_title: "Het basisidee",
    sudoku_term_goal: "Het doel",
    sudoku_term_input: "Cijfers invoeren",
    sudoku_rules_end_title: "Een puzzel afronden",
    sudoku_term_win: "Opgelost",
    sudoku_term_difficulty: "Moeilijkheidsgraad",
    linienwaechter_rules_title: "Spelregels Lijnwachters",
    linienwaechter_rules_intro: "Een snelle naslag over hoe Lijnwachters werkt op PaperGames - handig als je het even kwijt bent of het wilt leren.",
    linienwaechter_term_board: "Het bord",
    linienwaechter_rules_board: "Dikke lijnen verdelen het vierkante bord in evenveel gebieden als het bord rijen heeft.",
    linienwaechter_rules_goal: "Plaats precies één wachter in elk gebied. Elke puzzel die PaperGames genereert heeft precies één oplossing.",
    linienwaechter_term_lines: "De lijnregel",
    linienwaechter_rules_lines: "Een wachter bewaakt zijn hele rij, zijn hele kolom en beide diagonalen, hoe ver weg ook. Geen twee wachters mogen op een lijn staan die door een van hen wordt bewaakt - er staat dus ook precies één wachter in elke rij en elke kolom.",
    linienwaechter_rules_input: "Tik op een cel om er een wachter te plaatsen en tik nogmaals om deze weg te halen. Twee wachters die elkaar bewaken, of twee in één gebied, worden wit op zwart weergegeven.",
    linienwaechter_rules_difficulty: "Makkelijk gebruikt een 6x6-bord, Medium 8x8 en Moeilijk 10x10.",
    linienwaechter_rules_hint: "De \"Tip\"-knop markeert eerst een wachter die geen deel uitmaakt van de oplossing. Als al je wachters juist zijn, plaatst hij de volgende ontbrekende wachter. Tips zijn onbeperkt; een puzzel die met tips is opgelost telt nog steeds als een winst.",
    linienwaechter_rules_win: "De puzzel is opgelost zodra elk gebied één wachter bevat en geen twee wachters elkaar bewaken.",
    linienwaechter_history_title: "De geschiedenis van Lijnwachters",
    linienwaechter_history_origins_title: "Van het schaakbord",
    linienwaechter_history_origins_p1: "Het idee achter Lijnwachters is het achtdamesprobleem. De schaakcomponist Max Bezzel stelde dit in 1848 voor: plaats acht dames op een schaakbord zodat geen enkele een andere kan slaan. Er zijn 92 manieren om dit te doen, en wiskundigen zoals Carl Friedrich Gauss bogen zich over de puzzel.",
    linienwaechter_history_origins_p2: "Een dame beweegt langs rijen, kolommen en diagonalen - precies de lijnen die een wachter hier bewaakt. De wachters in deze puzzel bewegen nooit; ze hoeven alleen maar te worden geplaatst.",
    linienwaechter_history_names_title: "Gebieden",
    linienwaechter_history_names_p1: "Lijnwachters voegt gebieden toe aan de oude puzzel: van de vele manieren om de wachters te plaatsen, is er slechts één waarbij elk gebied een wachter krijgt. De gebieden vertellen je waar je moet beginnen.",
    linienwaechter_history_names_p2: "Elke puzzel hier wordt vers op je apparaat gemaakt: er wordt een geldige plaatsing gekozen, er worden gebieden omheen gegroeid, en de puzzel wordt alleen behouden als een ingebouwde oplosser precies één oplossing vindt.",
  linienwaechter_sum_goal: "Plaats precies één bewaker in elk gebied.",
  linienwaechter_sum_step1: "Tik op een vakje om een bewaker te plaatsen, tik nog eens om hem te verwijderen.",
  linienwaechter_sum_step2: "Een bewaker kijkt over zijn rij, kolom en beide diagonalen.",
  linienwaechter_sum_step3: "Geen bewaker mag op een bewaakte lijn staan.",
  linienwaechter_pic_watch: "De kruisen laten alle vakjes zien die deze bewaker in de gaten houdt.",
  linienwaechter_sum_end: "Opgelost wanneer elk gebied een bewaker heeft en geen twee elkaar zien.",
  linienwaechter_pic_solved: "Een opgeloste tafel: één bewaker per gebied."
});
I18n.markTextLoaded("nl");
