/* Star halma: the star and a jump (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const STERNHALMA = {"line": {"own": [0, 0, 0], "other": [1, -1, 0], "to": [2, -2, 0]}};
  K.STERNHALMA = STERNHALMA;
  function star() {
    const C = typeof SternhalmaCore !== "undefined" ? SternhalmaCore : require("../sternhalma-core.js");
    const board = C.createInitialBoard(), D = 19;
    const xy = C.ALL_CELLS.map(([x, y, z]) => [(x + z / 2) * D, z * D * 0.866, board[C.key(x, y, z)]]);
    const minX = Math.min(...xy.map((p) => p[0])), minY = Math.min(...xy.map((p) => p[1]));
    let s = "";
    xy.forEach(([x, y, v]) => {
      const px = x - minX + 10, py = y - minY + 10;
      s += v ? K.disc(px, py, 7.5, v === "p1", 2) : K.disc(px, py, 3, true);
    });
    return K.svg(Math.ceil(Math.max(...xy.map((p) => p[0])) - minX + 20), Math.ceil(Math.max(...xy.map((p) => p[1])) - minY + 20), s);
  }
  const row = (rows) => K.points(rows);
  K.PICTURES["sternhalma-start"] = () => star();
  K.PICTURES["sternhalma-jump"] = () => K.stack(row(["bwx"]), row(["xwb"]));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
