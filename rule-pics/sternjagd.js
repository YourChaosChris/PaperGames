/* Star hunt: three steps along the arrows, a capture (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const STERNJAGD = {"die": 3};
  K.STERNJAGD = STERNJAGD;
  const C = 46;
  function path(me, other) {
    let s = "";
    for (let i = 0; i < 3; i++) s += K.arrow(i * C + 36, 20, i * C + 54, 20);
    for (let i = 0; i <= 3; i++) s += K.disc(i * C + 20, 20, 15, false, 1.5);
    if (other !== null) s += '<rect x="' + (other * C + 12) + '" y="12" width="16" height="16" fill="#fff" stroke="' + K.INK + '" stroke-width="3"/>';
    if (me !== null) s += K.disc(me * C + 20, 20, 8, true);
    return K.svg(3 * C + 40, 40, s);
  }
  const stars = (n) => K.svg(100, 32, [0, 1, 2].map((i) => K.text(i * 32 + 18, 26, i < n ? "★" : "☆", 28)).join(""));
  K.PICTURES["sternjagd-move"] = () => K.stack(path(0, STERNJAGD.die), path(STERNJAGD.die, null));
  K.PICTURES["sternjagd-stars"] = () => K.pair(stars(3), stars(2));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
