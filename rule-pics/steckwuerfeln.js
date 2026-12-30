/* steckwuerfeln: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const STECKWUERFELN = {"dice": [2, 4]};
  K.STECKWUERFELN = STECKWUERFELN;
  function animal(kind, x, y) {
    const a = ' fill="#fff" stroke="' + K.INK + '" stroke-width="2.2"', k = ' fill="' + K.INK + '"';
    const eyes = K.disc(x - 4, y - 1, 1.6, true, 1) + K.disc(x + 4, y - 1, 1.6, true, 1);
    const ell = (cx, cy, rx, ry, extra) => '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"' + extra + "/>";
    const head = ell(x, y + 2, 11, 10, a) + eyes;
    if (kind === "cat") return '<path d="M' + (x - 10) + " " + (y - 3) + "L" + (x - 10) + " " + (y - 15) + "L" + (x - 2) + " " + (y - 7) + "M" + (x + 10) + " " + (y - 3) + "L" + (x + 10) + " " + (y - 15) + "L" + (x + 2) + " " + (y - 7) + '"' + a + "/>" + head;
    if (kind === "dog") return head + ell(x - 12, y + 1, 4, 10, k) + ell(x + 12, y + 1, 4, 10, k);
    if (kind === "rabbit") return ell(x - 5, y - 12, 3.5, 10, a) + ell(x + 5, y - 12, 3.5, 10, a) + head;
    if (kind === "mouse") return K.disc(x - 10, y - 8, 7, false, 2.2) + K.disc(x + 10, y - 8, 7, false, 2.2) + head;
    if (kind === "pig") return head + ell(x, y + 6, 5.5, 4, a) + K.disc(x - 2, y + 6, 1, true, 1) + K.disc(x + 2, y + 6, 1, true, 1);
    if (kind === "cow") return '<path d="M' + (x - 8) + " " + (y - 5) + "q-9 -1 -7 -10M" + (x + 8) + " " + (y - 5) + 'q9 -1 7 -10"' + a + "/>" + head + ell(x, y + 7, 8, 4, a);
    let dots = "";
    for (const d of [[-13, 0], [-9, -9], [0, -12], [9, -9], [13, 0]]) dots += K.disc(x + d[0], y + d[1] + 2, 4, false, 2);
    if (kind === "sheep") return dots + head;
    if (kind === "paw") return ell(x, y + 6, 8, 7, k) + K.disc(x - 10, y - 3, 3.5, true) + K.disc(x - 3.5, y - 9, 3.5, true) + K.disc(x + 3.5, y - 9, 3.5, true) + K.disc(x + 10, y - 3, 3.5, true);
    return "";
  }
  const box = (x, y, w, h, sw) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="#fff" stroke="' + K.INK + '" stroke-width="' + sw + '"/>';
  function tiles(list, marked) {
    let s = "";
    list.forEach((k, i) => { const x = i * 46 + 3; s += box(x, 3, 40, 40, marked && marked(i, k) ? 4.5 : 1.5) + (k ? animal(k, x + 20, 25) : ""); });
    return K.svg(list.length * 46 + 2, 46, s);
  }
  const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  function dice(list) {
    let s = "";
    list.forEach((n, i) => { const x = i * 42 + 3; s += box(x, 3, 34, 34, 2); PIPS[n].forEach((p) => { s += K.disc(x + 9 + (p % 3) * 8, 12 + Math.floor(p / 3) * 8, 3, true, 1); }); });
    return K.svg(list.length * 42 + 2, 40, s);
  }
  function holes(filled) {
    let s = "";
    for (let n = 2; n <= 12; n++) { const x = (n - 2) * 26 + 13; s += K.disc(x, 13, 9, filled.indexOf(n) >= 0, 2) + K.text(x, 38, String(n), 13); }
    return K.svg(11 * 26, 44, s);
  }
  const d = STECKWUERFELN.dice;
  K.PICTURES["steckwuerfeln-sum"] = () => K.stack(dice(d), holes([d[0] + d[1]]));
  K.PICTURES["steckwuerfeln-two"] = () => holes(d);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
