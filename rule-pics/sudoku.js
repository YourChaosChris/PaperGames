/* Sudoku: a board to fill and the filled board (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const SUDOKU = {"holes": [1, 5, 8, 12, 16, 19, 23, 27, 30, 33, 37, 40, 41, 44, 49, 52, 57, 60, 63, 68, 71, 75, 79]};
  K.SUDOKU = SUDOKU;
  const solved = () => Array.from({ length: 81 }, (_, i) => ((3 * (Math.floor(i / 9) % 3) + Math.floor(Math.floor(i / 9) / 3) + (i % 9)) % 9) + 1);
  function board(holes) {
    const C = 24, v = solved();
    let s = "";
    for (let i = 0; i < 81; i++) {
      const x = (i % 9) * C + 3, y = Math.floor(i / 9) * C + 3;
      s += '<rect x="' + x + '" y="' + y + '" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="0.8"/>';
      if (holes.indexOf(i) < 0) s += K.text(x + C / 2, y + C / 2 + 5, String(v[i]), 15);
    }
    for (let k = 0; k <= 3; k++) s += K.line(3 + k * 3 * C, 3, 3 + k * 3 * C, 3 + 9 * C, 3) + K.line(3, 3 + k * 3 * C, 3 + 9 * C, 3 + k * 3 * C, 3);
    return K.svg(9 * C + 6, 9 * C + 6, s);
  }
  SUDOKU.solved = solved;
  K.PICTURES["sudoku-start"] = () => board(SUDOKU.holes);
  K.PICTURES["sudoku-done"] = () => board([]);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
