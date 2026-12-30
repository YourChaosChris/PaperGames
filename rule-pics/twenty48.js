/* twenty48: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const TWENTY48 = {"before": [2, 2, 4, 0], "after": [4, 4, 0, 0]};
  K.TWENTY48 = TWENTY48;
  const row = (list) => K.svg(list.length * 38 + 6, 44, list.map((n, i) => '<rect x="' + (i * 38 + 3) + '" y="3" width="38" height="38" fill="#fff" stroke="' + K.INK + '" stroke-width="' + (n ? 2.5 : 1) + '"/>' + (n ? K.text(i * 38 + 22, 28, String(n), 18) : "")).join(""));
  K.PICTURES["twenty48-slide"] = () => K.stack(row(TWENTY48.before), row(TWENTY48.after));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
