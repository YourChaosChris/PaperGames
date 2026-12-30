/* differences: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const DIFFERENCES = {"left": ["c", "s", "t"], "right": ["c", "s", "t"], "changed": 1};
  K.DIFFERENCES = DIFFERENCES;
  function shape(kind, x, y, open) {
    const fill = open ? "#fff" : K.INK, a = ' fill="' + fill + '" stroke="' + K.INK + '" stroke-width="3"';
    if (kind === "c") return '<circle cx="' + x + '" cy="' + y + '" r="11"' + a + "/>";
    if (kind === "s") return '<rect x="' + (x - 10) + '" y="' + (y - 10) + '" width="20" height="20"' + a + "/>";
    return '<path d="M' + x + " " + (y - 12) + "L" + (x + 12) + " " + (y + 10) + "H" + (x - 12) + 'Z"' + a + "/>";
  }
  function picture(open, ring) {
    let s = '<rect x="3" y="3" width="134" height="56" fill="#fff" stroke="' + K.INK + '" stroke-width="2"/>';
    DIFFERENCES.left.forEach((k, i) => {
      const x = 26 + i * 44;
      s += shape(k, x, 31, open && i === DIFFERENCES.changed);
      if (ring && i === DIFFERENCES.changed) s += '<circle cx="' + x + '" cy="31" r="19" fill="none" stroke="' + K.INK + '" stroke-width="4"/>';
    });
    return K.svg(140, 62, s);
  }
  K.PICTURES["differences-two"] = () => K.stack(picture(false), picture(true));
  K.PICTURES["differences-found"] = () => K.stack(picture(false, true), picture(true, true));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
