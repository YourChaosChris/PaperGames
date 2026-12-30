/* Pyramid: two cards that make 13 (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const PYRAMIDSOLITAIRE = {"rows": [["9\u2660"], ["Q\u2665", "5\u2666"], ["9\u2663", "4\u2665", "K\u2660"]], "pair": ["9\u2663", "4\u2665"]};
  K.PYRAMIDSOLITAIRE = PYRAMIDSOLITAIRE;
  const d = PYRAMIDSOLITAIRE;
  const rows = (list) => K.stack(...list.map((r) => '<span class="rule-pic-pair">' + K.cards(r) + "</span>"));
  K.PICTURES["pyramidsolitaire-start"] = () => rows(d.rows);
  K.PICTURES["pyramidsolitaire-pair"] = () => K.group(K.cards(d.pair) + K.times("9 + 4 = 13"));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
