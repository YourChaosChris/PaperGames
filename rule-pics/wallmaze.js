/* Wall maze: step, wall, jump (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const WALLMAZE = {"pawns": {"p1": [0, 4], "p2": [8, 4]}, "wall": {"o": "h", "r": 3, "c": 3}, "jump": {"p1": [1, 1], "p2": [2, 1], "to": [3, 1]}};
  K.WALLMAZE = WALLMAZE;
  function board(rows, cols, pawns, o) {
    const C = 24, m = (i) => i * C + C / 2 + 3;
    const g = K.grid(Array(rows).fill(".".repeat(cols)), () => "", { size: C });
    let b = g.slice(g.indexOf(">") + 1, -6);
    pawns.forEach(([r, c], i) => { b += K.disc(m(c), m(r), 8, i === 0); });
    if (o && o.wall) b += K.line(o.wall.c * C + 3, (o.wall.r + 1) * C + 3, (o.wall.c + 2) * C + 3, (o.wall.r + 1) * C + 3, 7);
    if (o && o.arrow) b += K.arrow(m(o.arrow[0][1]) + 13, m(o.arrow[0][0]), m(o.arrow[1][1]) + 13, m(o.arrow[1][0]));
    return K.svg(cols * C + 6, rows * C + 6, b);
  }
  const P = WALLMAZE.pawns, J = WALLMAZE.jump;
  K.PICTURES["wallmaze-start"] = () => board(9, 9, [P.p1, P.p2]);
  K.PICTURES["wallmaze-wall"] = () => board(9, 9, [P.p1, P.p2], { wall: WALLMAZE.wall });
  K.PICTURES["wallmaze-jump"] = () => board(4, 3, [J.p1, J.p2], { arrow: [J.p1, J.to] });
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
