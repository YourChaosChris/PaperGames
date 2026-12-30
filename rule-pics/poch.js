/* Poch: the pools, the best set and playing out (task 289). Checked by tests/rule-pictures.js. */
(function (K) {
  const POCH = {
    pay: { suit: "♥", hand: ["K♥", "Q♥"] },
    sets: [["8♠", "8♥", "8♦", "8♣"], ["9♠", "9♥", "9♦"], ["A♠", "A♣"]],
    run: ["7♠", "8♠", "9♠", "10♠"]
  };
  const row = (list) => K.group(list.map(K.tile).join(""));
  K.POCH = POCH;
  K.PICTURES["poch-pay"] = () => row(POCH.pay.hand);
  K.PICTURES["poch-sets"] = () => K.stack(POCH.sets.map(row));
  K.PICTURES["poch-run"] = () => row(POCH.run);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
