/* Konane: the first removal, a jump, two jumps in a row, the end (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const KONANE = {"open": {"size": 6, "gone": [[0, 0], [5, 5], [2, 2], [3, 3]]}, "jump": {"before": ["AD."], "move": [[0, 0], [0, 2]], "gone": [0, 1], "after": ["..A"]}, "chain": {"before": ["AD.", "..D", "..."], "after": ["...", "...", "..A"]}, "stuck": ["A.D.", ".D.D"]};
  K.KONANE = KONANE;
  K.PICTURES["konane-open"] = () => {
    const n = KONANE.open.size;
    const rows = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => ((r + c) % 2 ? "D" : "A")).join(""));
    return K.grid(rows, (ch, x, y, c, r, col) => K.disc(x + c / 2, y + c / 2, 10, ch === "A") +
      (KONANE.open.gone.some((g) => g[0] === r && g[1] === col) ? '<rect x="' + (x + 1.5) + '" y="' + (y + 1.5) + '" width="' + (c - 3) + '" height="' + (c - 3) + '" fill="none" stroke="' + K.INK + '" stroke-width="3"/>' : ""));
  };
  K.PICTURES["konane-jump"] = () => {
    const j = KONANE.jump;
    return K.pair(K.board(j.before, j.move), K.board(j.after, null, j.gone));
  };
  K.PICTURES["konane-chain"] = () => K.pair(K.board(KONANE.chain.before), K.board(KONANE.chain.after));
  K.PICTURES["konane-stuck"] = () => K.board(KONANE.stuck);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
