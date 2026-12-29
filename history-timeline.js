/* history.html: words the dates in the reader's language, puts each game's
   picture and kind beside it. timelineDate() is also used by tools/timeline.js. */
(function () {
  var ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];
  function ordinal(n) { return n + (n % 100 > 10 && n % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th"); }
  // e: [slug, year, kind, value]; t(key) gives the text in the reader's language.
  function timelineDate(e, t, lang) {
    var year = e[1], kind = e[2], v = e[3];
    if (kind === "unknown") return t("tl_date_unknown");
    if (kind === "own") return "PaperGames, " + year;
    var bc = kind === "century" || kind === "millennium" ? v < 0 : kind !== "antiquity" && year < 0;
    var n = Math.abs(kind === "century" || kind === "millennium" || kind === "early" || kind === "late" || kind === "decade" || kind === "before" ? v : year);
    var key = kind === "antiquity" ? "tl_date_antiquity" : "tl_date_" + kind;
    var fr = lang === "fr" && n === 1 ? "1er" : null;
    var text = t(key + (bc ? "_bce" : "")).replace("{n}", n).replace("{o}", fr || ordinal(n)).replace("{r}", ROMAN[n] || n);
    return text;
  }
  if (typeof module !== "undefined") { module.exports = { timelineDate: timelineDate }; return; }

  function words(key) { return window.I18n ? window.I18n.t(key) : key; }
  function render() {
    if (!window.I18n) return;
    var lang = (document.documentElement.lang || "en").slice(0, 2);
    var bySlug = {};
    if (typeof GAMES_CATALOG !== "undefined") GAMES_CATALOG.forEach(function (g) { bySlug[g.slug] = g; });
    Array.prototype.forEach.call(document.querySelectorAll(".history-timeline-item[data-slug]"), function (li) {
      var v = li.getAttribute("data-value");
      var e = [li.getAttribute("data-slug"), +li.getAttribute("data-year"), li.getAttribute("data-kind"), v === null || isNaN(+v) ? v : +v];
      li.querySelector(".history-timeline-era").textContent = timelineDate(e, words, lang);
      var game = bySlug[e[0]];
      if (!game) return;
      var head = li.querySelector(".tl-head");
      if (!head) {
        head = document.createElement("span"); head.className = "tl-head";
        head.innerHTML = game.icon + '<span class="tl-kind"></span>';
        li.insertBefore(head, li.firstChild);
        li.className += " tl-" + game.category;
      }
      var symbol = { strategy: "\u25A0", cards: "\u2660", puzzles: "\u25B2", race: "\u25CF", party: "\u2605" }[game.category] || "\u25C6";
      head.querySelector(".tl-kind").textContent = symbol + " " + words("home_section_" + game.category);
    });
  }
  document.addEventListener("DOMContentLoaded", function () {
    render();
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  });
})();
