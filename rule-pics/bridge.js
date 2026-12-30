/* Bridge: a trick won by a small trump (task 289). */
(function (K) {
  // In the order played; hearts are trumps, spades were led.
  const BRIDGE = { trump: "H", trick: ["K♠", "A♠", "2♥", "4♠"], winner: 2 };
  K.BRIDGE = BRIDGE;
  K.PICTURES["bridge-trick"] = () => K.group(BRIDGE.trick.map((n, i) => (i === BRIDGE.winner ? '<span class="rule-pic-win">' + K.tile(n) + "</span>" : K.tile(n))).join(""));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
