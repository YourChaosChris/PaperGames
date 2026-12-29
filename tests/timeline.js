// The timeline: every game exactly once, sorted by origin, the page in step
// with timeline-data.js, and exact years that the game's history page names.
"use strict";
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const { TIMELINE, TIMELINE_EPOCHS, timelineEpoch } = require(path.join(root, "timeline-data.js"));
const { timelineDate } = require(path.join(root, "history-timeline.js"));
let failures = 0;
const check = (what, ok) => { if (!ok) { failures++; console.log("FAIL " + what); } };
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");

const slugs = [...read("games-catalog.js").matchAll(/slug:\s*"([a-z0-9]+)"/g)].map((m) => m[1]);
const listed = TIMELINE.map((e) => e[0]);
slugs.forEach((s) => check(s + " is on the timeline exactly once", listed.filter((x) => x === s).length === 1));
listed.forEach((s) => check(s + " on the timeline is a game", slugs.includes(s)));

const shown = [...read("history.html").matchAll(/<li class="history-timeline-item" data-slug="([a-z0-9]+)"/g)].map((m) => m[1]);
const expected = [].concat(...TIMELINE_EPOCHS.map((id) => TIMELINE.filter((e) => timelineEpoch(e) === id).map((e) => e[0])));
check("history.html is the current output of tools/timeline.js", shown.join() === expected.join());
TIMELINE_EPOCHS.forEach((id) => {
  const years = TIMELINE.filter((e) => timelineEpoch(e) === id).map((e) => e[1]);
  check(id + ": sorted by origin", years.every((y, i) => !i || years[i - 1] <= y));
});

for (const lang of "en de fr es it nl pl uk ru ja zh ar".split(" ")) {
  const src = read(lang === "en" ? "i18n.js" : "lang/" + lang + ".js");
  const t = (key) => {
    const m = src.match(new RegExp('^\\s*"?' + key + '"?: ("(?:[^"\\\\]|\\\\.)*")', "m"));
    check(lang + ": text " + key, !!m);
    return m ? JSON.parse(m[1]) : key;
  };
  TIMELINE.forEach((e) => {
    const text = timelineDate(e, t, lang);
    check(lang + " " + e[0] + ": date is worded: " + text, !!text && !/[{}]|tl_/.test(text));
    if (e[2] === "own") t("tl_pre_" + e[3]);
  });
  TIMELINE_EPOCHS.forEach((id) => t("tl_epoch_" + id));
}

for (const [slug, year, kind] of TIMELINE) {
  if (kind !== "year") continue;
  let text = read(slug + "-history.html").replace(/<head>[\s\S]*?<\/head>/, "");
  if (fs.existsSync(path.join(root, "text/en/" + slug + ".js"))) text += read("text/en/" + slug + ".js");
  check(slug + ": " + year + " is named in its history", new RegExp("\\b" + year + "\\b").test(text));
}
console.log("timeline: " + TIMELINE.length + " games, " + failures + " failures");
process.exit(failures ? 1 : 0);
