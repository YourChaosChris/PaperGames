#!/usr/bin/env node
// static-checks.js
// Fast, dependency-free checks that don't need a browser or a running
// server: every .js file parses, every HTML page is a real document (or
// one of the known exceptions), all 11 languages in i18n.js carry the
// exact same set of keys, and no data-i18n/data-i18n-attr reference
// anywhere - in a static .html file or in markup a script builds at
// runtime (e.g. settings-menu.js's modal) - points at a key that
// doesn't exist. This is exactly the set of checks that have been
// re-run by hand from a scratch script every time this project's UI
// changed; keeping them here means `node tests/static-checks.js` is
// the whole thing, and it stays in sync with the codebase instead of
// living in a throwaway file.

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");

// Real pages only - excludes the Google Search Console verification
// stub (a bare text file with an .html extension, not a document) and
// the meta-refresh redirect stubs left at the pre-rename URLs for
// renamed games (see the trademark-safe renames
// in git history) - those intentionally have no <head>/scripts/i18n.
const REDIRECT_STUB_PREFIXES = ["othello", "connectfour", "onitama", "quoridor", "mastermind", "abalone", "lightsout", "fleetbattle", "arrows", "mathcross", "calcgrid"];
const NON_DOCUMENT_FILES = new Set(["google5b539baba76c839b.html"]);

function isRedirectStub(file) {
  return REDIRECT_STUB_PREFIXES.some((p) => file === p + ".html" || file.startsWith(p + "-"));
}

function listFiles(ext) {
  return fs.readdirSync(ROOT).filter((f) => f.endsWith(ext));
}

let failures = 0;
function fail(msg) {
  console.log("FAIL: " + msg);
  failures++;
}
function ok(msg) {
  console.log("OK: " + msg);
}

// 1. Every .js file must parse.
function checkJsSyntax() {
  const files = listFiles(".js");
  let bad = [];
  for (const f of files) {
    try {
      execFileSync(process.execPath, ["--check", path.join(ROOT, f)], { stdio: "pipe" });
    } catch (e) {
      bad.push(f + ": " + e.stderr.toString().split("\n").slice(0, 3).join(" "));
    }
  }
  if (bad.length) {
    bad.forEach((b) => fail("JS syntax - " + b));
  } else {
    ok(`JS syntax clean (${files.length} files)`);
  }
}

// 2. Every real HTML page should at least look like a document.
function checkHtmlWellFormed() {
  const files = listFiles(".html");
  let bad = [];
  let checked = 0;
  for (const f of files) {
    if (NON_DOCUMENT_FILES.has(f) || isRedirectStub(f)) continue;
    checked++;
    const content = fs.readFileSync(path.join(ROOT, f), "utf8");
    if (!/^<!DOCTYPE html>/i.test(content)) bad.push(f + ": missing <!DOCTYPE html>");
    if (!/<\/html>\s*$/i.test(content.trim())) bad.push(f + ": missing closing </html>");
  }
  if (bad.length) {
    bad.forEach((b) => fail("HTML - " + b));
  } else {
    ok(`HTML well-formed (${checked} real pages, ${files.length - checked} stubs skipped)`);
  }
}

// 3. i18n.js: parse the STRINGS object and require every language to
// carry the exact same key set as English (missing keys silently fall
// back to English at runtime instead of erroring, so this is the only
// thing that would otherwise catch a forgotten translation).
// Every language in LANGUAGE_ORDER must have its lang/<code>.js file.
function loadStrings() {
  const ctx = require("./load-i18n").loadI18n();
  const missing = ctx.LANGUAGE_ORDER.filter((code) => !ctx.STRINGS[code]);
  if (missing.length) throw new Error("no lang/<code>.js for: " + missing.join(", "));
  return ctx.STRINGS;
}

// Languages whose legal pages stay in English on purpose (the German and
// English versions of the Impressum and privacy policy are the binding
// ones): they may leave out the impressum_*/privacy_* texts, which fall
// back to English, but every other text must be there.
const LEGAL_ENGLISH_LANGS = ["ar"];
const LEGAL_KEY = /^(impressum|privacy)_/;

