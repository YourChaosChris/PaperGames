// tests/home-advent.js
// Task 257: the home page shows a link to the Advent calendar from 1 to 24
// December (device date) and nothing outside; no sideways scroll at 360/600 px.
// Needs the local server (BASE_URL) and Playwright. Run: node tests/home-advent.js

const { chromium } = require("playwright");
const fs = require("fs");
const BASE_URL = process.env.BASE_URL || "http://localhost:8000/";
const EXEC = fs.existsSync("/opt/pw-browsers/chromium") ? "/opt/pw-browsers/chromium" : undefined;
const fails = [];
const check = (name, ok) => { console.log((ok ? "ok   " : "FAIL ") + name); if (!ok) fails.push(name); };

(async () => {
  const browser = await chromium.launch({ executablePath: EXEC });
  const errors = [];
  for (const [date, W, want] of [[[2026, 11, 3], 360, true], [[2026, 11, 24], 600, true], [[2026, 11, 27], 360, false], [[2026, 5, 15], 600, false]]) {
    const c = await browser.newContext({ viewport: { width: W, height: 740 } });
    await c.addInitScript((d) => {
      const R = Date, f = new R(d[0], d[1], d[2], 12).getTime();
      window.Date = class extends R { constructor(...a) { if (a.length) super(...a); else super(f); } static now() { return f; } };
      try { localStorage.setItem("einkchess_lang", "de"); } catch (e) { /* ignore */ }
    }, date);
    const page = await c.newPage();
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(BASE_URL + "index.html", { waitUntil: "networkidle" });
    const r = await page.evaluate(() => {
      const s = document.getElementById("section-advent"), a = document.getElementById("home-advent-link");
      const box = a.getBoundingClientRect();
      return { shown: !s.classList.contains("hidden") && s.offsetHeight > 0, text: a.textContent, h: box.height, w: document.documentElement.scrollWidth };
    });
    const tag = date.join("-") + " @" + W;
    check(tag + " shown=" + r.shown, r.shown === want);
    if (want) {
      check(tag + " text " + r.text, r.text === "Rätsel-Adventskalender: Türchen " + date[2] + " ist offen");
      check(tag + " target " + r.h, r.h >= 44);
    }
    check(tag + " no sideways scroll", r.w <= W);
    await c.close();
  }
  check("no page errors " + errors.join("|"), errors.length === 0);
  await browser.close();
  console.log("\n=== HOME ADVENT: " + fails.length + " failure(s) ===");
  process.exit(fails.length ? 1 : 0);
})();
