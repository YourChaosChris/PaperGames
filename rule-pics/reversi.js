/* Reversi: start and flipping (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const REVERSI = {"row": ".bww.", "after": ".bbbb", "move": 4};
  K.REVERSI = REVERSI;
  const board = (rows) => K.grid(rows, (ch, x, y, c) => (ch === "w" || ch === "b" ? K.disc(x + c / 2, y + c / 2, 12, ch === "b") : ""));
  K.PICTURES["reversi-start"] = () => board(["....", ".wb.", ".bw.", "...."]);
  K.PICTURES["reversi-flip"] = () => K.stack(board([REVERSI.row]), board([REVERSI.after]));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
