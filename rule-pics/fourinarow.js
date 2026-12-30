/* fourinarow: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const FOURINAROW = {"drop": [".......", ".......", "...D...", "..AD...", ".AAD.A."], "win": [".......", "....A..", "...AD..", "..ADD..", ".AADD.."]};
  K.FOURINAROW = FOURINAROW;
  function board(rows) {
    let s = "";
    rows.forEach((line, r) => line.split("").forEach((ch, c) => { const x = c * 26 + 16, y = r * 26 + 16; s += ch === "." ? K.disc(x, y, 11, false, 1) : K.disc(x, y, 11, ch === "A", 3); }));
    return K.svg(7 * 26 + 6, rows.length * 26 + 6, s);
  }
  K.PICTURES["fourinarow-drop"] = () => board(FOURINAROW.drop);
  K.PICTURES["fourinarow-win"] = () => board(FOURINAROW.win);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
