/* Summit roll: which die steps, one ridge with hut and crevasse (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const GIPFELWURF = {"dice": [5, 2, 4], "picks": [[0, 6, 3], [1, 9, 1], [2, 7, 2]], "ridge": {"sum": 7, "length": 10, "hut": 5, "crevasse": 8}};
  K.GIPFELWURF = GIPFELWURF;
  // One die face; framed marks the chosen one.
  function face(n, framed) {
    const pips = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
    let b = '<rect x="5" y="5" width="26" height="26" rx="5" fill="#fff" stroke="' + K.INK + '" stroke-width="2"/>';
    pips[n].forEach((i) => { b += K.disc(11 + (i % 3) * 7, 11 + Math.floor(i / 3) * 7, 2.4, true, 1); });
    if (framed) b += '<rect x="1.5" y="1.5" width="33" height="33" fill="none" stroke="' + K.INK + '" stroke-width="3"/>';
    return K.svg(36, 36, b);
  }
  // picks: [which die is the step die, ridge, steps up]
  K.PICTURES["gipfelwurf-dice"] = () => GIPFELWURF.picks.map(([i, ridge, up]) =>
    '<span class="rule-pic-pair">' + GIPFELWURF.dice.map((n, j) => face(n, i === j)).join("") + K.next + K.times(ridge + " ↑" + up) + "</span>").join("");
  K.PICTURES["gipfelwurf-ridge"] = () => {
    const r = GIPFELWURF.ridge, C = 28;
    let b = K.text(12, 22, String(r.sum), 18);
    for (let s = 1; s <= r.length; s++) {
      const x = 28 + (s - 1) * C;
      b += '<rect x="' + x + '" y="2" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="1.5"/>';
      if (s === r.hut) b += '<path transform="translate(' + (x + 4) + ' 4) scale(.5)" d="M5 37V17L20 4L35 17V37ZM16 37V26H24V37" fill="#fff" stroke="' + K.INK + '" stroke-width="4"/>';
      if (s === r.crevasse) b += '<path d="M' + (x + 6) + ' 6l8 7l-6 5l10 8" fill="none" stroke="' + K.INK + '" stroke-width="3"/>';
    }
    return K.svg(30 + r.length * C, 32, b);
  };
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
