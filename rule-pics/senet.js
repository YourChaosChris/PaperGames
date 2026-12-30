/* Senet: the track, the sticks, hitting (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const SENET = {"sticks": [1, 1, 1, 0], "hit": {"from": 2, "to": 4, "roll": 2}, "special": [15, 26]};
  K.SENET = SENET;
  K.PICTURES["senet-track"] = () => {
    const C = 28;
    let s = "";
    for (let n = 1; n <= 30; n++) {
      const r = Math.floor((n - 1) / 10), k = (n - 1) % 10, c = r === 1 ? 9 - k : k, x = c * C + 2, y = r * C + 2;
      s += '<rect x="' + x + '" y="' + y + '" width="' + C + '" height="' + C + '" fill="#fff" stroke="' + K.INK + '" stroke-width="' + (SENET.special.indexOf(n) >= 0 ? 4 : 1.2) + '"/>';
      s += K.text(x + C / 2, y + C / 2 + 4, String(n), 12);
    }
    return K.svg(10 * C + 4, 3 * C + 4, s);
  };
  K.PICTURES["senet-sticks"] = () => {
    const stick = (x, up) => '<rect x="' + x + '" y="3" width="14" height="46" rx="7" fill="#fff" stroke="' + K.INK + '" stroke-width="2"/>' + (up ? K.disc(x + 7, 26, 4, true) : "");
    const set = (list) => K.svg(list.length * 22 + 2, 52, list.map((u, i) => stick(i * 22 + 4, u)).join(""));
    const n = SENET.sticks.filter(Boolean).length;
    return K.group(set(SENET.sticks) + K.times("= " + n)) + K.group(set([0, 0, 0, 0]) + K.times("= 6"));
  };
  K.PICTURES["senet-hit"] = () => {
    const row = (list) => K.grid([list], (ch, x, y, c) => (ch === "a" || ch === "d" ? K.disc(x + c / 2, y + c / 2, 11, ch === "a") : ""));
    return K.stack(row("a.d."), row("d.a."));
  };
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
