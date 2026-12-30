/* Doppelkopf: the 26 trumps (each shown once) and the Re pair (task 289). */
(function (K) {
  const DOPPELKOPF = {
    trumps: [["10♥"], ["Q♣", "Q♠", "Q♥", "Q♦"], ["J♣", "J♠", "J♥", "J♦"], ["A♦", "10♦", "K♦", "9♦"]],
    re: "Q♣"
  };
  K.DOPPELKOPF = DOPPELKOPF;
  K.PICTURES["doppelkopf-trumps"] = () => K.stack(DOPPELKOPF.trumps.map((r) => K.group(K.cards(r))));
  K.PICTURES["doppelkopf-re"] = () => K.group(K.cards([DOPPELKOPF.re, DOPPELKOPF.re]));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
