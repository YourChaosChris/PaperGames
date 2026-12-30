// text/en/halma.js
// Rules and history texts of halma (en). Loaded by halma-rules.html and halma-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.en, {
    halma_rules_title: "Halma Rules",
    halma_rules_intro: "A quick reference for how PaperGames plays Halma - useful if you're rusty, or learning.",
    halma_rules_basics_title: "The basic idea",
    halma_term_setup: "The setup",
    halma_rules_setup: "Each player starts with ten pieces filling a triangular camp in one corner of the board, and must be the first to move every one of them into the camp in the diagonally opposite corner. Player 1 moves first.",
    halma_term_moving: "Moving",
    halma_rules_moving: "On your turn, either move one piece a single square in any of the 8 directions into an empty square, or make one or more chained jumps: hop over an adjacent piece (yours or the opponent's - nothing is captured) onto the empty square directly beyond it, then optionally keep jumping from there. A turn is either exactly one step, or a jump sequence of any length - you can stop after any jump rather than being forced to continue.",
    halma_term_win: "Winning",
    halma_rules_win: "The first player to get all ten of their pieces into their goal camp wins - it doesn't matter if a few of the opponent's pieces are still there too, only your own count.",
    halma_rules_end_title: "A note on strategy",
    halma_term_chains: "Chains are the key",
    halma_rules_chains: "A single long jump chain can move a piece most of the way across the board in one turn, so building a corridor of pieces your own piece can hop down is usually far faster than walking step by step.",
    halma_history_title: "The History of Halma",
    halma_history_origins_title: "From England to Massachusetts",
    halma_history_origins_p1: "Halma was created in 1883 or 1884 by George Howard Monks, a Boston surgeon, who adapted it from an older English game called \"Hoppity\".",
    halma_history_origins_p2: "The name \"Halma\" comes from the Greek word for \"jump\" - a fitting choice for a game whose whole appeal is chaining jumps across the board - and the game was first published in the United States by the New York toy and game maker E. I. Horsman starting in 1885.",
    halma_history_legacy_title: "A Lasting Influence",
    halma_history_legacy_p1: "Halma is usually cited as the direct ancestor of Chinese Checkers, a later game that swapped Halma's square board and 4-player-capable rectangular layout for a six-pointed star board - despite the name, Chinese Checkers has no particular connection to China and wasn't invented there.",
    halma_history_legacy_p2: "The original game supports two or four players and is traditionally played on a 16x16 board, with camps of 19 pieces each for two players and 13 each for four; smaller and quicker two-player variants exist as well.",
    halma_history_version_title: "This Version",
    halma_history_version_p1: "PaperGames plays a smaller two-player variant: a 10x10 board with ten pieces and a four-row triangular camp per side, keeping the same movement and chained-jump rules while making for noticeably shorter games than the full 16x16 original.",
    halma_sum_goal: "Bring all your pieces into the opposite corner.",
    halma_sum_step1: "Move one piece one square in any of 8 directions.",
    halma_sum_step2: "Or jump over a neighbouring piece onto the empty square behind it.",
    halma_sum_step3: "Several jumps in one turn are allowed. Nothing is taken.",
    halma_pic_start: "Each side starts in its corner.",
    halma_pic_jump: "Two jumps in one turn.",
    halma_sum_end: "The first with all ten pieces across wins.",
});
I18n.markTextLoaded("en");