function checkI18nParity(STRINGS) {
  const langs = Object.keys(STRINGS);
  const enKeys = new Set(Object.keys(STRINGS.en));
  let bad = [];
  for (const lang of langs) {
    if (lang === "en") continue;
    const keys = new Set(Object.keys(STRINGS[lang]));
    const legalEnglish = LEGAL_ENGLISH_LANGS.indexOf(lang) !== -1;
    const missing = [...enKeys].filter((k) => !keys.has(k) && !(legalEnglish && LEGAL_KEY.test(k)));
    const extra = [...keys].filter((k) => !enKeys.has(k));
    if (missing.length) bad.push(`${lang} missing ${missing.length} key(s): ${missing.slice(0, 5).join(", ")}`);
    if (extra.length) bad.push(`${lang} has ${extra.length} extra key(s): ${extra.slice(0, 5).join(", ")}`);
  }
  if (bad.length) {
    bad.forEach((b) => fail("i18n parity - " + b));
  } else {
    ok(`i18n parity: ${langs.length} languages, ${enKeys.size} keys each` +
      (LEGAL_ENGLISH_LANGS.length ? ` (${LEGAL_ENGLISH_LANGS.join(", ")}: legal texts stay English)` : ""));
  }
}

// 4. No data-i18n/data-i18n-attr reference - in static markup or in a
// script that builds markup at runtime (rules-link.js, settings-menu.js,
// achievements.js, ...) - may point at a key i18n.js doesn't have.
// A real key is a plain identifier. A handful of .js files build
// data-i18n="<expr>" from a runtime variable rather than a literal key
// (e.g. games-render.js's card template), which this can't validate -
// skip anything that isn't a plain identifier instead of flagging it.
const KEY_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;

function extractRefs(content) {
  const refs = [];
  let m;
  const plain = /data-i18n=\\?"([^"\\]+)\\?"/g;
  while ((m = plain.exec(content))) if (KEY_RE.test(m[1])) refs.push(m[1]);
  const attr = /data-i18n-attr=\\?"([^"\\]+)\\?"/g;
  while ((m = attr.exec(content))) {
    for (const pair of m[1].split(",")) {
      const key = (pair.split(":")[1] || "").trim();
      if (KEY_RE.test(key)) refs.push(key);
    }
  }
  return refs;
}

function checkOrphanRefs(STRINGS) {
  const enKeys = new Set(Object.keys(STRINGS.en));
  // i18n.js itself is the definitions file, not a consumer - its own
  // format-documenting comment (data-i18n-attr="title:some_key,...")
  // isn't a real reference to validate.
  const files = listFiles(".html").concat(listFiles(".js").filter((f) => f !== "i18n.js"));
  let bad = {};
  for (const f of files) {
    const content = fs.readFileSync(path.join(ROOT, f), "utf8");
    for (const key of extractRefs(content)) {
      if (!enKeys.has(key)) (bad[f] = bad[f] || new Set()).add(key);
    }
  }
  const badFiles = Object.keys(bad);
  if (badFiles.length) {
    badFiles.forEach((f) => fail(`orphaned i18n ref in ${f}: ${[...bad[f]].join(", ")}`));
  } else {
    ok(`no orphaned data-i18n/data-i18n-attr references (${files.length} files scanned)`);
  }
}

// 5. Rules and history texts live in text/<lang>/<slug>.js (one file per
// game and language) and are only loaded on pages marked
// <html data-i18n-text="<slug>">. Any other page referring to one of those
// keys would show a missing text, so it is an error; every page that does
// refer to them must carry the mark with its own game's slug, and the
// file of that game must hold every key the page uses, in all 12 languages.
function checkTextSplit() {
  const vm = require("vm");
  const langs = fs.readdirSync(path.join(ROOT, "text")).sort();
  const perSlug = {}; // slug -> lang -> Set of keys
  const textKeys = new Set();
  for (const lang of langs) {
    for (const f of fs.readdirSync(path.join(ROOT, "text", lang)).filter((x) => x.endsWith(".js"))) {
      const ctx = { STRINGS: { [lang]: {} }, I18n: { markTextLoaded() {} } };
      vm.createContext(ctx);
      vm.runInContext(fs.readFileSync(path.join(ROOT, "text", lang, f), "utf8"), ctx);
      const slug = f.replace(/\.js$/, "");
      (perSlug[slug] = perSlug[slug] || {})[lang] = new Set(Object.keys(ctx.STRINGS[lang]));
      if (lang === "en") Object.keys(ctx.STRINGS.en).forEach((k) => textKeys.add(k));
    }
  }
  const problems = [];
  if (langs.length !== 12) problems.push("text/ has " + langs.length + " language folders, expected 12");
  for (const slug of Object.keys(perSlug)) {
    for (const lang of langs) {
      if (!perSlug[slug][lang]) { problems.push("text/" + lang + "/" + slug + ".js is missing"); continue; }
      for (const k of perSlug[slug].en) if (!perSlug[slug][lang].has(k)) problems.push("text/" + lang + "/" + slug + ".js lacks " + k);
    }
  }
  for (const f of listFiles(".html")) {
    const content = fs.readFileSync(path.join(ROOT, f), "utf8");
    const mark = /<html[^>]*\sdata-i18n-text="([^"]*)"/.exec(content);
    const used = [...extractRefs(content)].filter((k) => textKeys.has(k));
    if (used.length && !mark) problems.push(f + " uses " + used.slice(0, 3).join(", ") + " without data-i18n-text");
    if (mark) {
      const expected = f.replace(/-(rules|history)\.html$/, "");
      if (mark[1] !== expected) problems.push(f + ' has data-i18n-text="' + mark[1] + '", expected "' + expected + '"');
      const have = (perSlug[mark[1]] || {}).en || new Set();
      const miss = used.filter((k) => !have.has(k));
      if (miss.length) problems.push(f + " uses " + miss.slice(0, 3).join(", ") + " which text/en/" + mark[1] + ".js does not hold");
    }
  }
  for (const f of listFiles(".js").filter((f) => f !== "i18n.js" && !/^lang\//.test(f))) {
    const content = fs.readFileSync(path.join(ROOT, f), "utf8");
    for (const k of textKeys) if (content.indexOf('"' + k + '"') !== -1 || content.indexOf("'" + k + "'") !== -1) problems.push(f + " refers to " + k);
  }
  if (problems.length) problems.slice(0, 40).forEach((p) => fail("text split - " + p));
  else ok(`rules/history texts only on marked pages (${textKeys.size} keys in ${Object.keys(perSlug).length} games x ${langs.length} languages)`);
}

