/* Hashi: the three islands of an L, before and after (task 289). */
(function (K) {
  const HASHI = { rows: 3, cols: 3, islands: [[0, 0, 3], [0, 2, 1], [2, 0, 2]], bridges: [[0, 1, 1], [0, 2, 2]] };
  function draw(bridges) {
    const at = (i) => [HASHI.islands[i][1] * 48 + 20, HASHI.islands[i][0] * 48 + 20];
    let b = "";
    bridges.forEach(function (br) {
      const a = at(br[0]), z = at(br[1]), flat = a[1] === z[1];
      (br[2] === 2 ? [-5, 5] : [0]).forEach(function (d) {
        b += K.line(a[0] + (flat ? 0 : d), a[1] + (flat ? d : 0), z[0] + (flat ? 0 : d), z[1] + (flat ? d : 0), 3);
      });
    });
    HASHI.islands.forEach(function (isl, i) {
      const p = at(i);
      b += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="17" fill="#fff" stroke="' + K.INK + '" stroke-width="2.5"/>' + K.text(p[0], p[1] + 7, isl[2], 20);
    });
    return K.svg(136, 136, b);
  }
  K.HASHI = HASHI;
  K.PICTURES["hashi-solve"] = () => K.pair(draw([]), draw(HASHI.bridges));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
