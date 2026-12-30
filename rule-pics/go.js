/* Go: liberties, a capture and a counted end position (task 289). */
(function (K) {
  const C = 28;
  // "B" black stone, "W" white stone, "x" a marked point.
  const GO = {
    liberties: [".....", "..x..", ".xWx.", "..x..", "....."],
    before: [".....", "..B..", ".BW..", "..B..", "....."], move: [2, 3],
    after: [".....", "..B..", ".B.B.", "..B..", "....."],
    end: [".BxW.", ".BxW.", ".BxW.", ".BxW.", ".BxW."]
  };
  function board(rows, ring) {
    const n = rows.length, at = (i) => i * C + C / 2;
    let b = "";
    for (let i = 0; i < n; i++) b += K.line(at(0), at(i), at(n - 1), at(i), 1.2) + K.line(at(i), at(0), at(i), at(n - 1), 1.2);
    rows.forEach((row, r) => row.split("").forEach((ch, c) => {
      if (ch === "B" || ch === "W") b += '<circle cx="' + at(c) + '" cy="' + at(r) + '" r="12" fill="' + (ch === "B" ? K.INK : "#fff") + '" stroke="' + K.INK + '" stroke-width="2"/>';
      if (ch === "x") b += '<rect x="' + (at(c) - 5) + '" y="' + (at(r) - 5) + '" width="10" height="10" fill="#fff" stroke="' + K.INK + '" stroke-width="2"/>';
    }));
    if (ring) b += '<circle cx="' + at(ring[1]) + '" cy="' + at(ring[0]) + '" r="6" fill="none" stroke="#fff" stroke-width="2"/>';
    return K.svg(n * C, n * C, b);
  }
  K.GO = GO;
  K.PICTURES["go-liberties"] = () => board(GO.liberties);
  K.PICTURES["go-capture"] = () => K.pair(board(GO.before), board(GO.after, GO.move));
  K.PICTURES["go-end"] = () => board(GO.end);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
