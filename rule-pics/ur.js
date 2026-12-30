/* The Royal Game of Ur: track, dice, hitting (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const UR = {"rosettes": [4, 8, 14], "dice": [1, 0, 1, 0], "hit": {"from": 6, "to": 8, "roll": 2}};
  K.UR = UR;
  // Own track: squares 1-4 (bottom row, right to left), 5-12 in the middle,
  // 13-14 (bottom row again).
  const at = (n) => (n <= 4 ? [1, 4 - n] : n <= 12 ? [0, n - 5] : [1, n === 13 ? 7 : 6]);
  function rosette(x, y) { let s = ""; for (let a = 0; a < 4; a++) { const t = (a * Math.PI) / 4; s += K.line(x - 10 * Math.cos(t), y - 10 * Math.sin(t), x + 10 * Math.cos(t), y + 10 * Math.sin(t), 1.5); } return s; }
  K.PICTURES["ur-track"] = () => {
    const C = 32;
    let s = "";
    for (let n = 1; n <= 14; n++) {
      const [r, c] = at(n), x = c * C + 2, y = r * C + 2;
      s += '<rect x="' + x + '" y="' + y + '" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="1.5"/>';
      if (UR.rosettes.indexOf(n) >= 0) s += rosette(x + C / 2, y + C / 2);
      s += K.text(x + 9, y + 13, String(n), 11);
    }
    return K.svg(8 * C + 4, 2 * C + 4, s);
  };
  K.PICTURES["ur-dice"] = () => {
    let s = "";
    UR.dice.forEach((up, i) => {
      const x = i * 40 + 4;
      s += '<path d="M' + (x + 16) + " 3L" + (x + 32) + " 31H" + x + 'Z" fill="#fff" stroke="' + K.INK + '" stroke-width="2"/>';
      if (up) s += K.disc(x + 16, 22, 4.5, true);
    });
    return K.group(K.svg(4 * 40 + 4, 34, s) + K.times("= " + UR.dice.filter(Boolean).length));
  };
  K.PICTURES["ur-hit"] = () => {
    const row = (list) => K.grid([list], (ch, x, y, c) => (ch === "a" || ch === "d" ? K.disc(x + c / 2, y + c / 2, 11, ch === "a") : ""));
    return K.stack(row("a.d."), row("..a."));
  };
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
