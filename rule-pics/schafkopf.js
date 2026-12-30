/* Schafkopf: the trumps of the Sauspiel and calling a Sow (task 289).
   [rank, suit] with C acorns, S grass, H hearts, D bells; 14 Sow, 12 Ober,
   11 Unter. */
(function (K) {
  const SCHAFKOPF = {
    obers: [[12, "C"], [12, "S"], [12, "H"], [12, "D"]],
    unters: [[11, "C"], [11, "S"], [11, "H"], [11, "D"]],
    hearts: [[14, "H"], [10, "H"], [13, "H"], [9, "H"], [8, "H"], [7, "H"]],
    // A hand that may call the grass Sow, and the Sow itself.
    call: [[10, "S"], [9, "S"]], sow: [14, "S"]
  };
  const row = (list) => K.group(list.map(K.gtile).join(""));
  K.SCHAFKOPF = SCHAFKOPF;
  K.PICTURES["schafkopf-trumps"] = () => K.stack([row(SCHAFKOPF.obers), row(SCHAFKOPF.unters), row(SCHAFKOPF.hearts)]);
  K.PICTURES["schafkopf-call"] = () => K.pair(row(SCHAFKOPF.call), row([SCHAFKOPF.sow]));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
