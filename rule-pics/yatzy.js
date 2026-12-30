/* yatzy: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const YATZY = {"held": [5, 5, 2, 3, 5], "full": [5, 5, 5, 2, 2]};
  K.YATZY = YATZY;
  const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  function dice(list, held) {
    let s = "";
    list.forEach((n, i) => {
      const x = i * 42 + 3;
      s += '<rect x="' + x + '" y="3" width="34" height="34" rx="6" fill="#fff" stroke="' + K.INK + '" stroke-width="' + (held && held(n) ? 4.5 : 1.5) + '"/>';
      PIPS[n].forEach((p) => { s += K.disc(x + 9 + (p % 3) * 8, 12 + Math.floor(p / 3) * 8, 3, true, 1); });
    });
    return K.svg(list.length * 42 + 2, 40, s);
  }
  K.PICTURES["yatzy-hold"] = () => dice(YATZY.held, (n) => n === 5);
  K.PICTURES["yatzy-full"] = () => dice(YATZY.full);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
