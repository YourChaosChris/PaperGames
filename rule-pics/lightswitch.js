/* Light switch: one press changes a cross of five (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const LIGHTSWITCH = {"off": [".....", ".....", ".....", ".....", "....."], "cross": [".....", "..L..", ".LLL.", "..L..", "....."], "corner": ["LL...", "L....", ".....", ".....", "....."]};
  K.LIGHTSWITCH = LIGHTSWITCH;
  const grid = (rows) => K.grid(rows, (ch, x, y, c) => (ch === "L" ? K.disc(x + c / 2, y + c / 2, 8, true) : ""), { size: 26 });
  K.PICTURES["lightswitch-press"] = () => K.pair(grid(LIGHTSWITCH.off), grid(LIGHTSWITCH.cross));
  K.PICTURES["lightswitch-corner"] = () => K.pair(grid(LIGHTSWITCH.off), grid(LIGHTSWITCH.corner));
  K.PICTURES["lightswitch-solved"] = () => K.pair(grid(LIGHTSWITCH.cross), grid(LIGHTSWITCH.off));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
