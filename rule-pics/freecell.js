/* freecell: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const FREECELL = {"onto": ["9\u2660", "8\u2665"], "base": ["A\u2663", "2\u2663"]};
  K.FREECELL = FREECELL;
  const row = (names) => '<span class="rule-pic-pair">' + K.cards(names) + "</span>";
  K.PICTURES["freecell-stack"] = () => row(FREECELL.onto);
  K.PICTURES["freecell-base"] = () => row(FREECELL.base);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
