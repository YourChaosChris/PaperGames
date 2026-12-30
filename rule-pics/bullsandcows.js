/* Bulls and cows: a guess and its pegs (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const BULLSANDCOWS = {"secret": ["circle", "square", "triangle", "star"], "guess": ["circle", "triangle", "cross", "diamond"], "pegs": {"black": 1, "white": 1}};
  K.BULLSANDCOWS = BULLSANDCOWS;
  function shape(name, x, y) {
    const path = (d) => '<path d="' + d + '" fill="#fff" stroke="' + K.INK + '" stroke-width="2.5"/>';
    if (name === "circle") return K.disc(x, y, 11, false);
    if (name === "square") return path("M" + (x - 10) + " " + (y - 10) + "h20v20h-20Z");
    if (name === "triangle") return path("M" + x + " " + (y - 12) + "l12 22h-24Z");
    if (name === "diamond") return path("M" + x + " " + (y - 13) + "l11 13l-11 13l-11 -13Z");
    if (name === "cross") return K.cross(x, y, 10);
    if (name === "star") return path("M" + x + " " + (y - 13) + "l3.5 8.5l9 .8l-7 6l2.2 9l-7.7 -4.8l-7.7 4.8l2.2 -9l-7 -6l9 -.8Z");
    return K.text(x, y + 7, "?", 22);
  }
  function row(code, pegs) {
    let s = "";
    code.forEach((n, i) => { const x = i * 36 + 18; s += '<rect x="' + (x - 17) + '" y="2" width="34" height="34" fill="#fff" stroke="' + K.INK + '" stroke-width="1"/>' + shape(n, x, 19); });
    if (pegs) {
      let i = 0;
      for (let k = 0; k < pegs.black; k++) s += K.disc(160 + i++ * 14, 19, 5, true);
      for (let k = 0; k < pegs.white; k++) s += K.disc(160 + i++ * 14, 19, 5, false, 2);
    }
    return K.svg(pegs ? 218 : 146, 38, s);
  }
  const B = BULLSANDCOWS;
  K.PICTURES["bullsandcows-guess"] = () => K.stack(row(["?", "?", "?", "?"]), row(B.guess, B.pegs));
  K.PICTURES["bullsandcows-won"] = () => row(B.secret, { black: 4, white: 0 });
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
