// text/en/linienwaechter.js
// Rules and history texts of linienwaechter (en). Loaded by linienwaechter-rules.html and linienwaechter-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.en, {
    sudoku_rules_basics_title: "The basic idea",
    sudoku_term_goal: "The goal",
    sudoku_term_input: "Entering numbers",
    sudoku_rules_end_title: "Finishing a puzzle",
    sudoku_term_win: "Solved",
    sudoku_term_difficulty: "Difficulty",
    linienwaechter_rules_title: "Line Guards Rules",
    linienwaechter_rules_intro: "A quick reference for how PaperGames plays Line Guards - useful if you're rusty, or learning.",
    linienwaechter_term_board: "The board",
    linienwaechter_rules_board: "Thick lines divide the square board into as many areas as the board has rows.",
    linienwaechter_rules_goal: "Put exactly one guard in every area. Every puzzle PaperGames generates has exactly one solution.",
    linienwaechter_term_lines: "The line rule",
    linienwaechter_rules_lines: "A guard watches its whole row, its whole column and both diagonals, however far away. No two guards may stand on a line that one of them watches - so there is exactly one guard in every row and every column as well.",
    linienwaechter_rules_input: "Tap a cell to put a guard there and tap it again to take it away. Two guards that watch each other, or two in one area, are shown white on black.",
    linienwaechter_rules_difficulty: "Easy uses a 6x6 board, Medium 8x8 and Hard 10x10.",
    linienwaechter_rules_hint: "The \"Hint\" button first marks a guard that is not part of the solution. If all your guards are right, it places the next missing one. Hints are unlimited; a puzzle solved with hints still counts as a win.",
    linienwaechter_rules_win: "The puzzle is solved the moment every area holds one guard and no two guards watch each other.",
    linienwaechter_history_title: "The History of Line Guards",
    linienwaechter_history_origins_title: "From the Chessboard",
    linienwaechter_history_origins_p1: "The idea behind Line Guards is the eight queens puzzle. The chess composer Max Bezzel posed it in 1848: place eight queens on a chessboard so that none can capture another. There are 92 ways to do it, and mathematicians such as Carl Friedrich Gauss worked on the puzzle.",
    linienwaechter_history_origins_p2: "A queen moves along rows, columns and diagonals - exactly the lines a guard watches here. The guards of this puzzle never move; they only have to be placed.",
    linienwaechter_history_names_title: "Areas",
    linienwaechter_history_names_p1: "Line Guards adds areas to the old puzzle: of the many ways to place the guards, only one puts a guard in every area. The areas tell you where to start.",
    linienwaechter_history_names_p2: "Every puzzle here is created fresh on your device: a valid placement is picked, areas are grown around it, and the puzzle is only kept if a built-in solver finds exactly one solution."
});
I18n.markTextLoaded("en");
