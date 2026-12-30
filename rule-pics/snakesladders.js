/* snakesladders: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const SNAKESLADDERS = {"from": 2, "ladder": [3, 8]};
  K.SNAKESLADDERS = SNAKESLADDERS;
  const C = 40;
  const pos = (n) => { const r = n <= 5 ? 0 : 1, c = r ? 10 - n : n - 1; return [c * C + 3 + C / 2, (1 - r) * C + 3 + C / 2]; };
  function board(at) {
    let s = "";
    for (let n = 1; n <= 10; n++) { const p = pos(n); s += '<rect x="' + (p[0] - C / 2) + '" y="' + (p[1] - C / 2) + '" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="1"/>' + K.text(p[0] - 11, p[1] - 8, String(n), 10); }
    const a = pos(SNAKESLADDERS.ladder[0]), b = pos(SNAKESLADDERS.ladder[1]);
    s += K.line(a[0] - 6, a[1], b[0] - 6, b[1], 2) + K.line(a[0] + 6, a[1], b[0] + 6, b[1], 2);
    for (let k = 1; k < 5; k++) { const x = a[0] + (b[0] - a[0]) * k / 5, y = a[1] + (b[1] - a[1]) * k / 5; s += K.line(x - 6, y, x + 6, y, 2); }
    const m = pos(at);
    s += K.disc(m[0] + 9, m[1] + 9, 7, true);
    return K.svg(5 * C + 6, 2 * C + 6, s);
  }
  K.PICTURES["snakesladders-ladder"] = () => K.stack(board(SNAKESLADDERS.ladder[0]), board(SNAKESLADDERS.ladder[1]));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
