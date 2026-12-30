/* Halma: camps, a chain of jumps (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const HALMA = {"jump": {"before": ["A....", "D....", ".....", "D....", "....."], "after": [".....", "D....", ".....", "D....", "A...."], "from": [0, 0], "over": [[1, 0], [3, 0]], "to": [4, 0]}};
  K.HALMA = HALMA;
  function camps() {
    const C = typeof HalmaCore !== "undefined" ? HalmaCore : require("../halma-core.js");
    return C.createInitialBoard().map((row) => row.map((v) => (v === "p1" ? "A" : v === "p2" ? "D" : ".")).join(""));
  }
  K.PICTURES["halma-start"] = () => K.board(camps());
  K.PICTURES["halma-jump"] = () => K.board(HALMA.jump.before, [HALMA.jump.from, HALMA.jump.to]);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
