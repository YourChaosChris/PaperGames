/* Slitherlink: a 0 next to a 3, and a finished loop (task 289). */
(function (K) {
  const C = 40;
  // on: drawn edges ["H", r, c] or ["V", r, c]; off: edges ruled out.
  const STEP = { clues: [[0, 3]], on: [["H", 0, 1], ["H", 1, 1], ["V", 0, 2]], off: [["H", 0, 0], ["H", 1, 0], ["V", 0, 0], ["V", 0, 1]] };
  const LOOP = { clues: [[3, null], [2, 3]], on: [["H", 0, 0], ["V", 0, 0], ["V", 0, 1], ["V", 1, 0], ["H", 1, 1], ["V", 1, 2], ["H", 2, 0], ["H", 2, 1]], off: [] };
  function grid(clues, on, off) {
    const rows = clues.length, cols = clues[0].length, at = (i) => i * C + 8;
    let b = "";
    clues.forEach((row, r) => row.forEach((v, c) => { if (v !== null) b += K.text(at(c) + C / 2, at(r) + C / 2 + 7, v, 20); }));
    const ends = (e) => e[0] === "H" ? [at(e[2]), at(e[1]), at(e[2] + 1), at(e[1])] : [at(e[2]), at(e[1]), at(e[2]), at(e[1] + 1)];
    on.forEach((e) => { const p = ends(e); b += K.line(p[0], p[1], p[2], p[3], 4); });
    off.forEach((e) => {
      const p = ends(e), x = (p[0] + p[2]) / 2, y = (p[1] + p[3]) / 2;
      b += K.line(x - 4, y - 4, x + 4, y + 4, 1.5) + K.line(x + 4, y - 4, x - 4, y + 4, 1.5);
    });
    for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) b += '<circle cx="' + at(c) + '" cy="' + at(r) + '" r="4" fill="' + K.INK + '"/>';
    return K.svg(cols * C + 16, rows * C + 16, b);
  }
  K.SLITHERLINK = { STEP: STEP, LOOP: LOOP };
  K.PICTURES["slitherlink-step"] = () => K.pair(grid(STEP.clues, [], []), grid(STEP.clues, STEP.on, STEP.off));
  K.PICTURES["slitherlink-loop"] = () => grid(LOOP.clues, LOOP.on, LOOP.off);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
