/* Futoshiki: a chain of signs, and a solved 4 x 4 (task 289). */
(function (K) {
  const C = 30, GAP = 14;
  // signs: [a, b] cell indices, cell a holds the smaller number.
  const CHAIN = { cols: 4, values: [1, 2, 3, 4], signs: [[0, 1], [1, 2], [2, 3]] };
  const SOLVED = { cols: 4, values: [1, 2, 4, 3, 3, 4, 2, 1, 4, 3, 1, 2, 2, 1, 3, 4], signs: [[0, 1], [3, 2], [1, 5], [7, 6], [10, 9], [13, 9], [14, 15]] };
  function grid(p, empty) {
    const step = C + GAP, rows = p.values.length / p.cols;
    const at = (i) => [(i % p.cols) * step + 2, Math.floor(i / p.cols) * step + 2];
    let b = "";
    p.values.forEach((v, i) => {
      const o = at(i);
      b += '<rect x="' + o[0] + '" y="' + o[1] + '" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="1.5"/>';
      if (!empty) b += K.text(o[0] + C / 2, o[1] + C / 2 + 7, v, 19);
    });
    // A triangle whose tip points at the smaller number.
    p.signs.forEach((s) => {
      const a = at(s[0]), z = at(s[1]);
      const x = (a[0] + z[0]) / 2 + C / 2, y = (a[1] + z[1]) / 2 + C / 2;
      const dx = Math.sign(a[0] - z[0]), dy = Math.sign(a[1] - z[1]);
      b += '<path d="M' + (x + dx * 5) + " " + (y + dy * 5) + "L" + (x - dx * 4 - dy * 6) + " " + (y - dy * 4 - dx * 6) + "L" + (x - dx * 4 + dy * 6) + " " + (y - dy * 4 + dx * 6) + 'Z" fill="' + K.INK + '"/>';
    });
    return K.svg(p.cols * step - GAP + 4, rows * step - GAP + 4, b);
  }
  K.FUTOSHIKI = { CHAIN: CHAIN, SOLVED: SOLVED };
  K.PICTURES["futoshiki-chain"] = () => K.pair(grid(CHAIN, true), grid(CHAIN));
  K.PICTURES["futoshiki-solved"] = () => grid(SOLVED);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
