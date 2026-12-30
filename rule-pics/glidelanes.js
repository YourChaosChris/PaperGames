/* Glide lanes: a blocked arrow and a free one (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const GLIDELANES = {"rows": 3, "cols": 3, "arrows": [{"cells": [3, 4], "dir": 1}, {"cells": [2, 5], "dir": 2}]};
  K.GLIDELANES = GLIDELANES;
  const C = 34;
  function board(list) {
    const d = GLIDELANES, mid = (i) => [(i % d.cols) * C + 3 + C / 2, Math.floor(i / d.cols) * C + 3 + C / 2];
    let s = "";
    for (let i = 0; i < d.rows * d.cols; i++) s += '<rect x="' + (mid(i)[0] - C / 2) + '" y="' + (mid(i)[1] - C / 2) + '" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="0.7"/>';
    list.forEach((a) => {
      const from = mid(a.cells[0]), to = mid(a.cells[a.cells.length - 1]);
      const tip = [to[0] + [0, 1, 0, -1][a.dir] * 11, to[1] + [-1, 0, 1, 0][a.dir] * 11];
      s += K.arrow(from[0], from[1], tip[0], tip[1]);
    });
    return K.svg(d.cols * C + 6, d.rows * C + 6, s);
  }
  K.PICTURES["glidelanes-block"] = () => board(GLIDELANES.arrows);
  K.PICTURES["glidelanes-free"] = () => board(GLIDELANES.arrows.slice(0, 1));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
