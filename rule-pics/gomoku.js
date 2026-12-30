/* gomoku: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const GOMOKU = {"board": ["......", "......", ".AAAAA", "..DD..", "..D.D.", "......"]};
  K.GOMOKU = GOMOKU;
  function board(rows) {
    const C = 26, n = rows.length;
    let s = "";
    for (let i = 0; i < n; i++) s += K.line(14, i * C + 14, (n - 1) * C + 14, i * C + 14, 1) + K.line(i * C + 14, 14, i * C + 14, (n - 1) * C + 14, 1);
    rows.forEach((line, r) => line.split("").forEach((ch, c) => { if (ch !== ".") s += K.disc(c * C + 14, r * C + 14, 10, ch === "A", 2.5); }));
    return K.svg((n - 1) * C + 28, (n - 1) * C + 28, s);
  }
  K.PICTURES["gomoku-five"] = () => board(GOMOKU.board);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
