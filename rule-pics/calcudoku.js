/* Calcudoku: cages with target and operation (task 289). Checked by tests/rule-pictures.js. */
(function (K) {
  const DATA = {
    one: { rows: ["31"], areas: ["AA"], labels: { A: "3×" } },
    solved: { rows: ["1234", "3412", "2143", "4321"], areas: ["AABB", "CDDE", "CFGE", "FFGG"], labels: { A: "3+", B: "12×", C: "1−", D: "4×", E: "1−", F: "8+", G: "8×" } }
  };
  function board(p, blank) {
    const seen = {};
    return K.grid(blank ? p.rows.map((r) => r.replace(/./g, " ")) : p.rows, (ch, x, y, c, r, k) => {
      const a = p.areas[r][k], first = !seen[a];
      seen[a] = true;
      return (first ? K.text(x + 12, y + 13, p.labels[a], 11) : "") + (ch === " " ? "" : K.text(x + c / 2 + 3, y + c / 2 + 10, ch, 18));
    }, { size: 40, areas: p.areas });
  }
  K.CALCUDOKU = DATA;
  K.PICTURES["calcudoku-cage"] = () => K.pair(board(DATA.one, true), board(DATA.one));
  K.PICTURES["calcudoku-solved"] = () => board(DATA.solved);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
