// text/it/pentomino.js
// Rules and history texts of pentomino (it). Loaded by pentomino-rules.html and pentomino-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.it, {
    pt_rules_title: "Puzzle dei pentamini – regole",
    pt_rules_intro: "Riempi un rettangolo con pezzi di cinque quadrati.",
    pt_rules_basics_title: "Le regole",
    pt_term_pieces: "I pezzi",
    pt_rules_pieces: "Ci sono esattamente dodici modi di unire cinque quadrati lato contro lato, se le forme ruotate o capovolte contano come uguali. Ogni pezzo porta la sua solita lettera (F, I, L, N, P, T, U, V, W, X, Y, Z) e il suo motivo in bianco e nero.",
    pt_term_lay: "Posare",
    pt_rules_lay: "Scegli un pezzo sotto il tavoliere. Ruota ↻ e Capovolgi ⇋ cambiano come è messo; il suo punto segna una casella. Tocca la casella dove deve andare il punto: se il pezzo ci sta, viene posato. Tocca un pezzo posato per riprenderlo. Non serve trascinare. Se non entra con il punto lì, gli altri quadrati del pezzo vengono provati su quel quadrato, in un ordine fisso.",
    pt_term_free: "Posa libera",
    pt_rules_free: "Posa i pezzi finché il rettangolo è pieno: vale qualsiasi riempimento. Facile: 5 pezzi in 5 × 5. Medio: 8 pezzi in 5 × 8. Difficile: tutti i 12 in 6 × 10, 5 × 12, 4 × 15 o 3 × 20.",
    pt_term_fixed: "Pezzi di partenza dati",
    pt_rules_fixed: "Su 6 × 10 alcuni pezzi sono fissi (cornici interne tratteggiate); gli altri si incastrano in un solo modo. Facile: 3 pezzi da posare, Medio: 5, Difficile: 7.",
    pt_term_pattern: "Riempi la forma",
    pt_rules_pattern: "Compare una forma casuale formata da 3 pezzi (Facile), 4 (Medio) o 5 (Difficile) uniti lato a lato. Le caselle nere sono bloccate. Posa esattamente i pezzi sotto la scacchiera in modo da riempire la forma. Ogni forma ha una soluzione e non c'è limite di tempo.",
    pt_term_blocks: "Caselle bloccate",
    pt_rules_blocks: "Una tavola 7 × 7 con nove caselle nere bloccate e un set di dieci pezzi: uno per ciascuna misura da 1, 2, 3 e 4 caselle e sei da cinque caselle (L, N, P, T, U, Y). Insieme coprono esattamente le 40 caselle libere. Ogni puzzle ha un numero da 1 a 99999: lo stesso numero dà sempre lo stesso puzzle, quindi puoi passarlo ad altri. Lascia il campo vuoto per un numero a caso. Ogni puzzle ha una soluzione e non c'è limite di tempo.",
    pt_term_help: "Suggerimento",
    pt_rules_help: "Il suggerimento segna dove va il pezzo successivo. Se un pezzo posato blocca ogni soluzione, lo indica.",
    pt_rules_example_title: "Esempio",
    pt_rules_example: "Un tavoliere Facile risolto: cinque pezzi riempiono il quadrato 5 × 5.",
    pt_history_title: "Storia del puzzle dei pentamini",
    pt_history_early_title: "Dudeney e Golomb",
    pt_history_early_p1: "Il più antico rompicapo noto con tutti i dodici pezzi si trova nel libro di Henry Dudeney The Canterbury Puzzles del 1907. Il nome «pentamino» viene dal matematico Solomon Golomb, che iniziò a descrivere queste forme nel 1953; la rubrica di giochi di Martin Gardner su Scientific American le rese famose.",
    pt_history_count_title: "Le soluzioni contate",
    pt_history_count_p1: "Quanti modi ci sono di riempire 6 × 10? C. B. e Jenifer Haselgrove lo calcolarono al computer nel 1960: 2339, senza contare le copie ruotate o capovolte di una soluzione intera. Per 5 × 12 sono 1010, per 4 × 15 sono 368 e per 3 × 20 solo 2.",
    pt_history_blocks_title: "Caselle bloccate",
    pt_history_blocks_p1: "I puzzle in cui alcune caselle di una tavola sono bloccate e il resto si riempie con pezzi fatti di quadrati risalgono ai problemi dei pentamini del Novecento: nel 1958 Dana Scott fece trovare a un computer tutti i modi di riempire una tavola 8 × 8 con i dodici pentamini attorno a un buco 2 × 2 al centro. La variante di questo sito ha una propria tavola 7 × 7, un proprio set di dieci pezzi e un numero di puzzle che decide quali nove caselle sono bloccate.",
  pentomino_sum_goal: "Riempi la forma con i pezzi.",
  pentomino_sum_step1: "Scegli un pezzo sotto la tavola.",
  pentomino_sum_step2: "Giralo o capovolgilo finché non ci sta.",
  pentomino_sum_step3: "Tocca la tavola per posizionarlo. Tocca un pezzo posizionato per rimetterlo indietro.",
  pentomino_pic_turn: "Lo stesso pezzo, girato.",
  pentomino_sum_end: "Risolto quando niente è rimasto vuoto.",
  pentomino_pic_full: "Cinque pezzi riempiono il quadrato."
});
I18n.markTextLoaded("it");
