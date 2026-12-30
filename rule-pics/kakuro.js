/* Cross Sums: one shared cell of an across 4 and a down 3 (task 289). */
(function (K) {
  const C = 40;
  // "#" black cell, [down, across] a clue cell, a number a white cell (0 empty).
  const START = [["#", [3, null], "#"], [[null, 4], 0, 0], ["#", 0, "#"]];
  const DONE = [["#", [3, null], "#"], [[null, 4], 1, 3], ["#", 2, "#"]];
  function grid(rows) {
    let b = "";
    rows.forEach((row, r) => row.forEach((v, c) => {
      const x = c * C + 2, y = r * C + 2, black = v === "#" || Array.isArray(v);
      b += '<rect x="' + x + '" y="' + y + '" width="' + C + '" height="' + C + '" fill="' + (black ? K.INK : "#fff") + '" stroke="' + (black ? "#fff" : K.INK) + '" stroke-width="1.5"/>';
      const white = (t, tx, ty) => '<text x="' + tx + '" y="' + ty + '" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="14" fill="#fff">' + t + "</text>";
      if (Array.isArray(v)) {
        b += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + C) + '" y2="' + (y + C) + '" stroke="#fff" stroke-width="1.5"/>';
        if (v[0]) b += white(v[0], x + 12, y + 33);
        if (v[1]) b += white(v[1], x + 28, y + 17);
      } else if (v && v !== "#") b += K.text(x + C / 2, y + C / 2 + 8, v, 22);
    }));
    return K.svg(rows[0].length * C + 4, rows.length * C + 4, b);
  }
  K.KAKURO = { START: START, DONE: DONE };
  K.PICTURES["kakuro-step"] = () => K.pair(grid(START), grid(DONE));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
