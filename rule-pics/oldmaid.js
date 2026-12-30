/* oldmaid: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const OLDMAID = {"pair": 2};
  K.OLDMAID = OLDMAID;
  function cat(x, hat) {
    let s = '<rect x="' + x + '" y="3" width="40" height="56" rx="4" fill="#fff" stroke="' + K.INK + '" stroke-width="2"/>';
    const fill = hat ? K.INK : "#fff";
    s += '<path d="M' + (x + 9) + ' 26l5 7h12l5 -7v16a11 10 0 0 1 -22 0Z" fill="' + fill + '" stroke="' + K.INK + '" stroke-width="2"/>';
    if (hat) s += '<path d="M' + (x + 9) + ' 24h22v-3h-5v-13h-12v13h-5Z" fill="' + K.INK + '"/>';
    return s;
  }
  K.PICTURES["oldmaid-pair"] = () => K.svg(90, 62, cat(3, false) + cat(47, false));
  K.PICTURES["oldmaid-peter"] = () => K.svg(46, 62, cat(3, true));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
