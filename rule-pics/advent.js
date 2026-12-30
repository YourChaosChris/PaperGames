/* Advent calendar: solved, open and closed doors (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const ADVENT = {"doors": ["done", "open", "closed"]};
  K.ADVENT = ADVENT;
  K.PICTURES["advent-doors"] = () => {
    let s = "";
    ADVENT.doors.forEach((state, i) => {
      const x = i * 56 + 4;
      s += '<rect x="' + x + '" y="4" width="44" height="52" fill="#fff" stroke="' + K.INK + '" stroke-width="' + (state === "open" ? 4 : 2) + '"' + (state === "closed" ? ' stroke-dasharray="5 4"' : "") + "/>";
      if (state === "closed") for (let k = 1; k < 5; k++) s += K.line(x + 3, 4 + k * 10, x + 11, 4 + k * 10 - 8, 1);
      s += K.text(x + 22, 34, String(i + 1), 19);
      if (state === "done") s += K.line(x + 12, 45, x + 19, 51, 3) + K.line(x + 19, 51, x + 33, 40, 3);
    });
    return K.svg(ADVENT.doors.length * 56 + 4, 60, s);
  };
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
