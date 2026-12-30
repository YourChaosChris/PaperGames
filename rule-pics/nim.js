/* nim: pictures for the short rules (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const NIM = {"heaps": [3, 4, 5], "take": 2};
  K.NIM = NIM;
  function heaps(list, gone) {
    let s = "";
    list.forEach((n, r) => { for (let i = 0; i < n; i++) { const x = i * 30 + 16, y = r * 30 + 16; s += K.disc(x, y, 11, true); if (gone && r === gone[0] && i >= n - gone[1]) s += K.disc(x, y, 12, false, 2) + K.cross(x, y, 8); } });
    return K.svg(5 * 30 + 4, list.length * 30 + 4, s);
  }
  K.PICTURES["nim-take"] = () => heaps(NIM.heaps, [2, NIM.take]);
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
