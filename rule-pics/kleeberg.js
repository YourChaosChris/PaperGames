/* Clover hill: an open field, three in a line (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const KLEEBERG = {"start": [[10, 1], [11, 2]], "open": [6, 12, 13, 14], "line": [[10,1],[11,2],[12,1],[13,2],[7,1],[6,2],[3,1]], "win": [3, 7, 12]};
  K.KLEEBERG = KLEEBERG;
  function hill(marks, ring, win) {
    const C = 34;
    let s = "";
    for (let r = 0; r < 5; r++) for (let c = 0; c <= r; c++) {
      const i = r * (r + 1) / 2 + c, x = 3 + (4 - r) * C / 2 + c * C + C / 2, y = r * C + 3 + C / 2;
      const m = marks.find((p) => p[0] === i);
      s += K.disc(x, y, 15, false, win.indexOf(i) >= 0 ? 4.5 : 1.2);
      if (m) s += K.text(x, y + 7, m[1] === 1 ? "♥" : "♣", 20);
      else if (ring.indexOf(i) >= 0) s += K.disc(x, y, 7, false, 2);
    }
    return K.svg(5 * C + 6, 5 * C + 6, s);
  }
  K.PICTURES["kleeberg-open"] = () => hill(KLEEBERG.start, KLEEBERG.open, []);
  K.PICTURES["kleeberg-win"] = () => hill(KLEEBERG.line, [], KLEEBERG.win);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
