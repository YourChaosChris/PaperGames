/* Peg solitaire: a jump, one peg left (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const PEGSOLITAIRE = {"jump": {"before": "pp.", "after": "..p"}};
  K.PEGSOLITAIRE = PEGSOLITAIRE;
  const row = (t) => K.grid([t], (ch, x, y, c) => (ch === "p" ? K.disc(x + c / 2, y + c / 2, 11, true) : K.disc(x + c / 2, y + c / 2, 11, false, 1)));
  K.PICTURES["pegsolitaire-jump"] = () => K.stack(row(PEGSOLITAIRE.jump.before), row(PEGSOLITAIRE.jump.after));
  K.PICTURES["pegsolitaire-one"] = () => {
    const rows = ["  ...  ", "  ...  ", ".......", "...p...", ".......", "  ...  ", "  ...  "], C = 24;
    let s = "";
    rows.forEach((line, r) => line.split("").forEach((ch, c) => { if (ch !== " ") s += K.disc(c * C + 14, r * C + 14, 8, ch === "p", 1.5); }));
    return K.svg(7 * C + 4, 7 * C + 4, s);
  };
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
