// text/nl/pentomino.js
// Rules and history texts of pentomino (nl). Loaded by pentomino-rules.html and pentomino-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.nl, {
    pt_rules_title: "Pentominopuzzel – regels",
    pt_rules_intro: "Vul een rechthoek met stukken van vijf vierkantjes.",
    pt_rules_basics_title: "De regels",
    pt_term_pieces: "De stukken",
    pt_rules_pieces: "Er zijn precies twaalf manieren om vijf vierkantjes rand aan rand te leggen, als gedraaide en gespiegelde vormen als gelijk tellen. Elk stuk draagt zijn gebruikelijke letter - F, I, L, N, P, T, U, V, W, X, Y, Z - en een eigen zwart-wit patroon.",
    pt_term_lay: "Leggen",
    pt_rules_lay: "Kies een stuk onder het speelveld. Draaien ↻ en Spiegelen ⇋ veranderen hoe het ligt; zijn stip markeert één vakje. Tik op het vakje waar de stip moet komen: past het stuk, dan wordt het gelegd. Tik op een gelegd stuk om het weer op te pakken. Slepen is niet nodig. Als het niet past met de punt daar, worden de andere vierkanten van het stuk op dat vierkant geprobeerd, in een vaste volgorde.",
    pt_term_free: "Vrij leggen",
    pt_rules_free: "Leg de stukken tot de rechthoek vol is - elke vulling telt. Makkelijk: 5 stukken in 5 × 5. Gemiddeld: 8 stukken in 5 × 8. Moeilijk: alle 12 in 6 × 10, 5 × 12, 4 × 15 of 3 × 20.",
    pt_term_fixed: "Startstukken gegeven",
    pt_rules_fixed: "Op 6 × 10 liggen enkele stukken vast (gestippelde binnenranden); de andere passen er op precies één manier bij. Makkelijk: 3 stukken te leggen, Gemiddeld: 5, Moeilijk: 7.",
    pt_term_pattern: "Patroon vullen",
    pt_rules_pattern: "Er verschijnt een willekeurige vorm van 3 stukken (Makkelijk), 4 (Gemiddeld) of 5 (Moeilijk), zijde aan zijde samengevoegd. De zwarte vakjes zijn geblokkeerd. Leg precies de stukken onder het bord zo dat ze de vorm vullen. Elke vorm is oplosbaar en er is geen tijdslimiet.",
    pt_term_blocks: "Geblokkeerde vakjes",
    pt_rules_blocks: "Een bord van 7 × 7 met negen zwarte, geblokkeerde vakjes en een set van tien stukken: telkens één van 1, 2, 3 en 4 vakjes en zes van vijf vakjes (L, N, P, T, U, Y). Samen bedekken ze precies de 40 vrije vakjes. Elke puzzel heeft een nummer van 1 tot 99999: hetzelfde nummer geeft altijd dezelfde puzzel, dus je kunt het doorgeven. Laat het veld leeg voor een willekeurig nummer. Elke puzzel is oplosbaar en er is geen tijdslimiet.",
    pt_term_help: "Tip",
    pt_rules_help: "De tip markeert waar het volgende stuk past. Blokkeert een gelegd stuk elke weg naar het einde, dan noemt hij dat stuk.",
    pt_rules_example_title: "Voorbeeld",
    pt_rules_example: "Een opgelost makkelijk veld: vijf stukken vullen het vierkant van 5 × 5.",
    pt_history_title: "Geschiedenis van de pentominopuzzel",
    pt_history_early_title: "Dudeney en Golomb",
    pt_history_early_p1: "De oudst bekende puzzel met alle twaalf stukken staat in Henry Dudeneys boek The Canterbury Puzzles uit 1907. De naam ‘pentomino’ komt van de wiskundige Solomon Golomb, die deze vormen vanaf 1953 beschreef; de puzzelrubriek van Martin Gardner in Scientific American maakte ze bekend.",
    pt_history_count_title: "De oplossingen geteld",
    pt_history_count_p1: "Op hoeveel manieren kun je 6 × 10 vullen? C. B. en Jenifer Haselgrove rekenden het in 1960 met de computer uit: 2339, gedraaide of gespiegelde kopieën van een hele oplossing niet meegeteld. Voor 5 × 12 zijn het er 1010, voor 4 × 15 zijn het er 368 en voor 3 × 20 maar 2.",
    pt_history_blocks_title: "Geblokkeerde vakjes",
    pt_history_blocks_p1: "Puzzels waarin enkele vakjes van een bord geblokkeerd zijn en de rest gevuld wordt met stukken van vierkantjes, gaan terug op de pentominoproblemen van de 20e eeuw: in 1958 liet Dana Scott een computer alle manieren vinden om een bord van 8 × 8 te vullen met de twaalf pentomino's rond een gat van 2 × 2 in het midden. De variant hier heeft een eigen bord van 7 × 7, een eigen set van tien stukken en een puzzelnummer dat bepaalt welke negen vakjes geblokkeerd zijn.",
  pentomino_sum_goal: "Vul de vorm met de stukken.",
  pentomino_sum_step1: "Kies een stuk onder het bord.",
  pentomino_sum_step2: "Draai het of keer het om totdat het past.",
  pentomino_sum_step3: "Tik het bord om het te plaatsen. Tik een geplaatst stuk om het terug te nemen.",
  pentomino_pic_turn: "Hetzelfde stuk, gedraaid.",
  pentomino_sum_end: "Opgelost wanneer niets leeg is.",
  pentomino_pic_full: "Vijf stukken vullen het vierkant."
});
I18n.markTextLoaded("nl");
