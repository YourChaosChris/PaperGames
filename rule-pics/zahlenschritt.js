/* Number step: cards one lower and one higher (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const ZAHLENSCHRITT = {"mids": [3, 0, 5], "max": 5, "card": [2, 4]};
  K.ZAHLENSCHRITT = ZAHLENSCHRITT;
  // Rows of three fields; a hatched field can never be filled and counts.
  function sheet(rows) {
    return K.grid(rows.map((r) => [0, 1, 2]), (col, x, y, c, r) => {
      const v = rows[r][col];
      if (v === "#") { let h = ""; for (let k = 8; k < c * 2; k += 8) h += K.line(x + Math.max(0, k - c), y + Math.min(k, c), x + Math.min(k, c), y + Math.max(0, k - c), 1); return h; }
      if (v === "") return "";
      return (col === 1 ? "" : K.disc(x + c / 2, y + c / 2, 12, false, 1.5)) + K.text(x + c / 2, y + c / 2 + 6, String(v), 17);
    }, { size: 32 });
  }
  K.PICTURES["zahlenschritt-place"] = () => K.pair(sheet([["", 3, ""], ["#", 0, ""], ["", 5, "#"]]), sheet([[2, 3, 4], ["#", 0, ""], ["", 5, "#"]]));
  K.PICTURES["zahlenschritt-full"] = () => sheet([[2, 3, 4], ["#", 0, 1], [4, 5, "#"]]);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
