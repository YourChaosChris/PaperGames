// text/nl/noneighbors.js
// Rules and history texts of noneighbors (nl). Loaded by noneighbors-rules.html and noneighbors-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.nl, {
    sudoku_rules_basics_title: "Het basisidee",
    sudoku_term_goal: "Het doel",
    sudoku_term_input: "Cijfers invoeren",
    sudoku_rules_end_title: "Een puzzel afronden",
    sudoku_term_win: "Opgelost",
    sudoku_term_difficulty: "Moeilijkheidsgraad",
    puzzle_rules_hint: "De knop ‘Tip’ helpt in drie stappen. De eerste druk markeert waar de volgende stap zit. De tweede geeft de reden, dus de regel die daar geldt. De derde voert de stap uit (vult het getal in of bouwt de brug). De tip gaat uit van je huidige stand: staat er ergens een fout getal of een foute brug, dan zegt hij dat eerst. Hij gokt nooit – kan het alleen verder door te proberen, dan zegt hij dat eerlijk. Tips zijn onbeperkt. Een puzzel die je met tips oplost, telt gewoon als overwinning; de statistieken laten daarnaast zien hoeveel overwinningen met tips waren.",
    numberblocks_rules_title: "Regels van Geen buren",
    numberblocks_rules_intro: "Een kort overzicht van hoe PaperGames Geen buren speelt - handig om op te frissen of te leren.",
    numberblocks_term_board: "Het rooster",
    numberblocks_rules_board: "Dikke lijnen verdelen het rooster in blokken van één tot vijf vakjes. Sommige vakjes zijn vanaf het begin ingevuld (vet) en kunnen niet worden gewijzigd.",
    numberblocks_rules_goal: "Vul elk leeg vakje zo dat een blok van n vakjes de cijfers 1 tot n precies één keer bevat - een blok van drie vakjes bevat 1, 2 en 3. Elke puzzel die PaperGames maakt, heeft precies één oplossing.",
    numberblocks_term_regions: "De aanraakregel",
    numberblocks_rules_regions: "Twee gelijke cijfers mogen elkaar nooit raken - niet naast elkaar, niet boven elkaar en niet diagonaal. Geen van de maximaal acht vakjes rond een cijfer mag hetzelfde cijfer bevatten, ook niet als het bij een ander blok hoort.",
    numberblocks_rules_input: "Kies een vakje en daarna een getal op het toetsenblok onder het bord (of typ een cijfer op een toetsenbord). Als een cijfer in zijn blok herhaald wordt, te groot is voor zijn blok of hetzelfde cijfer raakt, tonen alle betrokken vakjes hun cijfer wit op zwart.",
    numberblocks_rules_difficulty: "Makkelijke puzzels hebben een rooster van 6x6, gemiddelde 7x7 en moeilijke 8x8, met bij elk niveau minder gegeven cijfers.",
    numberblocks_rules_win: "De puzzel is opgelost zodra elk vakje gevuld is zonder de blokregel of de aanraakregel te breken.",
    numberblocks_history_title: "De geschiedenis van Geen buren",
    numberblocks_history_origins_title: "De puzzel van een uitvinder",
    numberblocks_history_origins_p1: "Geen buren werd bedacht door de Japanse puzzelontwerper Naoki Inaba, die de puzzel in 2001 publiceerde. Inaba heeft heel veel logische puzzels gemaakt, vaak gebouwd op één heldere regel die tot verrassend diep nadenken leidt.",
    numberblocks_history_origins_p2: "De puzzel combineert twee bekende ideeën: gebieden die elk een vaste reeks cijfers moeten bevatten, zoals de blokken van Sudoku, en een buurregel naar het voorbeeld van de koning bij schaken - een cijfer mag nergens terugkomen waar een koning naartoe zou kunnen stappen.",
    numberblocks_history_names_title: "Onder andere namen",
    numberblocks_history_names_p1: "De puzzel staat internationaal ook bekend als Suguru of Tectonic; die namen verwijzen naar dezelfde regels voor gebieden en buren.",
    numberblocks_history_names_p2: "Elke puzzel wordt vers op je apparaat gemaakt: blokken en een geldige oplossing worden samen vakje voor vakje opgebouwd, daarna worden cijfers één voor één weggehaald zolang een ingebouwde oplosser nog precies één oplossing vindt.",
  noneighbors_sum_goal: "Vul elk leeg vak in.",
  noneighbors_sum_step1: "Een blok van 3 velden krijgt 1, 2 en 3, een blok van 5 krijgt 1 tot 5.",
  noneighbors_sum_step2: "Gelijke getallen mogen elkaar niet raken, zelfs niet op een hoek.",
  noneighbors_sum_step3: "Tik op een vak, dan een getal.",
  noneighbors_pic_start: "Dikke lijnen tonen de blokken.",
  noneighbors_sum_end: "Opgelost wanneer elk vak gevuld is en de regels gelden.",
  noneighbors_pic_done: "Correct ingevuld."
});
I18n.markTextLoaded("nl");
