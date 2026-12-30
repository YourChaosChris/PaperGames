/* Checkers: step, jump, king (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const CHECKERS = {"step": {"before": ["....", "....", "....", ".w.."], "after": ["....", "....", "w...", "...."], "from": [3, 1], "to": [2, 0]}, "jump": {"before": ["....", "....", ".b..", "w..."], "after": ["....", "..w.", "....", "...."], "from": [3, 0], "to": [1, 2]}, "king": {"before": ["....", ".w..", "....", "...."], "after": ["W...", "....", "....", "...."], "from": [1, 1], "to": [0, 0]}};
  K.CHECKERS = CHECKERS;
  const board = (rows) => K.grid(rows, (ch, x, y, c) => {
    const m = x + c / 2, n = y + c / 2;
    if (ch === "w" || ch === "b") return K.disc(m, n, 12, ch === "b");
    if (ch === "W") return K.disc(m, n, 12, false) + K.disc(m, n, 5, false);
    return "";
  });
  for (const k of ["step", "jump", "king"]) K.PICTURES["checkers-" + k] = () => K.pair(board(CHECKERS[k].before), board(CHECKERS[k].after));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
