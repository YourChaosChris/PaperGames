/* Tangram: the seven pieces make a house (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const TANGRAM = {"polys": [[[2, 2], [0, 2], [2, 0]], [[2, 2], [2, 0], [4, 2]], [[1, 2], [2, 2], [3, 3], [2, 3]], [[1, 4], [1, 2], [2, 3]], [[3, 2], [3, 3], [2, 2]], [[2, 4], [1, 4], [2, 3]], [[2, 3], [3, 3], [3, 4], [2, 4]]]};
  K.TANGRAM = TANGRAM;
  function draw(lines) {
    const C = 40, all = TANGRAM.polys.flat();
    const maxX = Math.max(...all.map((p) => p[0])), maxY = Math.max(...all.map((p) => p[1]));
    let s = "";
    TANGRAM.polys.forEach((poly) => {
      s += '<polygon points="' + poly.map((p) => (p[0] * C + 3) + "," + (p[1] * C + 3)).join(" ") + '" fill="' + (lines ? "#fff" : K.INK) + '" stroke="' + K.INK + '" stroke-width="' + (lines ? 2.5 : 1) + '" stroke-linejoin="round"/>';
    });
    return K.svg(maxX * C + 6, maxY * C + 6, s);
  }
  K.PICTURES["tangram-outline"] = () => draw(false);
  K.PICTURES["tangram-done"] = () => draw(true);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
