/* Twenty-one: a hand of 19 and a blackjack (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const BLACKJACK = {"hand": ["K\u2660", "9\u2665"], "best": ["A\u2660", "K\u2665"]};
  K.BLACKJACK = BLACKJACK;
  K.PICTURES["blackjack-hand"] = () => K.group(K.cards(BLACKJACK.hand) + K.times("10 + 9 = 19"));
  K.PICTURES["blackjack-best"] = () => K.group(K.cards(BLACKJACK.best) + K.times("11 + 10 = 21"));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
