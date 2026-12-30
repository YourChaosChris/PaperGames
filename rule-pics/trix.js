/* Trix: the penalty cards and the rows of Trix (task 289). Checked by tests/rule-pictures.js. */
(function (K) {
  const TRIX = { penalty: [["K♥", "−75"], ["Q♠", "−25"], ["7♦", "−10"]], row: ["9♠", "10♠", "J♠", "Q♠", "K♠"] };
  K.TRIX = TRIX;
  K.PICTURES["trix-penalty"] = () => K.stack(TRIX.penalty.map((p) => K.group(K.tile(p[0]) + K.times(p[1]))));
  K.PICTURES["trix-row"] = () => K.group(TRIX.row.map(K.tile).join(""));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
