/* Mouse ring: the cat may take the lines across, the mouse may not (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const MAEUSEKREIS = {"level": 1, "moves": {"cat": 0, "mouse": 4}, "caught": {"cat": 0, "mouse": 2}};
  K.MAEUSEKREIS = MAEUSEKREIS;
  const icons = typeof CakeIcons !== "undefined" ? CakeIcons : require("../cake-icons.js");
  const chords = [[0, 2], [4, 6]];
  const xy = (i) => [90 + 70 * Math.sin((i * Math.PI) / 4), 90 - 70 * Math.cos((i * Math.PI) / 4)];
  function ring(cat, mouse, reach) {
    let b = '<circle cx="90" cy="90" r="70" fill="none" stroke="' + K.INK + '" stroke-width="1.5"/>';
    chords.forEach((c) => { b += K.line(xy(c[0])[0], xy(c[0])[1], xy(c[1])[0], xy(c[1])[1], 1.5, ' stroke-dasharray="4 3"'); });
    for (let i = 0; i < 8; i++) {
      const [x, y] = xy(i);
      b += K.disc(x, y, reach.indexOf(i) >= 0 ? 7 : 4, true, 1);
    }
    [[cat, "cat"], [mouse, "mouse"]].forEach(([p, name]) => {
      if (p === null) return;
      const [x, y] = xy(p);
      b += K.disc(x, y, 17, false, 1.5) + K.nest(icons.svg(name, "rule-pic-icon"), x - 13, y - 13, 26);
    });
    return K.svg(180, 180, b);
  }
  K.PICTURES["maeusekreis-moves"] = () => ring(MAEUSEKREIS.moves.cat, MAEUSEKREIS.moves.mouse, [1, 2, 7]);
  K.PICTURES["maeusekreis-caught"] = () => {
    const c = MAEUSEKREIS.caught;
    return K.pair(ring(c.cat, c.mouse, []), ring(c.mouse, null, []));
  };
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
