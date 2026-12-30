/* Number lock: one clue and what it says (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const ZAHLENSCHLOSS = {"code": "427", "guess": "471"};
  K.ZAHLENSCHLOSS = ZAHLENSCHLOSS;
  const boxes = (digits) => {
    let b = "";
    digits.split("").forEach((d, i) => { b += '<rect x="' + (i * 36 + 2) + '" y="2" width="32" height="38" fill="#fff" stroke="' + K.INK + '" stroke-width="2.5"/>' + K.text(i * 36 + 18, 29, d, 22); });
    return K.svg(digits.length * 36 + 2, 42, b);
  };
  // The clue, then the code it belongs to.
  K.PICTURES["zahlenschloss-clue"] = () => K.stack('<span class="rule-pic-pair">' + boxes(ZAHLENSCHLOSS.guess) + "</span>", '<span class="rule-pic-pair">' + boxes("???") + "</span>");
  K.PICTURES["zahlenschloss-open"] = () => K.group(boxes(ZAHLENSCHLOSS.code) + K.mark(true));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
