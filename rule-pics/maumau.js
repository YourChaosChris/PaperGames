/* maumau: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const MAUMAU = {"top": "9\u2665", "ok": ["9\u2660", "K\u2665", "J\u2663"], "no": ["K\u2660"]};
  K.MAUMAU = MAUMAU;
  const row = (names) => '<span class="rule-pic-pair">' + K.cards(names) + "</span>";
  K.PICTURES["maumau-fit"] = () => K.stack(row([MAUMAU.top]), row(MAUMAU.ok));
  K.PICTURES["maumau-nofit"] = () => K.stack(row([MAUMAU.top]), row(MAUMAU.no));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
