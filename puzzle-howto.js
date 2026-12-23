/* puzzle-howto.js: the picture explanation (howto.js) of Futoshiki,
   Skyscrapers and Calcudoku (task 280). Loaded on those three pages after
   howto.js; the page is told apart by its address. Three steps each, text in
   i18n.js (fu_/sk_/ca_howto_n). The panel opens until the first number is
   entered on this device. */
(function () {
  if (typeof Howto === "undefined") return;
  const slug = (window.location.pathname.split("/").pop() || "").replace(/\.html$/, "");
  const G = Howto.grid, S = Howto.sign, T = Howto.tile, A = Howto.arrow;
  const SETS = {
    futoshiki: { actions: ["futoshiki-numpad"], steps: [
      { pics: G(["123", "231", "312"], null, 24), key: "fu_howto_1" },
      { pics: T("2", "", 32) + S("&lt;") + T("4", "", 32), key: "fu_howto_2" },
      { pics: G(["1..", ".3.", "..2"], null, 24), key: "fu_howto_3" }
    ] },
    skyscrapers: { actions: ["skyscrapers-numpad"], steps: [
      { pics: G(["123", "231", "312"], null, 24), key: "sk_howto_1" },
      { pics: S("2") + A() + G(["213"], null, 28), key: "sk_howto_2" },
      { pics: S("1") + A() + G(["3.."], null, 28), key: "sk_howto_3" }
    ] },
    calcudoku: { actions: ["rp-numpad"], steps: [
      { pics: G(["123", "231", "312"], null, 24), key: "ca_howto_1" },
      { pics: S("3+") + G(["12"], [[[0, 0], [0, 1]]], 30), key: "ca_howto_2" },
      { pics: S("2") + A() + G(["2"], null, 30), key: "ca_howto_3" }
    ] }
  };
  const set = SETS[slug];
  if (!set) return;
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: slug, actions: set.actions, steps: set.steps });
  });
})();
