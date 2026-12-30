/* Backgammon: moving, hitting, blocked points, bearing off (task 289). Checked by tests/rule-pictures.js. */
(function (K) {
  // Six neighbouring points, counted as each picture says; w = our white
  // checkers moving left, b = black ones.
  const BACKGAMMON = {
    move: { points: [8, 7, 6, 5, 4, 3], w: { 8: 1 }, dice: [3, 2], path: [8, 5, 3] },
    hit: { points: [6, 5, 4], w: { 6: 1 }, b: { 4: 1 }, block: { 5: 2 } },
    off: { points: [6, 5, 4, 3, 2, 1], w: { 6: 2, 4: 3, 2: 2 }, die: 6 }
  };
  const C = 30;
  const pips = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  function die(n, x, y) {
    let b = '<rect x="' + x + '" y="' + y + '" width="26" height="26" rx="5" fill="#fff" stroke="' + K.INK + '" stroke-width="2"/>';
    pips[n].forEach((i) => { b += K.disc(x + 6 + (i % 3) * 7, y + 6 + Math.floor(i / 3) * 7, 2.4, true, 1); });
    return b;
  }
  const dice = (list) => K.svg(list.length * 32, 30, list.map((n, i) => die(n, i * 32 + 2, 2)).join(""));
  function points(list, w, b, marks) {
    const h = 130, x = (i) => i * C + C / 2 + 2;
    let out = "";
    list.forEach((p, i) => {
      out += '<path d="M' + (x(i) - 12) + " " + (h - 18) + "L" + x(i) + " 30L" + (x(i) + 12) + " " + (h - 18) + 'Z" fill="#fff" stroke="' + K.INK + '" stroke-width="1.5"/>';
      out += K.text(x(i), h - 3, String(p), 13);
      [[w, false], [b, true]].forEach((side) => { for (let k = 0; k < ((side[0] || {})[p] || 0); k++) out += K.disc(x(i), h - 30 - k * 21, 10, side[1]); });
    });
    return K.svg(list.length * C + 4, h, out + (marks ? marks(x) : ""));
  }
  K.BACKGAMMON = BACKGAMMON;
  K.disc2 = K.disc;
  K.die = die;
  const M = BACKGAMMON.move, H = BACKGAMMON.hit, O = BACKGAMMON.off;
  K.PICTURES["backgammon-move"] = () => K.stack([dice(M.dice), points(M.points, M.w, {}, (x) => {
    const i = (p) => x(M.points.indexOf(p));
    return K.arrow(i(M.path[0]), 75, i(M.path[1]) + 4, 75) + K.arrow(i(M.path[1]), 55, i(M.path[2]) + 4, 55);
  })]);
  K.PICTURES["backgammon-hit"] = () => points(H.points, H.w, Object.assign({}, H.b, H.block), (x) => K.arrow(x(0), 75, x(2) + 4, 75) + K.cross(x(1), 45, 8));
  K.PICTURES["backgammon-off"] = () => K.stack([dice([O.die]), points(O.points, O.w, {}, (x) => K.arrow(x(0), 62, x(0), 16))]);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
