/* Crate pusher: push, solved, stuck in a corner (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const CRATEPUSHER = {"push": {"before": ["######", "#@$.o#", "######"], "after": ["######", "#.@$o#", "######"], "solved": ["######", "#..@$#", "######"]}, "stuck": ["#####", "#$..#", "#@..#", "#..o#", "#####"]};
  K.CRATEPUSHER = CRATEPUSHER;
  // "$" crate, "o" goal, "@" you, "#" wall; a crate on a goal is shown by "*".
  const board = (rows) => K.grid(rows, (ch, x, y, c) => {
    const m = x + c / 2, n = y + c / 2;
    const box = (s, fill, width) => '<rect x="' + (m - s / 2) + '" y="' + (n - s / 2) + '" width="' + s + '" height="' + s + '" fill="' + fill + '" stroke="' + K.INK + '" stroke-width="' + width + '"/>';
    if (ch === "#") return box(c, K.INK, 1);
    if (ch === "@") return K.disc(m, n, 9, true);
    if (ch === "o") return box(10, "#fff", 2.5);
    if (ch === "$" || ch === "*") return box(22, "#fff", 2.5) + K.cross(m, n, 11) + (ch === "*" ? box(10, "#fff", 2.5) : "");
    return "";
  });
  const p = CRATEPUSHER.push;
  K.PICTURES["cratepusher-push"] = () => K.stack(board(p.before), board(p.after));
  K.PICTURES["cratepusher-solved"] = () => board(["######", "#..@*#", "######"]);
  K.PICTURES["cratepusher-stuck"] = () => board(CRATEPUSHER.stuck);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
