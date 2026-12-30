/* Fox and geese: the start and a jump of the fox (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const FOXANDGEESE = {"jump": {"before": "Fg.", "after": "..F"}};
  K.FOXANDGEESE = FOXANDGEESE;
  const C = 26;
  const goose = (x, y) => K.disc(x, y, 9, true);
  const fox = (x, y) => '<path d="M' + x + " " + (y - 11) + 'l11 20h-22Z" fill="#fff" stroke="' + K.INK + '" stroke-width="2.5"/>';
  const at = (i) => i * C + 14;
  function board() {
    const on = (r, c) => r >= 0 && c >= 0 && r < 7 && c < 7 && ((r >= 2 && r <= 4) || (c >= 2 && c <= 4));
    let lines = "", men = "";
    for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) {
      if (!on(r, c)) continue;
      if (on(r, c + 1)) lines += K.line(at(c), at(r), at(c + 1), at(r), 1.5);
      if (on(r + 1, c)) lines += K.line(at(c), at(r), at(c), at(r + 1), 1.5);
      if (r === 3 && c === 3) men += fox(at(c), at(r));
      else if (r >= 4) men += goose(at(c), at(r));
      else men += K.disc(at(c), at(r), 3, true);
    }
    return K.svg(6 * C + 28, 6 * C + 28, lines + men);
  }
  const line = (t) => K.svg(2 * C + 28, 28, K.line(at(0), 14, at(2), 14, 1.5) + t.split("").map((ch, i) => (ch === "F" ? fox(at(i), 14) : ch === "g" ? goose(at(i), 14) : K.disc(at(i), 14, 3, true))).join(""));
  K.PICTURES["foxandgeese-start"] = board;
  K.PICTURES["foxandgeese-jump"] = () => K.stack(line(FOXANDGEESE.jump.before), line(FOXANDGEESE.jump.after));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
