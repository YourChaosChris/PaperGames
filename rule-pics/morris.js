/* Nine men's morris: close a mill and take a stone; two left (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const MORRIS = {"before": {"b": [0, 1], "w": [9, 4]}, "place": 2, "remove": 9, "end": {"b": [0, 1, 2, 12], "w": [4, 14]}};
  K.MORRIS = MORRIS;
  // Points 0-7 outer square, 8-15 middle, 16-23 inner; clockwise from top left.
  const at = (i) => {
    const k = Math.floor(i / 8), p = i % 8, o = 14 + k * 28, m = 98, z = 182 - k * 28;
    return [[o, o], [m, o], [z, o], [z, m], [z, z], [m, z], [o, z], [o, m]][p];
  };
  function board(b, w, gone, mill) {
    let s = "";
    for (let k = 0; k < 3; k++) for (let p = 0; p < 8; p++) { const a = at(k * 8 + p), z = at(k * 8 + ((p + 1) % 8)); s += K.line(a[0], a[1], z[0], z[1], 1.5); }
    for (const p of [1, 3, 5, 7]) { const a = at(p), z = at(16 + p); s += K.line(a[0], a[1], z[0], z[1], 1.5); }
    for (let i = 0; i < 24; i++) s += K.disc(at(i)[0], at(i)[1], 3, true);
    if (mill) s += K.line(at(mill[0])[0], at(mill[0])[1], at(mill[2])[0], at(mill[2])[1], 7);
    b.forEach((i) => { s += K.disc(at(i)[0], at(i)[1], 10, true); });
    w.forEach((i) => { s += K.disc(at(i)[0], at(i)[1], 10, false); });
    if (gone !== undefined) s += K.cross(at(gone)[0], at(gone)[1], 9);
    return K.svg(196, 196, s);
  }
  const M = MORRIS;
  K.PICTURES["morris-mill"] = () => K.stack(board(M.before.b, M.before.w), board(M.before.b.concat(M.place), M.before.w.filter((i) => i !== M.remove), M.remove, [0, 1, 2]));
  K.PICTURES["morris-end"] = () => board(M.end.b, M.end.w);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
