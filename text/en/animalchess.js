// text/en/animalchess.js
// Rules and history texts of animalchess (en). Loaded by animalchess-rules.html and animalchess-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.en, {
    animalchess_rules_title: "Animal Chess Rules",
    animalchess_rules_intro: "How PaperGames plays Animal Chess (Dou Shou Qi).",
    animalchess_rules_basics_title: "The basic idea",
    animalchess_term_board: "The board",
    animalchess_rules_board: "The board has 7 columns and 9 rows. Two rivers of 2 by 3 squares lie in the middle. In the middle of each back row is a den (a little house), with three traps (crossed circles) around it.",
    animalchess_term_animals: "The animals",
    animalchess_rules_animals: "Each side has eight animals, from weakest to strongest: 1 rat, 2 cat, 3 dog, 4 wolf, 5 leopard, 6 tiger, 7 lion, 8 elephant. White's pieces are white discs, Black's are black discs. The number on each piece is its rank. White moves first.",
    animalchess_term_move: "Moving",
    animalchess_rules_move: "On your turn move one animal one square across or up and down, never diagonally. No animal may enter its own den.",
    animalchess_term_capture: "Capturing",
    animalchess_rules_capture: "Move onto an enemy animal of the same or a lower rank to take it. The rat may also take the elephant, and the elephant may take the rat.",
    animalchess_term_water: "Water",
    animalchess_rules_water: "Only the rat may go into the water. Nothing is captured between water and land: a rat in the water takes only a rat in the water, and no animal on land takes a rat in the water.",
    animalchess_term_jump: "Jumping",
    animalchess_rules_jump: "Lion and tiger jump straight over a river, across or up and down, and may take an animal of the same or a lower rank where they land. A rat of either side swimming in the way stops the jump.",
    animalchess_term_trap: "Traps",
    animalchess_rules_trap: "An animal standing in one of the other side's traps has no strength: any animal of that side may take it. Your own traps do not affect your animals.",
    animalchess_rules_end_title: "How a game ends",
    animalchess_term_win: "Winning",
    animalchess_rules_win: "You win by moving an animal into the other side's den or by taking all of its animals. A player can resign at any time.",
    animalchess_term_draw: "Draw",
    animalchess_rules_draw: "The game is a draw when a player cannot move, when the same position with the same side to move appears for the third time, or after 50 moves by each side without a capture. The last two are PaperGames rules against endless going back and forth.",
    animalchess_rules_versions_title: "Which version is played here",
    animalchess_rules_versions: "There are many versions of this game. Some swap dog and wolf, some mirror the starting setup, some forbid the elephant to take the rat or let a rat in the water take an animal on land, and some count a player without a move as beaten. PaperGames plays the version described above.",
    animalchess_rules_sources_title: "Sources",
    animalchess_rules_sources: "Wikipedia, \"Jungle (board game)\": https://en.wikipedia.org/wiki/Jungle_(board_game) · Leiden University, \"Dou Shou Qi\": https://liacs.leidenuniv.nl/~visjk/doushouqi/about.html",
    animalchess_history_title: "The History of Animal Chess",
    animalchess_history_origins_title: "From China",
    animalchess_history_origins_p1: "Dou Shou Qi means roughly \"the game of fighting animals\". It is a well-known children's and family game in China. It is also called Jungle or Animal Chess.",
    animalchess_history_age_title: "How old is it?",
    animalchess_history_age_p1: "Nobody knows for certain. It is often said to date from around 1900. Some writers think it grew out of older Chinese board games, but there is no clear proof.",
    animalchess_history_modern_title: "On PaperGames",
    animalchess_history_modern_p1: "PaperGames draws its own animals in black and white, so the game can be read on an e-ink screen, and puts the rank on every piece."
});
I18n.markTextLoaded("en");
