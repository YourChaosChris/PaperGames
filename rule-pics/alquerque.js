/* Alquerque: the line-up, one jump and a double jump (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const ALQUERQUE = {"jump": {"before": [".....", "..b..", "..w..", "....."], "move": [[2, 2], [0, 2]], "gone": [[1, 2]], "after": ["..w..", ".....", ".....", "....."]}, "setup": ["bbbbb", "bbbbb", "bb.ww", "wwwww", "wwwww"], "double": {"before": [".....", "..b..", ".....", "..b..", "..w.."], "path": [[4, 2], [2, 2], [0, 2]], "gone": [[3, 2], [1, 2]], "after": ["..w..", ".....", ".....", ".....", "....."]}};
  K.ALQUERQUE = ALQUERQUE;
  const d = { diag: true };
  K.PICTURES["alquerque-setup"] = () => K.points(ALQUERQUE.setup, d);
  K.PICTURES["alquerque-jump"] = () => {
    const j = ALQUERQUE.jump, o = { diag: true, at: [1, 0] };
    return K.pair(K.points(j.before, Object.assign({ arrow: j.move }, o)), K.points(j.after, o));
  };
  K.PICTURES["alquerque-double"] = () => {
    const j = ALQUERQUE.double;
    return K.pair(K.points(j.before, d), K.points(j.after, d));
  };
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
