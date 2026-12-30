/* Cat places: one cat per row, column and room (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const CATPLACES = {"n": 5, "rooms": [0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 2, 0, 0, 1, 3, 2, 4, 0, 3, 3, 4, 4, 0, 3, 3], "solution": [4, 7, 10, 18, 21]};
  K.CATPLACES = CATPLACES;
  function board(cats) {
    const d = CATPLACES, C = 32, n = d.n;
    let s = "";
    for (let i = 0; i < n * n; i++) {
      const r = Math.floor(i / n), c = i % n, x = c * C + 3, y = r * C + 3;
      s += '<rect x="' + x + '" y="' + y + '" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="0.6"/>';
      if (cats.indexOf(i) >= 0) s += '<path d="M' + (x + 7) + " " + (y + 7) + 'l6 6h6l6 -6v12a9 8 0 0 1 -18 0Z" fill="' + K.INK + '"/>';
    }
    for (let i = 0; i < n * n; i++) {
      const r = Math.floor(i / n), c = i % n, x = c * C + 3, y = r * C + 3;
      if (r === 0 || d.rooms[i - n] !== d.rooms[i]) s += K.line(x, y, x + C, y, 4);
      if (c === 0 || d.rooms[i - 1] !== d.rooms[i]) s += K.line(x, y, x, y + C, 4);
      if (r === n - 1) s += K.line(x, y + C, x + C, y + C, 4);
      if (c === n - 1) s += K.line(x + C, y, x + C, y + C, 4);
    }
    return K.svg(n * C + 6, n * C + 6, s);
  }
  K.PICTURES["catplaces-start"] = () => board([]);
  K.PICTURES["catplaces-done"] = () => board(CATPLACES.solution);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
