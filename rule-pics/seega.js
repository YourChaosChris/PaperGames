/* Seega: placing around the free centre, one capture, the last stone (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const SEEGA = {"place": ["D....", ".....", "..#..", ".....", "....D"], "take": {"before": ["..D..", "DA...", "....."], "move": [[0, 2], [1, 2]], "gone": [1, 1], "after": [".....", "D.D..", "....."]}};
  K.SEEGA = SEEGA;
  K.PICTURES["seega-place"] = () => K.board(SEEGA.place);
  K.PICTURES["seega-take"] = () => {
    const t = SEEGA.take;
    return K.pair(K.board(t.before, t.move), K.board(t.after, null, t.gone));
  };
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
