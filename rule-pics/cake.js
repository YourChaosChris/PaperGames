/* Who took the cake: never side by side and the crumb trail (task 289). Checked by tests/rule-pictures.js. */
(function (K) {
  const icons = typeof CakeIcons !== "undefined" ? CakeIcons : require("../cake-icons.js");
  // d dog, c cat, r rabbit, K cake, o crumb.
  const CAKE = {
    wrong: ["d..", ".c.", "..."], right: ["d..", "...", ".c."],
    trail: { rows: ["Ko.r", "do..", "....", "c..."], areas: ["AABB", "AABB", "CCBB", "CCCC"], culprit: "d" }
  };
  const NAME = { d: "dog", c: "cat", r: "rabbit", K: "cake" };
  // Crumbs are the two dots the game itself shows.
  const draw = (ch, x, y, c) => ch === "o" ? K.disc(x + c / 2 - 6, y + c / 2, 3, true, 1) + K.disc(x + c / 2 + 6, y + c / 2, 3, true, 1) : NAME[ch] ? K.nest(icons.svg(NAME[ch], "rule-pic-icon"), x + 2, y + 2, c - 4) : "";
  K.CAKE = CAKE;
  K.PICTURES["cake-side"] = () => K.group(K.grid(CAKE.wrong, draw) + K.mark(false)) + K.group(K.grid(CAKE.right, draw) + K.mark(true));
  K.PICTURES["cake-trail"] = () => K.grid(CAKE.trail.rows, draw, { size: 34, areas: CAKE.trail.areas });
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
