/* Domino: laying a tile, the last tile (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const DOMINO = {"chain": [[3, 5], [5, 5]], "tile": [5, 2]};
  K.DOMINO = DOMINO;
  const pips = { 0: [], 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  function tiles(list) {
    let s = "";
    list.forEach((t, i) => {
      const x = i * 68 + 2;
      s += '<rect x="' + x + '" y="2" width="64" height="32" rx="5" fill="#fff" stroke="' + K.INK + '" stroke-width="2"/>' + K.line(x + 32, 6, x + 32, 30, 2);
      t.forEach((n, h) => pips[n].forEach((p) => { s += K.disc(x + h * 32 + 8 + (p % 3) * 8, 10 + Math.floor(p / 3) * 8, 2.8, true, 1); }));
    });
    return K.svg(list.length * 68 + 2, 36, s);
  }
  const d = DOMINO;
  K.PICTURES["domino-lay"] = () => K.stack(tiles(d.chain), tiles([d.tile]), tiles(d.chain.concat([d.tile])));
  K.PICTURES["domino-end"] = () => K.group(tiles([[2, 6]]) + K.next + K.mark(true));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
