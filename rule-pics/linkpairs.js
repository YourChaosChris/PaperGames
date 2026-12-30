/* linkpairs: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const LINKPAIRS = {"size": 3, "ends": [[0, 6], [1, 8]], "paths": [[0, 3, 6], [1, 2, 5, 4, 7, 8]]};
  K.LINKPAIRS = LINKPAIRS;
  const C = 40;
  function board(lines) {
    const n = LINKPAIRS.size, at = (i) => [(i % n) * C + 3 + C / 2, Math.floor(i / n) * C + 3 + C / 2];
    let s = "";
    for (let i = 0; i < n * n; i++) { const p = at(i); s += '<rect x="' + (p[0] - C / 2) + '" y="' + (p[1] - C / 2) + '" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="1"/>'; }
    if (lines) LINKPAIRS.paths.forEach((path) => { for (let k = 1; k < path.length; k++) { const a = at(path[k - 1]), b = at(path[k]); s += K.line(a[0], a[1], b[0], b[1], 6); } });
    LINKPAIRS.ends.forEach((pair, v) => pair.forEach((i) => { const p = at(i); s += K.disc(p[0], p[1], 13, false, 2.5) + K.text(p[0], p[1] + 6, String(v + 1), 16); }));
    return K.svg(n * C + 6, n * C + 6, s);
  }
  K.PICTURES["linkpairs-start"] = () => board(false);
  K.PICTURES["linkpairs-done"] = () => board(true);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
