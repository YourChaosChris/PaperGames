/* No neighbours: blocks filled from 1 to their size (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const NONEIGHBORS = {"rows": 2, "cols": 5, "blocks": [[0, 1, 2, 5, 6], [3, 4, 7, 8, 9]], "givens": [1, 0, 3, 0, 2, 0, 5, 4, 0, 0], "solved": [1, 2, 3, 1, 2, 4, 5, 4, 5, 3]};
  K.NONEIGHBORS = NONEIGHBORS;
  function board(values) {
    const d = NONEIGHBORS, C = 34, of = [];
    d.blocks.forEach((b, i) => b.forEach((c) => { of[c] = i; }));
    let s = "";
    for (let i = 0; i < d.rows * d.cols; i++) {
      const r = Math.floor(i / d.cols), c = i % d.cols, x = c * C + 3, y = r * C + 3;
      s += '<rect x="' + x + '" y="' + y + '" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="0.8"/>';
      if (values[i]) s += K.text(x + C / 2, y + C / 2 + 6, String(values[i]), 17);
      if (r === 0 || of[i - d.cols] !== of[i]) s += K.line(x, y, x + C, y, 3);
      if (c === 0 || of[i - 1] !== of[i]) s += K.line(x, y, x, y + C, 3);
      if (r === d.rows - 1) s += K.line(x, y + C, x + C, y + C, 3);
      if (c === d.cols - 1) s += K.line(x + C, y, x + C, y + C, 3);
    }
    return K.svg(d.cols * C + 6, d.rows * C + 6, s);
  }
  K.PICTURES["noneighbors-start"] = () => board(NONEIGHBORS.givens);
  K.PICTURES["noneighbors-done"] = () => board(NONEIGHBORS.solved);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
