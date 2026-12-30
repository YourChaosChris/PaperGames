/* matches: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const MATCHES = {"wrong": "3+3=8", "right": "3+5=8"};
  K.MATCHES = MATCHES;
  const SEG = { a: [2, 0, 18, 0], b: [20, 2, 20, 18], c: [20, 22, 20, 38], d: [2, 40, 18, 40], e: [0, 22, 0, 38], f: [0, 2, 0, 18], g: [2, 20, 18, 20] };
  const DIGITS = { 3: "abcdg", 5: "acdfg", 8: "abcdefg" };
  function eq(text) {
    let s = "", x = 6;
    text.split("").forEach((ch) => {
      if (ch === "+") { s += K.line(x, 28, x + 16, 28, 4) + K.line(x + 8, 20, x + 8, 36, 4); x += 30; }
      else if (ch === "=") { s += K.line(x, 22, x + 18, 22, 4) + K.line(x, 34, x + 18, 34, 4); x += 32; }
      else { DIGITS[ch].split("").forEach((k) => { const l = SEG[k]; s += K.line(x + l[0], 8 + l[1], x + l[2], 8 + l[3], 4); }); x += 34; }
    });
    return K.svg(x, 56, s);
  }
  K.PICTURES["matches-wrong"] = () => eq(MATCHES.wrong);
  K.PICTURES["matches-right"] = () => eq(MATCHES.right);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
