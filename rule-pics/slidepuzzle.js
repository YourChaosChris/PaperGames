/* slidepuzzle: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const SLIDEPUZZLE = {"before": [1, 2, 3, 4, 5, 6, 7, 0, 8], "after": [1, 2, 3, 4, 5, 6, 7, 8, 0]};
  K.SLIDEPUZZLE = SLIDEPUZZLE;
  const board = (tiles) => K.grid([tiles.slice(0, 3), tiles.slice(3, 6), tiles.slice(6, 9)], (n, x, y, c) => (n ? '<rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + (c - 6) + '" height="' + (c - 6) + '" fill="#fff" stroke="' + K.INK + '" stroke-width="2.5"/>' + K.text(x + c / 2, y + c / 2 + 6, String(n), 17) : ""), { size: 34 });
  K.PICTURES["slidepuzzle-move"] = () => board(SLIDEPUZZLE.before);
  K.PICTURES["slidepuzzle-done"] = () => board(SLIDEPUZZLE.after);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
