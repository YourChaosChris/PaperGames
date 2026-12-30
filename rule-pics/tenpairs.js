/* Ten pairs: two ways to cross out (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const TENPAIRS = {"next": "376", "across": "2x8"};
  K.TENPAIRS = TENPAIRS;
  const C = 32;
  function row(t, cross) {
    let s = "";
    t.split("").forEach((ch, i) => {
      const x = i * C + 3;
      s += '<rect x="' + x + '" y="3" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="1"/>';
      if (ch === "x") s += K.line(x + 6, 29, x + 26, 9, 2);
      else s += K.text(x + C / 2, 25, ch, 18);
      if (cross.indexOf(i) >= 0) s += '<circle cx="' + (x + C / 2) + '" cy="19" r="13" fill="none" stroke="' + K.INK + '" stroke-width="3"/>';
    });
    return K.svg(t.length * C + 6, C + 6, s);
  }
  K.PICTURES["tenpairs-next"] = () => row(TENPAIRS.next, [0, 1]);
  K.PICTURES["tenpairs-across"] = () => row(TENPAIRS.across, [0, 2]);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
