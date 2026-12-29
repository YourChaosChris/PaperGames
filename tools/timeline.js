#!/usr/bin/env node
// Writes the timeline list of history.html from timeline-data.js.
// Name and one-sentence keys are taken from the page itself (first run) or
// kept from the entry that is already there.
"use strict";
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const data = require(path.join(root, "timeline-data.js"));
const dates = require(path.join(root, "history-timeline.js"));
const file = path.join(root, "history.html");
let html = fs.readFileSync(file, "utf8");

const entries = {};
const re = /<a (?:class="tl-link" )?href="([a-z0-9]+)-history\.html" data-i18n="([a-z0-9_]+)">([^<]*)<[\s\S]*?class="history-timeline-desc" data-i18n="([a-z0-9_]+)">([^<]*)</g;
for (const m of html.matchAll(re)) entries[m[1]] = { name: m[2], nameText: m[3], intro: m[4], introText: m[5] };

const src = fs.readFileSync(path.join(root, "i18n.js"), "utf8");
function en(key) {
  const m = src.match(new RegExp("^\\s*" + key + ': ("(?:[^"\\\\]|\\\\.)*")', "m"));
  if (!m) throw new Error("no English text for " + key);
  return JSON.parse(m[1]);
}
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

let out = '      <nav class="tl-jump" aria-label="Timeline">\n';
for (const id of data.TIMELINE_EPOCHS) out += '        <a href="#tl-' + id + '" data-i18n="tl_epoch_' + id + '">' + esc(en("tl_epoch_" + id)) + "</a>\n";
out += "      </nav>\n";
for (const id of data.TIMELINE_EPOCHS) {
  out += '      <h2 class="tl-epoch" id="tl-' + id + '" data-i18n="tl_epoch_' + id + '">' + esc(en("tl_epoch_" + id)) + "</h2>\n";
  out += '      <ol class="history-timeline">\n';
  for (const e of data.TIMELINE.filter((x) => data.timelineEpoch(x) === id)) {
    const [slug, year, kind, value] = e;
    const t = entries[slug];
    if (!t) throw new Error("no entry in history.html for " + slug);
    out += '      <li class="history-timeline-item" data-slug="' + slug + '" data-year="' + year + '" data-kind="' + kind + '"' + (value === undefined ? "" : ' data-value="' + value + '"') + ">\n";
    out += '        <div class="history-timeline-era">' + esc(dates.timelineDate(e, en, "en")) + "</div>\n";
    out += '        <h3 class="history-timeline-title"><a class="tl-link" href="' + slug + '-history.html" data-i18n="' + t.name + '">' + t.nameText + "</a></h3>\n";
    out += '        <p class="history-timeline-desc" data-i18n="' + t.intro + '">' + t.introText + "</p>\n";
    if (kind === "own") out += '        <p class="tl-from"><span data-i18n="tl_from">' + esc(en("tl_from")) + '</span> <span data-i18n="tl_pre_' + value + '">' + esc(en("tl_pre_" + value)) + "</span></p>\n";
    out += "      </li>\n";
  }
  out += "      </ol>\n";
}
const start = html.indexOf('      <nav class="tl-jump"') >= 0 ? html.indexOf('      <nav class="tl-jump"') : html.indexOf('      <ol class="history-timeline">');
const end = html.lastIndexOf("</ol>") + "</ol>\n".length;
html = html.slice(0, start) + out + html.slice(end);
fs.writeFileSync(file, html);
console.log("history.html: " + data.TIMELINE.length + " entries");
