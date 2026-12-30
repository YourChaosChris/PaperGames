/* Adventure Book: a check with two dice and the way there and back (task 289). Checked by tests/rule-pictures.js. */
(function (K) {
  // Two dice plus a value against the number needed; then a small map with the
  // treasure (star) farthest from the entrance (ring).
  const ADVENTURE = { check: { dice: [4, 3], value: 2, need: 8 }, map: ["E.#", "#..", "#.T"] };
  const pips = { 3: [0, 4, 8], 4: [0, 2, 6, 8] };
  function die(n) {
    let b = '<rect x="2" y="2" width="26" height="26" rx="5" fill="#fff" stroke="' + K.INK + '" stroke-width="2"/>';
    pips[n].forEach((i) => { b += K.disc(8 + (i % 3) * 7, 8 + Math.floor(i / 3) * 7, 2.4, true, 1); });
    return K.svg(30, 30, b);
  }
  function draw(ch, x, y, c) {
    if (ch === "#") return '<rect x="' + x + '" y="' + y + '" width="' + c + '" height="' + c + '" fill="' + K.INK + '"/>';
    if (ch === "E") return K.disc(x + c / 2, y + c / 2, 9, false, 3);
    if (ch === "T") return K.text(x + c / 2, y + c / 2 + 8, "★", 22);
    return "";
  }
  K.ADVENTURE = ADVENTURE;
  const a = ADVENTURE.check, sum = a.dice[0] + a.dice[1] + a.value;
  K.PICTURES["adventurebook-check"] = () => K.group(a.dice.map(die).join("") + K.times("+ " + a.value + " = " + sum + " ≥ " + a.need) + K.mark(sum >= a.need));
  K.PICTURES["adventurebook-map"] = () => K.grid(ADVENTURE.map, draw, { size: 34 });
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
