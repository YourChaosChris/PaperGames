/* mahjong: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const MAHJONG = {"row": ["A", "B", "A"]};
  K.MAHJONG = MAHJONG;
  function tile(x, y, ch, thick) {
    let s = '<rect x="' + x + '" y="' + y + '" width="36" height="48" rx="5" fill="#fff" stroke="' + K.INK + '" stroke-width="' + (thick ? 4 : 2) + '"/>';
    s += ch === "A" ? K.disc(x + 18, y + 24, 9, true) : '<rect x="' + (x + 10) + '" y="' + (y + 16) + '" width="16" height="16" fill="' + K.INK + '"/>';
    return s;
  }
  K.PICTURES["mahjong-free"] = () => K.svg(116, 56, MAHJONG.row.map((ch, i) => tile(4 + i * 36, 4, ch, i !== 1)).join(""));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
