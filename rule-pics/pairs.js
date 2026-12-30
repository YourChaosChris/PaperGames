/* pairs: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const PAIRS = {"open": ["circle", "circle"], "other": ["circle", "square"]};
  K.PAIRS = PAIRS;
  function cards(list) {
    let s = "";
    list.forEach((name, i) => {
      const x = i * 40 + 3;
      s += '<rect x="' + x + '" y="3" width="34" height="46" rx="4" fill="#fff" stroke="' + K.INK + '" stroke-width="2"/>';
      if (name === "circle") s += K.disc(x + 17, 26, 10, true);
      else if (name === "square") s += '<rect x="' + (x + 8) + '" y="17" width="18" height="18" fill="' + K.INK + '"/>';
      else for (let k = 0; k < 4; k++) s += K.line(x + 4, 10 + k * 11, x + 30, 16 + k * 11, 1.5);
    });
    return K.svg(list.length * 40 + 2, 52, s);
  }
  K.PICTURES["pairs-match"] = () => K.stack(cards(["", ""]), cards(PAIRS.open));
  K.PICTURES["pairs-miss"] = () => cards(PAIRS.other);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
