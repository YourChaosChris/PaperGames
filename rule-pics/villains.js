/* Fairy-tale villains: paying a step while a hero stands there (task 289).
   Cards are [sign, value]; the signs as on the game's cards. */
(function (K) {
  const MARK = { moon: "☾", star: "★", herb: "♣", any: "✦" };
  const VILLAINS = { price: 5, hero: 3, sign: "star", pay: [["star", 3], ["star", 2], ["any", 2], ["moon", 1]] };
  const card = (c, note) => K.svg(34, 62, '<rect x="1.5" y="1.5" width="31" height="43" rx="4" fill="#fff" stroke="' + K.INK + '" stroke-width="2"/>' +
    K.text(17, 20, MARK[c[0]], 17) + K.text(17, 40, c[1], 17) + K.text(17, 60, note, 13));
  K.VILLAINS = VILLAINS;
  K.PICTURES["villains-pay"] = () => K.stack(['<span class="rule-pic-times">' + MARK[VILLAINS.sign] + " " + VILLAINS.price + " + " + VILLAINS.hero + " = " + (VILLAINS.price + VILLAINS.hero) + "</span>",
    K.group(VILLAINS.pay.map((c) => card(c, "+" + (c[0] === VILLAINS.sign || c[0] === "any" ? c[1] : 1))).join(""))]);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
