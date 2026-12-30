/* Schwimmen: counting a hand, taking a card (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const SCHWIMMEN = {"hand": ["10\u2660", "K\u2660", "A\u2660"], "before": ["7\u2665", "K\u2660", "A\u2660"], "middle": ["10\u2660", "9\u2666", "8\u2663"]};
  K.SCHWIMMEN = SCHWIMMEN;
  const d = SCHWIMMEN;
  const row = (names) => '<span class="rule-pic-pair">' + K.cards(names) + "</span>";
  K.PICTURES["schwimmen-score"] = () => K.group(K.cards(d.hand) + K.times("10 + 10 + 11 = 31"));
  K.PICTURES["schwimmen-swap"] = () => K.stack(row(d.middle), row(d.before), row(d.before.slice(1).concat(d.middle[0])));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
