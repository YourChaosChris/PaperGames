/* shadowmatch: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const SHADOWMATCH = {"picture": "t", "shadows": ["c", "t", "s"], "right": 1};
  K.SHADOWMATCH = SHADOWMATCH;
  function shape(kind, x, y, open) {
    const fill = open ? "#fff" : K.INK, a = ' fill="' + fill + '" stroke="' + K.INK + '" stroke-width="3"';
    if (kind === "c") return '<circle cx="' + x + '" cy="' + y + '" r="11"' + a + "/>";
    if (kind === "s") return '<rect x="' + (x - 10) + '" y="' + (y - 10) + '" width="20" height="20"' + a + "/>";
    return '<path d="M' + x + " " + (y - 12) + "L" + (x + 12) + " " + (y + 10) + "H" + (x - 12) + 'Z"' + a + "/>";
  }
  function row(list, boxed, crossed) {
    let s = "";
    list.forEach((k, i) => {
      const x = i * 46 + 6;
      s += '<rect x="' + x + '" y="6" width="38" height="44" rx="5" fill="#fff" stroke="' + K.INK + '" stroke-width="2"/>';
      if (i === boxed) s += '<rect x="' + (x - 4) + '" y="2" width="46" height="52" rx="7" fill="none" stroke="' + K.INK + '" stroke-width="2"/>';
      if (k) s += shape(k, x + 19, 29);
      if (i === crossed) s += K.line(x + 4, 10, x + 34, 46, 3);
    });
    return K.svg(list.length * 46 + 10, 58, s);
  }
  K.PICTURES["shadowmatch-picture"] = () => K.svg(40, 40, shape(SHADOWMATCH.picture, 20, 20, true));
  K.PICTURES["shadowmatch-shadows"] = () => row(SHADOWMATCH.shadows, SHADOWMATCH.right);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
