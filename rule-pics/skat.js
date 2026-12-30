/* Skat: the trumps in order, and how the game value is counted (task 289).
   French cards, as with "French cards" under New game. */
(function (K) {
  const SKAT = {
    trumps: ["J♣", "J♠", "J♥", "J♦", "A♣", "10♣", "K♣", "Q♣", "9♣", "8♣", "7♣"],
    // Clubs, with J♣ and J♠ but without J♥: "with 2, game 3" = 36.
    hand: ["J♣", "J♠", "J♦", "A♣", "10♣", "K♣", "9♣", "A♥", "10♥", "7♦", "8♠", "8♦"]
  };
  K.SKAT = SKAT;
  K.PICTURES["skat-trumps"] = () => K.group(K.cards(SKAT.trumps));
  K.PICTURES["skat-value"] = () => K.stack([K.group(K.cards(["J♣", "J♠"]) + K.mark(true) + K.cards(["J♥"]) + K.mark(false)),
    '<span class="rule-pic-times">(2 + 1) × 12 = 36</span>']);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
