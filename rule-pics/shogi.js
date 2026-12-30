/* Shogi: how a pawn promotes, and a captured piece coming back (task 289). */
(function (K) {
  const C = 36;
  const PIECES = typeof SHOGI_PIECE_SVG !== "undefined" ? SHOGI_PIECE_SVG : require("../shogi-pieces.js");
  // rows: the pieces on a narrow strip of the board ("" empty, "-b" White's).
  const SHOGI = {
    promote: { before: ["", "", "", "P"], after: ["", "", "+P", ""], zone: 3 },
    capture: { before: ["S-", "R"], after: ["R", ""], hand: ["S"] },
    drop: { before: ["", "", ""], after: ["", "S", ""], hand: ["S"] }
  };
  function piece(type, x, y) {
    const white = type.endsWith("-"), t = type.replace("-", "");
    const g = '<path d="M18 2L30 8L33 34H3L6 8Z" fill="#fff" stroke="' + K.INK + '" stroke-width="1.8"/>' +
      PIECES[t].replace("<svg ", '<svg x="5" y="8" width="26" height="26" ');
    return '<g transform="translate(' + x + " " + y + ")" + (white ? " rotate(180 18 18)" : "") + '">' + g + "</g>";
  }
  // zone: how many rows from the top belong to the promotion zone.
  function strip(rows, zone) {
    let b = "";
    rows.forEach((t, r) => {
      b += '<rect x="2" y="' + (r * C + 2) + '" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="1"/>';
      if (t) b += piece(t, 2, r * C + 2);
    });
    if (zone) b += K.line(0, zone * C + 2, C + 4, zone * C + 2, 4);
    return K.svg(C + 4, rows.length * C + 4, b);
  }
  const hand = (list) => K.svg(C + 4, C + 4, '<rect x="1" y="1" width="' + (C + 2) + '" height="' + (C + 2) + '" rx="6" fill="#fff" stroke="' + K.INK + '" stroke-width="1.5" stroke-dasharray="4 3"/>' + list.map((t) => piece(t, 2, 2)).join(""));
  K.SHOGI = SHOGI;
  K.PICTURES["shogi-promote"] = () => K.pair(strip(SHOGI.promote.before, 3), strip(SHOGI.promote.after, 3));
  K.PICTURES["shogi-drop"] = () => K.group(K.pair(strip(SHOGI.capture.before), strip(SHOGI.capture.after) + hand(SHOGI.capture.hand))) +
    K.group(K.pair(hand(SHOGI.drop.hand), strip(SHOGI.drop.after)));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
