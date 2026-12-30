/* Fanorona: the board, capture by approach and by withdrawal (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const FANORONA = {"approach": {"at": [2, 0], "before": ["w.bb."], "move": [[0, 0], [0, 1]], "gone": [[0, 2], [0, 3]], "after": [".w..."]}, "withdraw": {"at": [2, 0], "before": ["bbw.."], "move": [[0, 2], [0, 3]], "gone": [[0, 0], [0, 1]], "after": ["...w."]}};
  K.FANORONA = FANORONA;
  const step = (s) => K.stack(K.points(s.before, { at: s.at, arrow: s.move }), K.points(s.after, { at: s.at }));
  K.PICTURES["fanorona-board"] = () => K.points(["bbbbbbbbb", "bbbbbbbbb", "bwbw.bwbw", "wwwwwwwww", "wwwwwwwww"], { diag: true });
  K.PICTURES["fanorona-approach"] = () => step(FANORONA.approach);
  K.PICTURES["fanorona-withdraw"] = () => step(FANORONA.withdraw);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
