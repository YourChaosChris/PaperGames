/* Xiangqi: the blocked horse, the cannon's jump, the facing generals (task 289). Checked by tests/rule-pictures.js. */
(function (K) {
  const icons = typeof XQ_SYMBOL_SVG !== "undefined" ? XQ_SYMBOL_SVG : require("../xiangqi-pieces.js");
  // Cut-outs of the points; capitals are Red (white disc), small letters Black.
  const XIANGQI = {
    // at: [row, col] of the cut-out on the 10 x 9 board
    horse: { at: [5, 2], rows: [".x.x.", "x....", "..HP.", "x....", ".x.x."] },
    cannon: { at: [3, 0], rows: ["C..P.r.", "......."] },
    generals: { at: [0, 3], rows: [".g.", "...", "...", ".R.", "...", "...", "...", "...", "...", ".G."] }
  };
  const C = 28;
  function board(rows) {
    const h = rows.length, w = rows[0].length, at = (i) => i * C + C / 2 + 2;
    let b = "";
    for (let r = 0; r < h; r++) b += K.line(at(0), at(r), at(w - 1), at(r), 1.2);
    for (let c = 0; c < w; c++) b += K.line(at(c), at(0), at(c), at(h - 1), 1.2);
    rows.forEach((row, r) => row.split("").forEach((ch, c) => {
      if (ch === "x") b += K.disc(at(c), at(r), 4, true);
      else if (ch !== ".") {
        const black = ch === ch.toLowerCase();
        b += K.disc(at(c), at(r), 13, black, 2) + '<g color="' + (black ? "#fff" : K.INK) + '">' + K.nest(icons.r[ch.toUpperCase()], at(c) - 10, at(r) - 10, 20) + "</g>";
      }
    }));
    return K.svg(w * C + 4, h * C + 4, b);
  }
  K.XIANGQI = XIANGQI;
  K.PICTURES["xiangqi-horse"] = () => board(XIANGQI.horse.rows);
  K.PICTURES["xiangqi-cannon"] = () => board(XIANGQI.cannon.rows);
  K.PICTURES["xiangqi-generals"] = () => K.group(board(XIANGQI.generals.rows)) ;
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
