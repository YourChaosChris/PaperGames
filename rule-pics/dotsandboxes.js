/* dotsandboxes: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const DOTSANDBOXES = {"before": ["h0", "v0", "h2"], "last": "v1"};
  K.DOTSANDBOXES = DOTSANDBOXES;
  const E = { h0: [0, 0, 1, 0], h2: [0, 1, 1, 1], v0: [0, 0, 0, 1], v1: [1, 0, 1, 1] };
  const C = 44;
  function board(lines, mark) {
    let s = "";
    lines.forEach((k) => { const e = E[k]; s += K.line(e[0] * C + 8, e[1] * C + 8, e[2] * C + 8, e[3] * C + 8, 4); });
    for (let x = 0; x < 3; x++) for (let y = 0; y < 2; y++) s += K.disc(x * C + 8, y * C + 8, 4, true);
    if (mark) s += K.cross(C / 2 + 8, C / 2 + 8, 11);
    return K.svg(2 * C + 16, C + 16, s);
  }
  K.PICTURES["dotsandboxes-line"] = () => board(DOTSANDBOXES.before);
  K.PICTURES["dotsandboxes-box"] = () => board(DOTSANDBOXES.before.concat(DOTSANDBOXES.last), true);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
