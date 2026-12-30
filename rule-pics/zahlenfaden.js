/* Number thread: the start and the finished line (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const ZAHLENFADEN = {"n": 3, "marks": {"0": 1, "5": 2, "3": 3, "8": 4}, "path": [0, 1, 2, 5, 4, 3, 6, 7, 8]};
  K.ZAHLENFADEN = ZAHLENFADEN;
  function board(path) {
    const C = 34, mid = (i) => i * C + C / 2 + 3;
    const g = K.grid(["...", "...", "..."], () => "", { size: C });
    let b = g.slice(g.indexOf(">") + 1, -6);
    for (let i = 1; i < path.length; i++) b += K.line(mid(path[i - 1] % 3), mid(Math.floor(path[i - 1] / 3)), mid(path[i] % 3), mid(Math.floor(path[i] / 3)), 6);
    for (const i in ZAHLENFADEN.marks) b += K.disc(mid(i % 3), mid(Math.floor(i / 3)), 12, false) + K.text(mid(i % 3), mid(Math.floor(i / 3)) + 6, String(ZAHLENFADEN.marks[i]), 17);
    return K.svg(3 * C + 6, 3 * C + 6, b);
  }
  K.PICTURES["zahlenfaden-start"] = () => board([0, 1]);
  K.PICTURES["zahlenfaden-solved"] = () => board(ZAHLENFADEN.path);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
