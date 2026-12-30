/* Line Guards: the lines a guard watches and a solved board (task 289). Checked by tests/rule-pictures.js. */
(function (K) {
  // "G" guard, "x" watched cell. areas: the thick-framed areas.
  const GUARDS = {
    watch: ["x.x.x.", ".xxx..", "xxGxxx", ".xxx..", "x.x.x.", "..x..x"],
    solved: [".G....", "...G..", ".....G", "G.....", "..G...", "....G."],
    areas: ["AABBBB", "AABBCC", "DABCCC", "DDECCC", "DEEEFF", "DEEFFF"]
  };
  const guard = (x, y, c) => K.disc(x + c / 2, y + c / 2, 9, true) + K.disc(x + c / 2, y + c / 2, 3, false, 1);
  const draw = (ch, x, y, c) => ch === "G" ? guard(x, y, c) : ch === "x" ? K.cross(x + c / 2, y + c / 2, 5) : "";
  K.GUARDS = GUARDS;
  K.PICTURES["linienwaechter-watch"] = () => K.grid(GUARDS.watch, draw);
  K.PICTURES["linienwaechter-solved"] = () => K.grid(GUARDS.solved, draw, { areas: GUARDS.areas });
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
