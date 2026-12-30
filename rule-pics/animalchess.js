/* Animal chess: the board, the ranks, the lion's jump, into the den (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const ANIMALCHESS = {"jump": {"lion": [2, 1], "wolf": [6, 1]}, "den": {"animal": [1, 3], "to": [0, 3]}};
  K.ANIMALCHESS = ANIMALCHESS;
  // Cells by the board's numbers: water, the two dens, the six traps.
  const water = (r, c) => r >= 3 && r <= 5 && [1, 2, 4, 5].indexOf(c) >= 0;
  const den = (r, c) => c === 3 && (r === 0 || r === 8);
  const trap = (r, c) => ((r === 0 || r === 8) && (c === 2 || c === 4)) || ((r === 1 || r === 7) && c === 3);
  const C = 30;
  const piece = (v, x, y) => K.disc(x + C / 2, y + C / 2, 12, v < 0) + '<text x="' + (x + C / 2) + '" y="' + (y + C / 2 + 6) + '" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="17" fill="' + (v < 0 ? "#fff" : K.INK) + '">' + Math.abs(v) + "</text>";
  // from/to: rows of the board shown; stones: { index: value }.
  function board(r0, r1, c0, c1, stones) {
    const rows = [];
    for (let r = r0; r <= r1; r++) rows.push(".".repeat(c1 - c0 + 1));
    return K.grid(rows, (ch, x, y, c, i, j) => {
      const r = r0 + i, col = c0 + j;
      let b = "";
      if (water(r, col)) for (let k = 8; k < c; k += 8) b += '<path d="M' + (x + 3) + " " + (y + k) + 'q3-3 6 0t6 0t6 0t6 0" fill="none" stroke="' + K.INK + '" stroke-width="1.5"/>';
      if (den(r, col)) b += '<path transform="translate(' + (x + 3) + " " + (y + 3) + ') scale(.6)" d="M5 37V17L20 4L35 17V37ZM16 37V26H24V37" fill="#fff" stroke="' + K.INK + '" stroke-width="3.5"/>';
      if (trap(r, col)) b += K.disc(x + c / 2, y + c / 2, 10, false, 1.5) + K.cross(x + c / 2, y + c / 2, 6);
      const v = stones[r * 7 + col];
      return v ? b + piece(v, x, y) : b;
    }, { size: C });
  }
  const at = (p) => p[0] * 7 + p[1];
  K.PICTURES["animalchess-board"] = () => {
    const core = typeof AnimalChessCore !== "undefined" ? AnimalChessCore : require("../animalchess-core.js");
    const stones = {};
    core.startBoard().forEach((v, i) => { if (v) stones[i] = v; });
    return board(0, 8, 0, 6, stones);
  };
  K.PICTURES["animalchess-jump"] = () => {
    const j = ANIMALCHESS.jump;
    return K.pair(board(2, 6, 0, 2, { [at(j.lion)]: 7, [at(j.wolf)]: -4 }), board(2, 6, 0, 2, { [at(j.wolf)]: 7 }));
  };
  K.PICTURES["animalchess-den"] = () => {
    const d = ANIMALCHESS.den;
    return K.pair(board(0, 1, 2, 4, { [at(d.animal)]: 3 }), board(0, 1, 2, 4, { [at(d.to)]: 3 }));
  };
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
