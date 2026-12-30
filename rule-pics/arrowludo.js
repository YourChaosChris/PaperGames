/* Arrow Ludo: entering with a six, flying from an arrow (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const ARROWLUDO = {"enter": 6, "flight": 26};
  K.ARROWLUDO = ARROWLUDO;
  const sq = (x) => '<rect x="' + x + '" y="4" width="34" height="34" fill="#fff" stroke="' + K.INK + '" stroke-width="1.5"/>';
  const die6 = () => {
    let s = '<rect x="3" y="4" width="34" height="34" rx="6" fill="#fff" stroke="' + K.INK + '" stroke-width="2.5"/>';
    [11, 29].forEach((x) => [12, 21, 30].forEach((y) => { s += K.disc(x, y, 3, true, 1); }));
    return K.svg(40, 42, s);
  };
  const arrowMark = (x) => K.arrow(x + 7, 31, x + 27, 11);
  K.PICTURES["arrowludo-enter"] = () => K.group(die6() + K.next + K.svg(40, 42, sq(3) + K.disc(20, 21, 11, true)));
  K.PICTURES["arrowludo-fly"] = () => K.svg(200, 42, sq(3) + arrowMark(3) + K.disc(13, 14, 7, true) +
    '<path d="M42 21H152" stroke="' + K.INK + '" stroke-width="2.5" stroke-dasharray="6 5" fill="none"/><path d="M148 14l9 7l-9 7" stroke="' + K.INK + '" stroke-width="2.5" fill="none"/>' +
    sq(160) + arrowMark(160) + K.disc(184, 28, 7, true));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
