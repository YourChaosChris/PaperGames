/* Nonogram: one clue that fixes a whole line, one that fixes its middle,
   and a small solved picture (task 289). */
(function (K) {
  const C = 26;
  const FULL = [1, 1, 1, 0, 1];
  const LEFT = [1, 1, 1, 1, 0], RIGHT = [0, 1, 1, 1, 1], SURE = [0, 1, 1, 1, 0];
  const PICTURE = [[0, 1, 0, 1, 0], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [0, 1, 1, 1, 0], [0, 0, 1, 0, 0]];
  // cells: 1 filled, 0 empty; cross marks the empty cells.
  function grid(rows, rowClues, colClues, cross) {
    const left = rowClues ? 40 : 2, top = colClues ? 36 : 2;
    let b = "";
    rows.forEach((row, r) => {
      if (rowClues) b += K.text(left / 2, top + r * C + 18, rowClues[r].join(" "), 14);
      row.forEach((v, c) => {
        const x = left + c * C, y = top + r * C;
        b += '<rect x="' + x + '" y="' + y + '" width="' + C + '" height="' + C + '" fill="' + (v ? K.INK : "#fff") + '" stroke="' + (v ? "#fff" : K.INK) + '" stroke-width="1.5"/>';
        if (cross && !v) b += K.line(x + 8, y + 8, x + C - 8, y + C - 8, 1.5) + K.line(x + C - 8, y + 8, x + 8, y + C - 8, 1.5);
      });
    });
    if (colClues) colClues.forEach((clue, c) => clue.forEach((v, i) => {
      b += K.text(left + c * C + C / 2, top - 6 - (clue.length - 1 - i) * 15, v, 14);
    }));
    return K.svg(left + rows[0].length * C + 2, top + rows.length * C + 2, b);
  }
  const col = (g, c) => g.map((r) => r[c]);
  function runs(cells) {
    const out = cells.join("").split("0").filter(Boolean).map((s) => s.length);
    return out.length ? out : [0];
  }
  K.NONOGRAM = { FULL: FULL, LEFT: LEFT, RIGHT: RIGHT, SURE: SURE, PICTURE: PICTURE };
  K.PICTURES["nonogram-full"] = () => K.pair(grid([[0, 0, 0, 0, 0]], [[3, 1]]), grid([FULL], [[3, 1]], null, true));
  // Above the line the two outermost places, below it the cells both share.
  K.PICTURES["nonogram-overlap"] = () => '<span class="rule-pic-stack">' + grid([LEFT], [[4]]) + grid([RIGHT], [[4]]) +
    K.svg(172, 8, K.line(4, 4, 168, 4, 3)) + grid([SURE], [[4]]) + "</span>";
  K.PICTURES["nonogram-solved"] = () => grid(PICTURE, PICTURE.map(runs), PICTURE[0].map((_, c) => runs(col(PICTURE, c))));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
