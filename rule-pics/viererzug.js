/* Four in a move: a line of four and a square (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const VIERERZUG = {"line": ["D....", ".....", ".AAAA", ".D...", "..D.D"], "square": [".....", ".AA.D", ".AA..", "D....", "..D.D"]};
  K.VIERERZUG = VIERERZUG;
  K.PICTURES["viererzug-line"] = () => K.board(VIERERZUG.line);
  K.PICTURES["viererzug-square"] = () => K.board(VIERERZUG.square);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
