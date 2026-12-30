/* Killer Sudoku: cage sums, no digit twice in a cage (task 289). Checked by tests/rule-pictures.js. */
(function (K) {
  const DATA = {
    one: { rows: ["31"], areas: ["AA"], labels: { A: "4" } },
    solved: { rows: ["534", "672", "198"], areas: ["AAB", "CDB", "CDD"], labels: { A: "8", B: "6", C: "7", D: "24" } }
  };
  function board(p, blank) {
    const seen = {};
    return K.grid(blank ? p.rows.map((r) => r.replace(/./g, " ")) : p.rows, (ch, x, y, c, r, k) => {
      const a = p.areas[r][k], first = !seen[a];
      seen[a] = true;
      return (first ? K.text(x + 12, y + 13, p.labels[a], 11) : "") + (ch === " " ? "" : K.text(x + c / 2 + 3, y + c / 2 + 10, ch, 18));
    }, { size: 40, areas: p.areas, dashed: true });
  }
  K.KILLERSUDOKU = DATA;
  K.PICTURES["killersudoku-cage"] = () => K.pair(board(DATA.one, true), board(DATA.one));
  K.PICTURES["killersudoku-solved"] = () => board(DATA.solved);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
