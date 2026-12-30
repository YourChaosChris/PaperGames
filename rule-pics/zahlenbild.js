/* Number picture: dots joined in order make a house (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const ZAHLENBILD = {"dots": [[18, 88], [18, 67], [18, 46], [34, 30], [50, 14], [66, 30], [82, 46], [82, 67], [82, 88], [66, 88], [50, 88], [34, 88]], "upto": 6};
  K.ZAHLENBILD = ZAHLENBILD;
  function draw(upto, closed) {
    const d = ZAHLENBILD.dots, k = 2.4;
    const pt = (p) => [p[0] * k, p[1] * k];
    let s = "";
    for (let i = 1; i < upto; i++) s += K.line(pt(d[i - 1])[0], pt(d[i - 1])[1], pt(d[i])[0], pt(d[i])[1], 2.5);
    if (closed) s += K.line(pt(d[d.length - 1])[0], pt(d[d.length - 1])[1], pt(d[0])[0], pt(d[0])[1], 2.5);
    else d.forEach((p, i) => {
      const q = pt(p), off = p[0] < 50 ? -12 : 12;
      s += K.disc(q[0], q[1], 4, i < upto) + K.text(q[0] + off, q[1] - 5, String(i + 1), 11);
    });
    return K.svg(100 * k, 100 * k, s);
  }
  K.PICTURES["zahlenbild-part"] = () => draw(ZAHLENBILD.upto, false);
  K.PICTURES["zahlenbild-done"] = () => draw(ZAHLENBILD.dots.length, true);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
