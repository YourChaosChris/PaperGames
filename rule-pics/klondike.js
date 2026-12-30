/* Klondike: a move in the columns, the foundations (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const KLONDIKE = {"column": ["7\u2660"], "card": "6\u2665", "base": ["A\u2663", "2\u2663"], "next": "3\u2663"};
  K.KLONDIKE = KLONDIKE;
  const d = KLONDIKE;
  K.PICTURES["klondike-move"] = () => K.pair(K.cards(d.column), K.cards(d.column.concat(d.card)));
  K.PICTURES["klondike-base"] = () => K.pair(K.cards(d.base), K.cards(d.base.concat(d.next)));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
