#!/usr/bin/env node
// Store apps (PAPERGAMES_APP + PAPERGAMES_STORE): no page shows website
// leftovers (e-reader, browser, offline storage ...) or links to a page the
// app does not ship. All shipped pages, all languages.
// usage: node tests/app-leftovers.js [--base URL] [--list]  (--list prints every hit)
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const argBase = process.argv.indexOf("--base");
const BASE = (argBase > 0 && process.argv[argBase + 1]) || process.env.BASE_URL || "http://localhost:8000/";
const ROOT = path.join(__dirname, "..");
// Not in the app copy (tools/sync-web.js of the iOS repo).
const NOT_SHIPPED = /^(press|guide|devices)\.html$/;
const LANGS = process.env.LANGS ? process.env.LANGS.split(",") : ["en", "de", "fr", "es", "it", "nl", "pl", "uk", "ru", "ja", "zh", "ar"];
// History facts that are about websites or browsers, not about this app.
const FACTS = ["slitherlink_history_modern_p1", "tp_history_origins_p1", "twenty48_history_intro",
  "impressum_liability_links_body", "privacy_app_icloud", "ur_history_modern_p2"];
const WORDS = new RegExp([
  "e-?reader", "\\be-?ink\\b", "e ink", "tolino", "kindle", "\\bkobo\\b", "pocketbook", "\\bboox\\b", "remarkable",
  "browser", "home screen", "\\busb\\b", "service worker", "web ?site", "web page",
  // de fr es it nl pl
  "webseite", "website", "startbildschirm", "lesezeichen", "navigateur", "liseuse", "écran d.accueil",
  "navegador", "sitio web", "lector electrónico", "lectores electrónicos", "pantalla de inicio",
  "sito web", "schermata home", "beginscherm", "przeglądar", "stron[aęy] internetow", "czytnik",
  // uk ru ja zh ar
  "браузер", "веб-?сайт", "читалк", "ブラウザ", "ウェブサイト", "電子書籍リーダー", "電子ペーパー",
  "浏览器", "网站", "电子书阅读器", "墨水屏", "المتصفح", "الموقع الإلكتروني", "قارئ إلكتروني", "القارئ الإلكتروني",
  // "stored for offline use" and the like
  "after (the )?first (visit|load|open)", "nach dem ersten (öffnen|laden|besuch)", "einmal geladen", "once loaded"
].join("|"), "i");

const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html") && !NOT_SHIPPED.test(f) &&
  !/http-equiv="refresh"/.test(fs.readFileSync(path.join(ROOT, f), "utf8")));

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 393, height: 852 }, serviceWorkers: "block" });
  await ctx.addInitScript(() => { window.PAPERGAMES_APP = "ios"; window.PAPERGAMES_STORE = 1; window.PAPERGAMES_STORE_SIMULATE = 1; });
  const hits = new Map(); // "lang | text" -> pages
  const hit = (key, file) => { if (!hits.has(key)) hits.set(key, []); hits.get(key).push(file); };
  const broken = [];
  const queue = pages.slice();
  await Promise.all([1, 2, 3, 4, 5].map(async () => {
    const page = await ctx.newPage();
    while (queue.length) {
      const file = queue.pop();
      try {
        await page.goto(BASE + file, { waitUntil: "load", timeout: 30000 });
        for (const lang of LANGS) {
          await page.evaluate((l) => window.I18n && window.I18n.setLang(l), lang);
          await page.waitForFunction((l) => !window.I18n || document.documentElement.lang === l, lang, { timeout: 10000 });
          await page.waitForTimeout(30);
          const found = await page.evaluate((FACTS) => {
            document.querySelectorAll("details").forEach((d) => { d.open = true; });
            const texts = new Set();
            const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            let node;
            while ((node = walk.nextNode())) {
              const el = node.parentElement;
              if (/^(SCRIPT|STYLE|OPTION)$/.test(el.tagName) || !node.textContent.trim()) continue;
              if (!el.getClientRects().length || getComputedStyle(el).visibility === "hidden") continue;
              const block = el.closest("[data-i18n], p, li, h1, h2, h3, h4, td, figcaption, summary, button, a") || el;
              const key = block.getAttribute("data-i18n") || "";
              if (FACTS.indexOf(key) === -1) texts.add("[" + key + "] " + (block.textContent || "").replace(/\s+/g, " ").trim());
            }
            const links = Array.from(document.querySelectorAll("a[href]"))
              .filter((a) => a.getClientRects().length).map((a) => a.getAttribute("href"));
            return { texts: Array.from(texts), links: links };
          }, FACTS);
          found.texts.filter((t) => WORDS.test(t)).forEach((t) => hit(lang + " | " + t, file));
          found.links.forEach((href) => {
            if (/^(https?:|mailto:|#|data:|blob:)/.test(href)) return;
            const target = href.split(/[?#]/)[0];
            if (target && target !== "./" && (NOT_SHIPPED.test(target) || !fs.existsSync(path.join(ROOT, target)))) hit(lang + " | LINK " + href, file);
          });
        }
      } catch (e) {
        broken.push(file + ": " + String(e.message).split("\n")[0]);
      }
    }
    await page.close();
  }));
  await browser.close();
  const sorted = Array.from(hits).sort((a, b) => a[0].localeCompare(b[0]));
  const all = process.argv.includes("--list");
  (all ? sorted : sorted.slice(0, 20)).forEach(([key, files]) => console.log(files.length + "x " + files[0] + " | " + key.slice(0, all ? 600 : 160)));
  broken.slice(0, 10).forEach((b) => console.log("BROKEN " + b));
  const failures = sorted.length + broken.length;
  console.log("=== APP LEFTOVERS: " + pages.length + " pages x " + LANGS.length + " languages, " + failures + " failure(s) ===");
  process.exit(failures ? 1 : 0);
})();
