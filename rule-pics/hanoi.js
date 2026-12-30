/* hanoi: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const HANOI = {"start": [[3, 2, 1], [], []], "step": [[3, 2], [], [1]], "done": [[], [], [3, 2, 1]]};
  K.HANOI = HANOI;
  function pegs(state) {
    let s = K.line(3, 62, 213, 62, 3);
    state.forEach((peg, i) => {
      const x = i * 70 + 38;
      s += K.line(x, 12, x, 62, 3);
      peg.forEach((size, k) => { const w = 14 + size * 14; s += '<rect x="' + (x - w / 2) + '" y="' + (49 - k * 13) + '" width="' + w + '" height="12" rx="5" fill="#fff" stroke="' + K.INK + '" stroke-width="2.5"/>'; });
    });
    return K.svg(216, 68, s);
  }
  K.PICTURES["hanoi-step"] = () => K.stack(pegs(HANOI.start), pegs(HANOI.step));
  K.PICTURES["hanoi-done"] = () => pegs(HANOI.done);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
