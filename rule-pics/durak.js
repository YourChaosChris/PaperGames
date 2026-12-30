/* Durak: beating with a higher card or a trump (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const DURAK = {"higher": ["8\u2665", "J\u2665"], "trump": ["A\u2660", "6\u2666"], "trumpSuit": "\u2666"};
  K.DURAK = DURAK;
  const d = DURAK;
  K.PICTURES["durak-higher"] = () => K.pair(K.cards([d.higher[0]]), K.cards([d.higher[1]]));
  K.PICTURES["durak-trump"] = () => K.pair(K.cards([d.trump[0]]), K.cards([d.trump[1]]));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
