/* Admiral's grid: hit, miss and a sunk ship (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const ADMIRALSGRID = {"ship": [[1, 1], [1, 2], [1, 3]], "hit": [1, 2], "miss": [3, 3]};
  K.ADMIRALSGRID = ADMIRALSGRID;
  function grid(ship, hits, misses, sunk) {
    const C = 28, mid = (i) => i * C + C / 2 + 3;
    const has = (list, r, c) => list.some((p) => p[0] === r && p[1] === c);
    const g = K.grid(Array(5).fill("....."), () => "", { size: C });
    let s = g.slice(g.indexOf(">") + 1, -6);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
      if (has(ship, r, c)) s += K.disc(mid(c), mid(r), 9, false);
      if (has(hits, r, c)) s += K.cross(mid(c), mid(r), 10);
      if (has(misses, r, c)) s += K.disc(mid(c), mid(r), 4, true);
    }
    if (sunk) s += '<rect x="' + (ship[0][1] * C + 4) + '" y="' + (ship[0][0] * C + 4) + '" width="' + (ship.length * C - 2) + '" height="' + (C - 2) + '" fill="none" stroke="' + K.INK + '" stroke-width="4"/>';
    return K.svg(5 * C + 6, 5 * C + 6, s);
  }
  const d = ADMIRALSGRID;
  K.PICTURES["admiralsgrid-own"] = () => grid(d.ship, [], []);
  K.PICTURES["admiralsgrid-shots"] = () => grid([], [d.hit], [d.miss]);
  K.PICTURES["admiralsgrid-sunk"] = () => grid(d.ship, d.ship, [d.miss], true);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
