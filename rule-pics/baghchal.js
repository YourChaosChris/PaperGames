/* Bagh-Chal: placing a goat, a tiger jump, shut-in tigers (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const BAGHCHAL = {"start": ["T...T", ".....", "..g..", ".....", "T...T"], "jump": {"before": ["Tg.", "...", "..."], "move": [[0, 0], [0, 2]], "gone": [[0, 1]], "after": ["..T", "...", "..."]}, "blocked": ["TgggT", "gg.gg", "g.g.g", "gg.gg", "TgggT"]};
  K.BAGHCHAL = BAGHCHAL;
  const d = { diag: true };
  K.PICTURES["baghchal-start"] = () => K.points(BAGHCHAL.start, d);
  K.PICTURES["baghchal-jump"] = () => {
    const j = BAGHCHAL.jump;
    return K.pair(K.points(j.before, { diag: true, arrow: j.move }), K.points(j.after, d));
  };
  K.PICTURES["baghchal-blocked"] = () => K.points(BAGHCHAL.blocked, d);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
