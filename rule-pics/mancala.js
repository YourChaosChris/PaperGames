/* Mancala: sowing and capturing (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const MANCALA = {"sow": {"before": [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0], "from": 2, "after": [4, 4, 0, 5, 5, 5, 1, 4, 4, 4, 4, 4, 4, 0]}, "take": {"before": [0, 0, 0, 1, 0, 2, 0, 4, 3, 4, 4, 4, 4, 0], "from": 3, "after": [0, 0, 0, 0, 0, 2, 4, 4, 0, 4, 4, 4, 4, 0]}};
  K.MANCALA = MANCALA;
  // Own pits at the bottom, left to right; own store at the right.
  function board(p) {
    const C = 36;
    let s = "";
    const pit = (x, y, n) => K.disc(x, y, 15, false, 1.5) + K.text(x, y + 5, String(n), 15);
    const store = (x, n) => '<rect x="' + x + '" y="3" width="28" height="68" rx="14" fill="#fff" stroke="' + K.INK + '" stroke-width="1.5"/>' + K.text(x + 14, 42, String(n), 15);
    for (let i = 0; i < 6; i++) s += pit(52 + i * C, 55, p[i]) + pit(52 + i * C, 19, p[12 - i]);
    s += store(3, p[13]) + store(36 + 6 * C, p[6]);
    return K.svg(36 + 6 * C + 31, 74, s);
  }
  K.PICTURES["mancala-sow"] = () => K.stack(board(MANCALA.sow.before), board(MANCALA.sow.after));
  K.PICTURES["mancala-take"] = () => K.stack(board(MANCALA.take.before), board(MANCALA.take.after));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
