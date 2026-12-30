/* Surakarta: a quiet step and a capture round a loop (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const SURAKARTA = {"step": {"rows": [".....", ".xxx.", ".xwx.", ".xxx.", "....."]}, "loop": {"white": [1, 3], "black": [3, 1]}};
  K.SURAKARTA = SURAKARTA;
  const S = 30, m = (i) => S + i * S + 8;
  function board(stones, path) {
    let b = "";
    for (let i = 0; i < 6; i++) b += K.line(m(0), m(i), m(5), m(i), 1.2) + K.line(m(i), m(0), m(i), m(5), 1.2);
    const arc = (x1, y1, x2, y2, width) => '<path d="M' + x1 + " " + y1 + "A" + S + " " + S + " 0 1 1 " + x2 + " " + y2 + '" fill="none" stroke="' + K.INK + '" stroke-width="' + width + '"/>';
    b += arc(m(0), m(1), m(1), m(0), 1.2) + arc(m(4), m(0), m(5), m(1), 1.2) + arc(m(1), m(5), m(0), m(4), 1.2) + arc(m(5), m(4), m(4), m(5), 1.2);
    // The way of the capture: along row 2, round the top left loop, down column 2.
    if (path) b += K.line(m(path.white[1]), m(1), m(0), m(1), 4) + arc(m(0), m(1), m(1), m(0), 4) + K.line(m(1), m(0), m(1), m(path.black[0]), 4);
    stones.forEach((s) => { b += K.disc(m(s[1]), m(s[0]), 11, s[2] === "b"); });
    return K.svg(5 * S + 2 * S + 16, 5 * S + 2 * S + 16, b);
  }
  K.PICTURES["surakarta-step"] = () => K.points(SURAKARTA.step.rows);
  K.PICTURES["surakarta-loop"] = () => {
    const l = SURAKARTA.loop;
    return K.pair(board([l.white.concat("w"), l.black.concat("b")], l), board([l.black.concat("w")]));
  };
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
