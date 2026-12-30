/* Poker: the hands from strongest to weakest (task 289). Checked by tests/rule-pictures.js. */
(function (K) {
  // Each row is one hand; the order is checked with PokerCore.
  const POKER = { hands: [
    ["10♠", "J♠", "Q♠", "K♠", "A♠"], ["9♠", "9♥", "9♦", "9♣", "2♠"], ["K♠", "K♥", "K♦", "4♠", "4♥"],
    ["2♥", "5♥", "8♥", "J♥", "K♥"], ["5♠", "6♥", "7♦", "8♣", "9♠"], ["7♠", "7♥", "7♦", "K♠", "2♥"],
    ["Q♠", "Q♥", "5♦", "5♣", "2♠"], ["J♠", "J♥", "8♦", "4♣", "2♠"], ["A♠", "J♥", "8♦", "4♣", "2♠"]
  ], hole: ["A♠", "K♥"], table: ["A♦", "7♣", "2♥", "9♠", "4♦"] };
  const row = (list) => K.group(list.map(K.tile).join(""));
  const numbered = (list, from) => K.stack(list.map((h, i) => K.group(K.times(from + i + ".") + h.map(K.tile).join(""))));
  K.POKER = POKER;
  K.PICTURES["poker-table"] = () => K.stack([row(POKER.table), row(POKER.hole)]);
  K.PICTURES["poker-high"] = () => numbered(POKER.hands.slice(0, 4), 1);
  K.PICTURES["poker-low"] = () => numbered(POKER.hands.slice(4), 5);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
