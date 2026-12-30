/* Concan: what a meld is and the compulsory take (task 289). Checked by tests/rule-pictures.js. */
(function (K) {
  const CONCAN = { good: [["6♠", "6♥", "6♦"], ["7♣", "J♣", "Q♣"]], bad: ["Q♣", "K♣", "A♣"], take: { meld: ["3♥", "4♥", "5♥"], card: "6♥" } };
  const meld = (list) => '<span class="concan-meld">' + list.map(K.tile).join("") + "</span>";
  K.CONCAN = CONCAN;
  K.PICTURES["concan-melds"] = () => K.stack(CONCAN.good.map((m) => K.group(meld(m) + K.mark(true))).concat(K.group(meld(CONCAN.bad) + K.mark(false))));
  K.PICTURES["concan-take"] = () => K.pair(K.tile(CONCAN.take.card), meld(CONCAN.take.meld.concat(CONCAN.take.card)));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