// The service worker stores every APP_SHELL entry; an install only
// finishes (and the app only works offline) when all of them load, so no
// entry may appear twice or point to a missing file.
function checkAppShell() {
  const src = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  const m = /const APP_SHELL = \[([\s\S]*?)\];/.exec(src);
  if (!m) { fail("sw.js - no APP_SHELL list found"); return; }
  const entries = (m[1].match(/"([^"]*)"/g) || []).map((q) => q.slice(1, -1));
  const seen = new Set();
  let bad = 0;
  for (const e of entries) {
    if (seen.has(e)) { fail("sw.js - APP_SHELL lists " + e + " twice"); bad++; }
    seen.add(e);
    const file = e === "./" ? "index.html" : e.split("?")[0];
    if (!fs.existsSync(path.join(ROOT, file))) { fail("sw.js - APP_SHELL file missing: " + e); bad++; }
  }
  entries.filter((e) => /^tests\//.test(e)).forEach((e) => { fail("sw.js - APP_SHELL lists a test file: " + e); bad++; });
  if (!bad) ok(`sw.js APP_SHELL: ${entries.length} entries, no duplicates, all files present`);
}

// sw.js copies a file from the copy already on the device when its
// checksum in FILE_HASHES is unchanged, so a stale checksum would keep an
// old file after an update. tools/sw-hashes.js writes them.
function checkFileHashes() {
  const tool = require(path.join(ROOT, "tools", "sw-hashes.js"));
  let stale;
  try {
    stale = tool.staleEntries(ROOT);
  } catch (e) {
    fail("sw.js FILE_HASHES - " + e.message);
    return;
  }
  if (stale.length) fail("sw.js FILE_HASHES out of date (run node tools/sw-hashes.js): " + stale.slice(0, 10).join(", ") + (stale.length > 10 ? " and " + (stale.length - 10) + " more" : ""));
  else ok("sw.js FILE_HASHES: one checksum per APP_SHELL file, all match");
}

// Every CACHE_NAME has its entry in release-notes.js (the "what's new"
// lines of the update banner, update-banner.js): newest first, one per
// version, and each sentence in all 12 languages - in i18n.js and in every
// lang/xx.js itself (not the -text file: the banner reads that one file of
// the new version), the English one equal to the entry's own `text`.
function checkReleaseNotes(STRINGS) {
  const sw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  const cache = /const CACHE_NAME = "papergames-cache-(v\d+)"/.exec(sw);
  if (!cache) { fail("release notes - no CACHE_NAME in sw.js"); return; }
  const notes = require(path.join(ROOT, "release-notes.js"));
  const before = failures;
  if (!notes.some((e) => e.version === cache[1])) fail("release notes - CACHE_NAME " + cache[1] + " has no entry in release-notes.js");
  if (!notes.length || notes[0].version !== cache[1]) fail("release notes - the first (newest) entry must be " + cache[1]);
  const num = (v) => parseInt(String(v).slice(1), 10);
  notes.forEach((e, i) => {
    const name = "release notes - " + e.version;
    if (!/^v\d+$/.test(e.version || "")) fail(name + ": version must look like v223");
    if (i > 0 && !(num(e.version) < num(notes[i - 1].version))) fail(name + ": entries must be newest first, one per version");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date || "")) fail(name + ": date must be YYYY-MM-DD");
    if (!e.key || !e.text) { fail(name + ": needs key and text"); return; }
    Object.keys(STRINGS).forEach((lang) => {
      const file = lang === "en" ? "i18n.js" : "lang/" + lang + ".js";
      const src = fs.readFileSync(path.join(ROOT, file), "utf8");
      if (!new RegExp("\\n\\s*" + e.key + ": \"").test(src) || !STRINGS[lang][e.key]) fail(name + ": no text " + e.key + " in " + file);
    });
    if (STRINGS.en[e.key] !== e.text) fail(name + ": text differs from i18n.js " + e.key);
  });
  if (failures === before) ok("release notes: " + cache[1] + " has its entry, " + notes.length + " entries in " + Object.keys(STRINGS).length + " languages");
}

