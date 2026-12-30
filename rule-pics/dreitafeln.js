/* Three boards: a card names the field; two boards win (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const DREITAFELN = {"card": 5, "before": [[0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0]], "after": [[0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 1, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0]], "won": [[1, 1, 1, 2, 2, 0, 0, 0, 0], [2, 0, 0, 0, 0, 0, 0, 0, 0], [1, 2, 0, 0, 1, 0, 0, 2, 1]]};
  K.DREITAFELN = DREITAFELN;
  function tafel(cells) {
    return K.grid(["123", "456", "789"], (ch, x, y, c) => {
      const v = cells[Number(ch) - 1], mx = x + c / 2, my = y + c / 2;
      if (v === 1) return K.cross(mx, my, 7);
      if (v === 2) return '<circle cx="' + mx + '" cy="' + my + '" r="8" fill="none" stroke="' + K.INK + '" stroke-width="3"/>';
      return K.text(mx, my + 5, ch, 13);
    }, { size: 24 });
  }
  const row = (boards) => '<span class="rule-pic-pair">' + boards.map(tafel).join("") + "</span>";
  K.PICTURES["dreitafeln-card"] = () => K.stack('<span class="rule-pic-pair">' + K.svg(34, 46, '<rect x="2" y="2" width="30" height="42" rx="4" fill="#fff" stroke="' + K.INK + '" stroke-width="2.5"/>' + K.text(17, 30, DREITAFELN.card, 20)) + "</span>", row(DREITAFELN.after));
  K.PICTURES["dreitafeln-won"] = () => row(DREITAFELN.won);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
