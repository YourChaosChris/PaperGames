/* Maze: the start, the flag and the one way (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const IRRGARTEN = {"level": "easy", "k": 0};
  K.IRRGARTEN = IRRGARTEN;
  function board(way) {
    const core = typeof IrrgartenCore !== "undefined" ? IrrgartenCore : require("../irrgarten-core.js");
    const m = core.maze(IRRGARTEN.level, IRRGARTEN.k, "one"), C = 30, n = m.n;
    const x = (i) => (i % n) * C + 3, y = (i) => Math.floor(i / n) * C + 3, cx = (i) => x(i) + C / 2, cy = (i) => y(i) + C / 2;
    let b = "";
    m.open.forEach((bits, i) => {
      if (!(bits & 1)) b += K.line(x(i), y(i), x(i) + C, y(i), 3);
      if (!(bits & 8)) b += K.line(x(i), y(i), x(i), y(i) + C, 3);
      if (i % n === n - 1 && !(bits & 2)) b += K.line(x(i) + C, y(i), x(i) + C, y(i) + C, 3);
      if (i >= n * (n - 1) && !(bits & 4)) b += K.line(x(i), y(i) + C, x(i) + C, y(i) + C, 3);
    });
    if (way) {
      const r = core.route(m, m.start, m.goal);
      for (let i = 1; i < r.length; i++) b += K.line(cx(r[i - 1]), cy(r[i - 1]), cx(r[i]), cy(r[i]), 3, ' stroke-dasharray="2 7"');
    }
    b += K.disc(cx(m.start), cy(m.start), 8, true);
    const g = m.goal;
    b += K.line(x(g) + 10, y(g) + 6, x(g) + 10, y(g) + 24, 2.5) + '<path d="M' + (x(g) + 10) + " " + (y(g) + 6) + 'l13 5l-13 5z" fill="' + K.INK + '"/>';
    return K.svg(n * C + 6, n * C + 6, b);
  }
  K.PICTURES["irrgarten-start"] = () => board(false);
  K.PICTURES["irrgarten-way"] = () => board(true);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