// 9. Brand names and terms of a commercial game may only stand in the one
// paragraph that explains our own name (RECHTSCHECK point 2, tasks 152
// and 153; key null = nowhere): checked in all files of the game.
const BRAND_PARAGRAPHS = [
  { slug: "wallmaze", words: /Quoridor|Gigamic|Marchesi/, key: "wallmaze_history_names_p1" },
  { slug: "marblepush", words: /sumito|broadside|inline move|Marble Push\b/i, key: null },
];
function checkBrandParagraphs() {
  const before = failures;
  for (const b of BRAND_PARAGRAPHS) {
    const files = fs.readdirSync(path.join(ROOT, "text")).map((l) => "text/" + l + "/" + b.slug + ".js");
    ["-history.html", "-rules.html", ".html", "-core.js", "-app.js", "-ai.js"].forEach((s) => files.push(b.slug + s));
    files.push("css/" + b.slug + ".css");
    for (const f of files.filter((f) => fs.existsSync(path.join(ROOT, f)))) {
      fs.readFileSync(path.join(ROOT, f), "utf8").split("\n").forEach((line, i) => {
        if (b.words.test(line) && (!b.key || line.indexOf(b.key) < 0)) fail("brand name or term outside " + (b.key || "allowed text") + ": " + f + ":" + (i + 1));
      });
    }
  }
  if (failures === before) ok("brand names only in their name paragraph: " + BRAND_PARAGRAPHS.map((b) => b.slug).join(", "));
}

// A stray closing tag once ended <main> before the board (zahlenbild.html), and a
// transform meant for board pieces moved White's pieces in the Shogi hand.
function checkBoardInMain() {
  const before = failures;
  for (const f of fs.readdirSync(ROOT).filter((n) => n.endsWith(".html"))) {
    const html = fs.readFileSync(path.join(ROOT, f), "utf8");
    const board = html.indexOf('id="board-section"');
    if (board < 0) continue;
    const end = html.indexOf("</main>");
    if (end >= 0 && board > end) fail(f + ": #board-section after </main>");
    for (const tag of ["section", "div", "main"]) {
      const open = (html.match(new RegExp("<" + tag + "[\\s>]", "g")) || []).length;
      const close = (html.match(new RegExp("</" + tag + ">", "g")) || []).length;
      if (open !== close) fail(f + ": " + open + " <" + tag + "> but " + close + " </" + tag + ">");
    }
  }
  if (!/\.shogi-hand-piece\.shogi-piece-w\s*\{\s*transform:\s*rotate\(180deg\);/.test(fs.readFileSync(path.join(ROOT, "css/shogi.css"), "utf8"))) fail("shogi: hand pieces of White must not be shifted like board pieces");
  if (failures === before) ok("every board sits inside <main>, tags balanced; Shogi hand pieces only turned");
}

checkJsSyntax();
checkBoardInMain();
checkBrandParagraphs();
checkAppShell();
checkFileHashes();
checkHtmlWellFormed();
const STRINGS = loadStrings();
checkI18nParity(STRINGS);
checkOrphanRefs(STRINGS);
checkTextSplit();
checkReleaseNotes(STRINGS);

console.log("");
if (failures) {
  console.log(`${failures} STATIC CHECK FAILURE(S)`);
  process.exit(1);
} else {
  console.log("ALL STATIC CHECKS PASS");
}
