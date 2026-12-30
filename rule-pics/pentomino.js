/* Pentomino: a piece turned, five pieces fill a square (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const PENTOMINO = {"full": ["LPPUU", "LPPPU", "LNNUU", "LLNNN", "IIIII"]};
  K.PENTOMINO = PENTOMINO;
  // Black squares for one piece; thick lines around every piece.
  function draw(rows) {
    const C = 24, at = (r, c) => (rows[r] && rows[r][c] && rows[r][c] !== "." ? rows[r][c] : "");
    const h = rows.length, w = rows[0].length;
    let s = "";
    for (let r = 0; r <= h; r++) for (let c = 0; c <= w; c++) {
      const x = c * C + 3, y = r * C + 3;
      if (r < h && c < w) s += '<rect x="' + x + '" y="' + y + '" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="0.6"/>';
    }
    for (let r = 0; r <= h; r++) for (let c = 0; c <= w; c++) {
      const x = c * C + 3, y = r * C + 3;
      if (c < w && at(r - 1, c) !== at(r, c)) s += K.line(x, y, x + C, y, 4);
      if (r < h && at(r, c - 1) !== at(r, c)) s += K.line(x, y, x, y + C, 4);
    }
    rows.forEach((line, r) => line.split("").forEach((ch, c) => { if (ch !== ".") s += K.text(c * C + 15, r * C + 21, ch, 15); }));
    return K.svg(w * C + 6, h * C + 6, s);
  }
  K.PICTURES["pentomino-turn"] = () => K.pair(draw(["L.", "L.", "L.", "LL"]), draw(["LLLL", "L..."]));
  K.PICTURES["pentomino-full"] = () => draw(PENTOMINO.full);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
