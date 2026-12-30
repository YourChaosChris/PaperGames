/* Card Tactics: what a card shows, a capture, reaching home (task 289). Checked by tests/rule-pictures.js. */
(function (K) {
  // "B" our stones (move up), "W" the other side, "x" squares the card allows.
  const CARDTACTICS = {
    cards: ["arrow", "fork"],
    move: { card: "fork", before: [".....", ".W...", "..B..", "....."], to: [1, 1], after: [".....", ".B...", ".....", "....."] },
    home: { before: ["..W..", "..B..", "....."], after: [".....", ".....", "....."] }
  };
  const MOVES = { arrow: [[-1, 0], [-2, 0]], fork: [[-1, -1], [-1, 1]] };
  const draw = (ch, x, y, c) => (ch === "B" || ch === "W") ? K.disc(x + c / 2, y + c / 2, 9, ch === "B") : ch === "x" ? K.disc(x + c / 2, y + c / 2, 4, true) : "";
  const b = (rows) => K.grid(rows, draw);
  // The card drawn as the squares it reaches from the stone in the bottom row.
  function card(id) {
    const rows = [".....", ".....", "..B.."].map((r) => r.split(""));
    MOVES[id].forEach((d) => { rows[2 + d[0]][2 + d[1]] = "x"; });
    return '<span class="rule-pic-win">' + K.grid(rows.map((r) => r.join("")), draw, { size: 20 }) + "</span>";
  }
  K.CARDTACTICS = CARDTACTICS;
  K.PICTURES["cardtactics-cards"] = () => K.group(CARDTACTICS.cards.map(card).join(""));
  K.PICTURES["cardtactics-move"] = () => K.pair(b(CARDTACTICS.move.before), b(CARDTACTICS.move.after));
  K.PICTURES["cardtactics-home"] = () => K.pair(b(CARDTACTICS.home.before), b(CARDTACTICS.home.after) + K.times("1 / 2"));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
