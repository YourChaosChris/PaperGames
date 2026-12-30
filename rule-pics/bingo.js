/* bingo: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const BINGO = {"card": [4, 17, 32, 8, 21, 40, 12, 29, 44], "drawn": [8, 21, 40]};
  K.BINGO = BINGO;
  function card(marked) {
    let s = "";
    BINGO.card.forEach((n, i) => {
      const x = (i % 3) * 38 + 3, y = Math.floor(i / 3) * 38 + 3;
      s += '<rect x="' + x + '" y="' + y + '" width="38" height="38" fill="#fff" stroke="' + K.INK + '" stroke-width="1"/>' + K.text(x + 19, y + 25, String(n), 16);
      if (marked.indexOf(n) >= 0) s += '<circle cx="' + (x + 19) + '" cy="' + (y + 19) + '" r="15" fill="none" stroke="' + K.INK + '" stroke-width="3"/>';
    });
    return K.svg(120, 120, s);
  }
  K.PICTURES["bingo-mark"] = () => card([BINGO.drawn[0]]);
  K.PICTURES["bingo-win"] = () => card(BINGO.drawn);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
