// text/en/zahlenfaden.js
// Rules and history texts of zahlenfaden (en). Loaded by zahlenfaden-rules.html and zahlenfaden-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.en, {
    zf_rules_title: "Number Thread Rules",
    zf_rules_intro: "A square grid with some numbered squares. Draw one single line through all of it.",
    zf_rules_basics_title: "The rules",
    zf_term_line: "The line",
    zf_rules_line: "The line starts at 1 and goes from square to square: up, down, left or right, never diagonally. Tap a square next to the end of the line to draw on, or draw with your finger starting at the end.",
    zf_term_numbers: "The numbers",
    zf_rules_numbers: "The line must pass the numbers in order: 1, 2, 3 and so on. It ends at the highest number.",
    zf_term_cut: "Going back",
    zf_rules_cut: "Tap a square of the line to cut the line back to it. Undo takes back the last tap or stroke.",
    zf_term_goal: "The goal",
    zf_rules_goal: "The puzzle is solved when the line has visited every square exactly once. Each puzzle has only one solution.",
    zf_term_sizes: "Sizes",
    zf_rules_sizes: "5 x 5, 6 x 6, 7 x 7 and 8 x 8 squares. New puzzles are generated on the device; there is no time limit.",
    zf_term_help: "Hint",
    zf_rules_help: "The hint marks the next square. If the line has gone wrong, it marks the last square that is still right.",
    zf_history_title: "The History of Number Thread",
    zf_history_old_title: "Walking every square",
    zf_history_old_p1: "Puzzles that ask for a walk over every square of a board go back to the knight's tour on the chessboard, studied for more than a thousand years. Mathematicians call a path that visits every point exactly once a Hamiltonian path, after the Irish mathematician William Rowan Hamilton and his travelling game of 1857.",
    zf_history_path_title: "Numbers along the path",
    zf_history_path_p1: "In the 2000s puzzle magazines and newspapers printed many grids in which consecutive numbers form one path. In recent years a variant became popular online in which only a few numbers are given and the solver draws the line.",
    zf_history_here_title: "This version",
    zf_history_here_p1: "Number Thread is our own version with its own puzzles, made on the device from a random start value. There are no walls, no clock and no daily streak, and the pages are drawn for e-ink screens.",
    zf_history_here_p1_store: "Number Thread is our own version with its own puzzles, made from a random start value. There are no walls, no clock and no daily streak."
});
I18n.markTextLoaded("en");
