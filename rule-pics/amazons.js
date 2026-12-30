/* Amazons: move, shoot, shut in (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const AMAZONS = {"move": {"before": [".....", ".....", ".....", ".....", "D...."], "move": [[4, 0], [1, 3]], "after": [".....", "...D.", ".....", ".....", "....."]}, "shoot": {"before": [".....", "...D.", ".....", ".....", "....."], "move": [[1, 3], [4, 3]], "after": [".....", "...D.", ".....", ".....", "...#."]}, "stuck": ["A#...", "##...", "....."]};
  K.AMAZONS = AMAZONS;
  const step = (s) => K.pair(K.board(s.before, s.move), K.board(s.after));
  K.PICTURES["amazons-move"] = () => step(AMAZONS.move);
  K.PICTURES["amazons-shoot"] = () => step(AMAZONS.shoot);
  K.PICTURES["amazons-stuck"] = () => K.board(AMAZONS.stuck);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
