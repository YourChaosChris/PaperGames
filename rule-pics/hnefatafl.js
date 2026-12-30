/* Hnefatafl (7 x 7): cut-outs of the board, checked against HnefataflCore
   by tests/rule-pictures.js (task 289). */
(function (K) {
  const HNEFATAFL = {
    capture: { at: [0, 1], before: ["...A.", ".AD..", "....."], move: [[0, 3], [1, 3]], player: "attacker", after: [".....", ".A.A.", "....."], gone: [1, 2] },
    safe: { at: [0, 1], before: ["..D..", ".A.A.", "....."], move: [[0, 2], [1, 2]], player: "defender", after: [".....", ".ADA.", "....."] },
    escape: { at: [0, 0], before: ["#..K", "....", "...."], move: [[0, 3], [0, 0]], player: "defender", after: ["K...", "....", "...."] },
    // The bottom row is the edge of the board.
    surround: { at: [4, 1], before: ["...A.", "..A..", ".AK.."], move: [[0, 3], [2, 3]], player: "attacker", after: [".....", "..A..", ".AKA."] }
  };
  const step = (p) => K.pair(K.board(p.before, p.move), K.board(p.after, null, p.gone));
  K.HNEFATAFL = HNEFATAFL;
  K.PICTURES["hnefatafl-capture"] = () => step(HNEFATAFL.capture);
  K.PICTURES["hnefatafl-safe"] = () => K.group(step(HNEFATAFL.safe) + K.mark(true));
  K.PICTURES["hnefatafl-escape"] = () => step(HNEFATAFL.escape);
  K.PICTURES["hnefatafl-surround"] = () => step(HNEFATAFL.surround);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
