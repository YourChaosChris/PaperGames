// text/en/wuerfelspur.js
// Rules and history texts of wuerfelspur (en). Loaded by wuerfelspur-rules.html and wuerfelspur-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.en, {
    wuerfelspur_rules_title: "Dice Drift Rules",
    wuerfelspur_rules_intro: "A race on a sheet of dots. You roll a die and draw one line from your last dot, in the direction the table shows. Whoever reaches the bottom row first wins.",
    wuerfelspur_rules_basics_title: "The rules",
    wuerfelspur_term_board: "The board",
    wuerfelspur_rules_board: "A grid of dots, 7 across and 9 down. Two players start on the top row at different dots: the solid line and the dashed line. The table under the board says which step each number gives.",
    wuerfelspur_term_roll: "Rolling",
    wuerfelspur_rules_roll: "Take turns. Tap Roll the die and draw one line from your last dot, one step in the direction the table gives for that number. The steps go left, right, down and diagonally down – never up.",
    wuerfelspur_term_blocked: "Blocked steps",
    wuerfelspur_rules_blocked: "A line may not leave the grid, may not end on a dot that already has a line or a start, and may not cross another diagonal. If your number gives such a step, it is lost and you stay where you are. If none of the six numbers gives a free step, you are stuck and the other player wins.",
    wuerfelspur_term_end: "The finish",
    wuerfelspur_rules_end: "Whoever first reaches the bottom row wins. The solid line rolls first, so the dashed line gets one last roll. If both reach the bottom row in the same round, the game is a draw.",
    wuerfelspur_term_computer: "The computer",
    wuerfelspur_rules_computer: "Against the computer you draw the solid line and roll first; the computer rolls for the dashed line by itself. There is nothing to choose: the die decides every step.",
    wuerfelspur_term_settings: "Settings",
    wuerfelspur_rules_settings: "The rules above describe the basic game: 7 × 9 dots, the fixed table, outer start points, no crossing. Under the board you can change this for the next game: inner start points (the second and fourth dot), diagonals that may cross (a used dot stays blocked), a larger board of 9 × 13 dots and, against the computer, the side you play. With \"With a choice\" the table changes: 1 and 6 go down, 3 goes up, and with 2 you choose between down-left and down-right, with 4 between left and right, with 5 between up-left and up-right. If only one of the two steps is free, it is taken automatically; the computer takes the step with more free dots around it.",
    wuerfelspur_history_title: "The History of Dice Drift",
    wuerfelspur_history_origins_title: "Games on dot paper",
    wuerfelspur_history_origins_p1: "Squared and dotted paper has long been a playground for pencil games: dots and boxes, sprouts, and many races in which each player draws a path. All they need is a sheet, a pen and often a die.",
    wuerfelspur_history_chance_title: "Chance as the referee",
    wuerfelspur_history_chance_p1: "When a die decides the step, nobody can plan a perfect path. The fun lies in lucky and unlucky rolls, and in a path that sometimes boxes in its own maker. Race games with a die are among the oldest kinds of dice games.",
    wuerfelspur_history_here_title: "Dice Drift here",
    wuerfelspur_history_here_p1: "The idea came from someone who had seen a short video of a pencil race on dots. The rules here are our own: a new table of steps that never goes up, a blocked step is lost, and the second player gets a last roll so that both have rolled equally often."
});
I18n.markTextLoaded("en");
