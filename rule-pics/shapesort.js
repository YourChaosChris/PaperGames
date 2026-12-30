/* shapesort: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const SHAPESORT = {"before": [["s", "s", "c", "c"], ["c", "c", "s", "s"], []], "after": [["s", "s"], ["c", "c", "s", "s"], ["c", "c"]]};
  K.SHAPESORT = SHAPESORT;
  function shape(kind, x, y, open) {
    const fill = open ? "#fff" : K.INK, a = ' fill="' + fill + '" stroke="' + K.INK + '" stroke-width="3"';
    if (kind === "c") return '<circle cx="' + x + '" cy="' + y + '" r="11"' + a + "/>";
    if (kind === "s") return '<rect x="' + (x - 10) + '" y="' + (y - 10) + '" width="20" height="20"' + a + "/>";
    return '<path d="M' + x + " " + (y - 12) + "L" + (x + 12) + " " + (y + 10) + "H" + (x - 12) + 'Z"' + a + "/>";
  }
  function tubes(state) {
    let s = "";
    state.forEach((t, i) => { const x = i * 46 + 6; s += '<path d="M' + x + ' 4v112q0 8 8 8h18q8 0 8 -8V4" fill="none" stroke="' + K.INK + '" stroke-width="2.5"/>'; t.forEach((k, j) => { s += shape(k, x + 17, 108 - j * 27); }); });
    return K.svg(state.length * 46 + 4, 130, s);
  }
  K.PICTURES["shapesort-pour"] = () => K.stack(tubes(SHAPESORT.before), tubes(SHAPESORT.after));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
