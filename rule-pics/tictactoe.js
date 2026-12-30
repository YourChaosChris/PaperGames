/* tictactoe: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const TICTACTOE = {"turn": ["X..", ".O.", "..."], "win": ["XXX", ".O.", "O.."]};
  K.TICTACTOE = TICTACTOE;
  const board = (rows) => K.grid(rows, (ch, x, y, c) => (ch === "X" ? K.cross(x + c / 2, y + c / 2, 10) : ch === "O" ? K.disc(x + c / 2, y + c / 2, 11, false) : ""), { size: 34 });
  K.PICTURES["tictactoe-turn"] = () => board(TICTACTOE.turn);
  K.PICTURES["tictactoe-win"] = () => board(TICTACTOE.win);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
