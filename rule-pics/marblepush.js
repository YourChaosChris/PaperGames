/* Marble brink: a step and a push over the edge (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const MARBLEPUSH = {"step": {"before": "bb..", "after": ".bb."}, "push": {"before": "bbbww", "after": ".bbbw"}};
  K.MARBLEPUSH = MARBLEPUSH;
  // One line of the board; the thick bar on the right is the edge.
  function line(t, edge) {
    const C = 30;
    let s = "";
    t.split("").forEach((ch, i) => { const x = i * C + 16; s += ch === "." ? K.disc(x, 16, 4, true) : K.disc(x, 16, 12, ch === "b"); });
    if (edge) s += K.line(t.length * C + 3, 2, t.length * C + 3, 30, 5);
    return K.svg(t.length * C + 8, 32, s);
  }
  const d = MARBLEPUSH;
  K.PICTURES["marblepush-step"] = () => K.stack(line(d.step.before), line(d.step.after));
  K.PICTURES["marblepush-push"] = () => K.stack(line(d.push.before, true), line(d.push.after, true));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
