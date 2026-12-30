/* Hex: a stone and a winning chain (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const HEX = {"size": 4, "one": [[1, 2, "r"]], "win": [[0, 1, "r"], [1, 1, "r"], [2, 0, "r"], [3, 0, "r"], [0, 2, "b"], [1, 2, "b"], [2, 2, "b"]]};
  K.HEX = HEX;
  // A rhombus of hexagons. Black ("r") joins top and bottom (thick edges),
  // White ("b") joins left and right (double edges).
  function board(stones) {
    const n = HEX.size, W = 30, H = 26, x = (r, c) => 24 + c * W + r * (W / 2), y = (r) => 22 + r * H;
    let b = "";
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      const cx = x(r, c), cy = y(r);
      const pts = [[0, -17], [15, -8.5], [15, 8.5], [0, 17], [-15, 8.5], [-15, -8.5]].map(([dx, dy]) => (cx + dx) + "," + (cy + dy)).join(" ");
      b += '<polygon points="' + pts + '" fill="#fff" stroke="' + K.INK + '" stroke-width="1.2"/>';
    }
    b += K.line(x(0, 0) - 15, 1, x(0, n - 1) + 15, 1, 5) + K.line(x(n - 1, 0) - 15, y(n - 1) + 20, x(n - 1, n - 1) + 15, y(n - 1) + 20, 5);
    for (const d of [-22, -27]) b += K.line(x(0, 0) + d, y(0), x(n - 1, 0) + d, y(n - 1), 1.5);
    for (const d of [22, 27]) b += K.line(x(0, n - 1) + d, y(0), x(n - 1, n - 1) + d, y(n - 1), 1.5);
    stones.forEach(([r, c, p]) => { b += K.disc(x(r, c), y(r), 10, p === "r"); });
    return K.svg(x(n - 1, n - 1) + 30, y(n - 1) + 23, b);
  }
  K.PICTURES["hex-stone"] = () => board(HEX.one);
  K.PICTURES["hex-win"] = () => board(HEX.win);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
