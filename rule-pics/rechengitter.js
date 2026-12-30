/* Number grid: a row from left to right, a solved grid (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const RECHENGITTER = {"nums": [4, 5, 1, 8, 2, 3, 6, 9, 7], "rows": [["+", "-"], ["-", "+"], ["+", "-"]], "cols": [["+", "-"], ["+", "+"], ["+", "+"]], "givens": [0, 2, 4, 7]};
  K.RECHENGITTER = RECHENGITTER;
  const d = RECHENGITTER, C = 30;
  const calc = (x, op, y) => (op === "+" ? x + y : x - y);
  const sign = (op) => (op === "-" ? "−" : op);
  const line = (a, ops) => calc(calc(a[0], ops[0], a[1]), ops[1], a[2]);
  function grid(shown) {
    let s = "";
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const x = c * 2 * C + 3, y = r * 2 * C + 3;
        s += '<rect x="' + x + '" y="' + y + '" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="2"/>';
        if (shown.indexOf(r * 3 + c) >= 0) s += K.text(x + C / 2, y + 21, String(d.nums[r * 3 + c]), 17);
        if (c < 2) s += K.text(x + C * 1.5, y + 21, sign(d.rows[r][c]), 17);
        if (r < 2) s += K.text(x + C / 2, y + C + 21, sign(d.cols[c][r]), 17);
      }
      s += K.text(5 * C + 18, r * 2 * C + 24, "=", 17) + K.text(6 * C + 18, r * 2 * C + 24, String(line(d.nums.slice(r * 3, r * 3 + 3), d.rows[r])), 17);
    }
    for (let c = 0; c < 3; c++) s += K.text(c * 2 * C + 18, 5 * C + 22, "=", 17) + K.text(c * 2 * C + 18, 6 * C + 22, String(line([d.nums[c], d.nums[c + 3], d.nums[c + 6]], d.cols[c])), 17);
    return K.svg(7 * C + 6, 7 * C + 6, s);
  }
  d.line = line;
  K.PICTURES["rechengitter-row"] = () => K.svg(180, 30, K.text(90, 22, "3 + 4 × 2 = 14", 20));
  K.PICTURES["rechengitter-start"] = () => grid(d.givens);
  K.PICTURES["rechengitter-done"] = () => grid([0, 1, 2, 3, 4, 5, 6, 7, 8]);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
