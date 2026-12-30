/* Forest village: the fields a squirrel reaches, and what a field gives
   alone and shared (task 289). "●" squirrel, "x" reachable. */
(function (K) {
  const C = 34;
  const FOREST = { from: 4, rows: [["x", "x", "x"], ["x", "●", "x"], ["x", "x", "x"]], corner: [["●", "x", "x"], ["x", "x", ""], ["x", "", ""]] };
  function map(rows) {
    let b = "";
    rows.forEach((row, r) => row.forEach((ch, c) => {
      const x = c * C + 3, y = r * C + 3;
      b += '<rect x="' + x + '" y="' + y + '" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="1"/>';
      if (ch === "x") b += '<rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (C - 8) + '" height="' + (C - 8) + '" fill="none" stroke="' + K.INK + '" stroke-width="2.5"/>';
      if (ch === "●") b += '<circle cx="' + (x + C / 2) + '" cy="' + (y + C / 2) + '" r="10" fill="' + K.INK + '"/>';
    }));
    return K.svg(rows[0].length * C + 6, rows.length * C + 6, b);
  }
  K.FOREST = FOREST;
  K.PICTURES["forestvillage-move"] = () => K.group(map(FOREST.rows) + map(FOREST.corner));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
