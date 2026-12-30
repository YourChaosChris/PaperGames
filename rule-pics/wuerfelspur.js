/* Dice trail: what each number does, two trails (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const WUERFELSPUR = {"table": {"1": [-1, 0], "2": [1, 1], "3": [0, 1], "4": [-1, 1], "5": [1, 0], "6": [0, 1]}, "solid": [1, [2, 3, 5]], "dashed": [5, [4, 6, 5]]};
  K.WUERFELSPUR = WUERFELSPUR;
  // One die face; framed marks the chosen one.
  function face(n, framed) {
    const pips = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
    let b = '<rect x="5" y="5" width="26" height="26" rx="5" fill="#fff" stroke="' + K.INK + '" stroke-width="2"/>';
    pips[n].forEach((i) => { b += K.disc(11 + (i % 3) * 7, 11 + Math.floor(i / 3) * 7, 2.4, true, 1); });
    if (framed) b += '<rect x="1.5" y="1.5" width="33" height="33" fill="none" stroke="' + K.INK + '" stroke-width="3"/>';
    return K.svg(36, 36, b);
  }
  function step(n) {
    const [dx, dy] = WUERFELSPUR.table[n];
    return K.group(face(Number(n)) + K.svg(36, 36, K.arrow(18 - dx * 13, 18 - dy * 13, 18 + dx * 13, 18 + dy * 13)));
  }
  K.PICTURES["wuerfelspur-table"] = () => '<span class="rule-pic-pair">' + [1, 2, 3].map(step).join(" ") + '</span><span class="rule-pic-pair">' + [4, 5, 6].map(step).join(" ") + "</span>";
  K.PICTURES["wuerfelspur-trails"] = () => {
    const C = 30, m = (i) => i * C + 14;
    let b = "";
    for (let y = 0; y < 4; y++) for (let x = 0; x < 7; x++) b += K.disc(m(x), m(y), 2.5, true, 1);
    [[WUERFELSPUR.solid, ""], [WUERFELSPUR.dashed, ' stroke-dasharray="3 6"']].forEach(([[start, rolls], dash]) => {
      let x = start, y = 0;
      b += K.disc(m(x), m(y), 8, false);
      rolls.forEach((n) => {
        const [dx, dy] = WUERFELSPUR.table[n];
        b += K.line(m(x), m(y), m(x + dx), m(y + dy), 3.5, dash);
        x += dx; y += dy;
      });
      b += K.disc(m(x), m(y), 5, true);
    });
    return K.svg(6 * C + 28, 3 * C + 28, b);
  };
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
