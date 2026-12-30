/* Blocked Path: a block and an exact landing (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const BLOCKERS = {"die": 3};
  K.BLOCKERS = BLOCKERS;
  const C = 36;
  function path(token, block) {
    let s = K.line(20, 20, 4 * C + 20, 20, 2);
    for (let i = 0; i < 5; i++) s += K.disc(i * C + 20, 20, 13, false, 1.5);
    if (block !== null) s += '<rect x="' + (block * C + 9) + '" y="9" width="22" height="22" fill="' + K.INK + '"/>';
    if (token !== null) s += K.disc(token * C + 20, 20, 9, true);
    return K.svg(4 * C + 40, 40, s);
  }
  const die = () => K.svg(40, 40, '<rect x="3" y="3" width="34" height="34" rx="6" fill="#fff" stroke="' + K.INK + '" stroke-width="2.5"/>' + K.disc(11, 11, 3, true, 1) + K.disc(20, 20, 3, true, 1) + K.disc(29, 29, 3, true, 1));
  K.PICTURES["blockers-land"] = () => K.stack(die(), path(0, BLOCKERS.die), path(BLOCKERS.die, null));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
