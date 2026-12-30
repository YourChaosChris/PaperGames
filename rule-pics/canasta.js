/* Canasta: what a meld may hold, and a mixed canasta (task 289). "★" is a
   joker. */
(function (K) {
  const CANASTA = {
    good: ["K♠", "K♥", "2♦"], bad: ["K♠", "2♦", "★"],
    canasta: ["K♠", "K♥", "K♦", "K♣", "K♠", "2♦", "★"]
  };
  const joker = '<span class="pc-card pc-card-small"><span class="pc-rank">★</span></span>';
  const cards = (list, fan) => '<span class="concan-meld' + (fan ? " rule-pic-fan" : "") + '">' + list.map((n) => (n === "★" ? joker : K.tile(n))).join("") + "</span>";
  K.CANASTA = CANASTA;
  K.PICTURES["canasta-melds"] = () => K.group(cards(CANASTA.good) + K.mark(true)) + K.group(cards(CANASTA.bad) + K.mark(false));
  K.PICTURES["canasta-canasta"] = () => K.stack([cards(CANASTA.canasta, true), '<span class="rule-pic-times">7 = 300</span>']);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
