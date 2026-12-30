/* Chess: the knight's move, castling, a mate (task 289). Checked by tests/rule-pictures.js. */
(function (K) {
  const icons = typeof PieceIcons !== "undefined" ? PieceIcons : require("../pieces.js");
  // Ranks from the top; capitals are White, "x" marks a square.
  const CHESS = {
    knight: [".....", ".x.x.", "x...x", "..N..", "x...x"],
    castle: { before: ["....K..R"], after: [".....RK."] },
    mate: ["......k.", ".....ppp", "........", "R......."],
    mated: ["R.....k.", ".....ppp", "........", "........"]
  };
  const draw = (ch, x, y, c) => ch === "x" ? K.disc(x + c / 2, y + c / 2, 4, true) : ch === "." ? "" : K.nest(icons[ch], x + 1, y + 1, c - 2);
  const b = (rows) => K.grid(rows, draw);
  K.CHESS = CHESS;
  K.PICTURES["chess-knight"] = () => b(CHESS.knight);
  K.PICTURES["chess-castle"] = () => K.stack([b(CHESS.castle.before), b(CHESS.castle.after)]);
  K.PICTURES["chess-mate"] = () => K.pair(b(CHESS.mate), b(CHESS.mated));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
