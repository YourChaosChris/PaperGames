/* Rings: one turn lines up the shapes (task 289). Checked by tests/rule-pictures.js. */
(function (K) {
  // Two rings of 8 fields, read clockwise from the top; shapes 0 to 3.
  const RINGS = { rings: [[0, 1, 2, 3, 0, 1, 2, 3], [1, 2, 3, 0, 1, 2, 3, 0]], coupled: false, before: [0, 0], after: [0, 1] };
  function shape(n, x, y) {
    if (n === 0) return K.disc(x, y, 7, true);
    if (n === 1) return K.disc(x, y, 7, false);
    if (n === 2) return '<path d="M' + x + " " + (y - 8) + "L" + (x + 8) + " " + (y + 7) + "H" + (x - 8) + 'Z" fill="' + K.INK + '"/>';
    return '<rect x="' + (x - 6) + '" y="' + (y - 6) + '" width="12" height="12" fill="#fff" stroke="' + K.INK + '" stroke-width="2.5"/>';
  }
  function picture(offsets) {
    const m = 80;
    let b = "";
    [26, 52, 78].forEach((r) => { b += '<circle cx="' + m + '" cy="' + m + '" r="' + r + '" fill="none" stroke="' + K.INK + '" stroke-width="1.2"/>'; });
    for (let j = 0; j < 8; j++) {
      const a = (j + 0.5) * Math.PI / 4, ux = Math.sin(a), uy = -Math.cos(a);
      b += K.line(m + 26 * ux, m + 26 * uy, m + 78 * ux, m + 78 * uy, 1.2, ' stroke-dasharray="4 3"');
      [39, 65].forEach((r, k) => {
        const t = j * Math.PI / 4;
        b += shape(RINGS.rings[k][(((j - offsets[k]) % 8) + 8) % 8], Math.round(m + r * Math.sin(t)), Math.round(m - r * Math.cos(t)));
      });
    }
    return K.svg(160, 160, b);
  }
  K.RINGS = RINGS;
  K.PICTURES["rings-turn"] = () => K.pair(picture(RINGS.before), picture(RINGS.after));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
