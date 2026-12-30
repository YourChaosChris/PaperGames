/* Devil's seven: a run for a bonus, a double number busts (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const TEUFELSIEBEN = {"run": [3, 4, 5, 6], "bust": [8, 5, 8]};
  K.TEUFELSIEBEN = TEUFELSIEBEN;
  function row(list, crossed) {
    let s = "";
    list.forEach((n, i) => {
      const x = i * 38 + 3;
      s += '<rect x="' + x + '" y="3" width="32" height="44" rx="4" fill="#fff" stroke="' + K.INK + '" stroke-width="2"/>' + K.text(x + 16, 32, String(n), 19);
    });
    if (crossed) s += K.cross(list.length * 38 + 18, 25, 13);
    return K.svg(list.length * 38 + (crossed ? 40 : 4), 50, s);
  }
  K.PICTURES["teufelsieben-run"] = () => K.group(row(TEUFELSIEBEN.run) + K.times("18 + 10 = 28"));
  K.PICTURES["teufelsieben-bust"] = () => row(TEUFELSIEBEN.bust, true);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
