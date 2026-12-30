/* war: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const WAR = {"higher": ["K\u2660", "9\u2665"], "tie": ["J\u2663", "J\u2666"], "war": ["7\u2660", "A\u2665"]};
  K.WAR = WAR;
  const row = (names) => '<span class="rule-pic-pair">' + K.cards(names) + "</span>";
  K.PICTURES["war-higher"] = () => row(WAR.higher);
  K.PICTURES["war-tie"] = () => K.stack(row(WAR.tie), row(WAR.war));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
