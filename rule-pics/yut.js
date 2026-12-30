/* Yut: four sticks, a stack moving together (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const YUT = {"flat": 2};
  K.YUT = YUT;
  function sticks(flat) {
    let s = "";
    for (let i = 0; i < 4; i++) {
      const x = i * 30 + 4;
      s += '<rect x="' + x + '" y="3" width="20" height="58" rx="10" fill="#fff" stroke="' + K.INK + '" stroke-width="2.5"/>';
      if (i < flat) s += K.line(x + 10, 14, x + 10, 50, 2);
      else s += K.cross(x + 10, 22, 5) + K.cross(x + 10, 42, 5);
    }
    return K.svg(120, 64, s);
  }
  const C = 34;
  const field = (i) => '<rect x="' + (i * C + 3) + '" y="3" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="1"/>';
  const stackAt = (i) => K.disc(i * C + 16, 16, 9, true) + K.disc(i * C + 24, 24, 9, false);
  const path = (at) => K.svg(4 * C + 6, C + 6, [0, 1, 2, 3].map(field).join("") + stackAt(at));
  K.PICTURES["yut-throw"] = () => K.group(sticks(YUT.flat) + K.times("= " + YUT.flat));
  K.PICTURES["yut-stack"] = () => K.stack(path(0), path(2));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
