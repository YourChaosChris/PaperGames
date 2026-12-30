/* minesweeper: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const MINESWEEPER = {"mines": [[0, 2]], "open": [[0, 0], [0, 1], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]]};
  K.MINESWEEPER = MINESWEEPER;
  function board(flag) {
    const C = 34;
    let s = "";
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const x = c * C + 3, y = r * C + 3, mine = MINESWEEPER.mines.some((m) => m[0] === r && m[1] === c);
      s += '<rect x="' + x + '" y="' + y + '" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="' + (mine ? 3.5 : 1) + '"/>';
      if (mine) { if (flag) s += K.line(x + 12, y + 7, x + 12, y + 28, 3) + '<path d="M' + (x + 12) + " " + (y + 7) + 'l14 6l-14 6Z" fill="' + K.INK + '"/>'; continue; }
      let n = 0;
      MINESWEEPER.mines.forEach((m) => { if (Math.abs(m[0] - r) <= 1 && Math.abs(m[1] - c) <= 1) n++; });
      if (n) s += K.text(x + C / 2, y + C / 2 + 6, String(n), 17);
    }
    return K.svg(3 * C + 6, 3 * C + 6, s);
  }
  K.PICTURES["minesweeper-numbers"] = () => board(false);
  K.PICTURES["minesweeper-flag"] = () => board(true);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
