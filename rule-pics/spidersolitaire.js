/* Spider: a run of one suit, a full run (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const SPIDERSOLITAIRE = {"run": ["9\u2660", "8\u2660", "7\u2660"], "onto": ["10\u2665"], "full": ["K\u2660", "Q\u2660", "J\u2660", "10\u2660", "9\u2660", "8\u2660", "7\u2660", "6\u2660", "5\u2660", "4\u2660", "3\u2660", "2\u2660", "A\u2660"]};
  K.SPIDERSOLITAIRE = SPIDERSOLITAIRE;
  const d = SPIDERSOLITAIRE;
  const row = (names) => '<span class="rule-pic-pair">' + K.cards(names) + "</span>";
  K.PICTURES["spidersolitaire-move"] = () => K.stack(...[d.onto, d.run, d.onto.concat(d.run)].map(row));
  K.PICTURES["spidersolitaire-full"] = () => K.stack(...[d.full.slice(0, 5), d.full.slice(5, 9), d.full.slice(9)].map(row));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
