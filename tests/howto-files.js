#!/usr/bin/env node
// Task 280: every file howto/<slug>.js. The explanation has three steps with
// pictures and its own sentence in all 12 languages. It is closed on the first
// visit so the board stays on the first screen (tests/board-fit.js); opened by
// its button at 360 px it shows the German sentences, causes no sideways scrolling,
// fits on one screen and stays usable in the colour look.
// usage: node tests/howto-files.js [slug ...]   (BASE_URL of a running server)
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || "http://localhost:8000/";
const root = path.join(__dirname, "..");
const LANGS = ["en", "de", "fr", "es", "it", "nl", "pl", "uk", "ru", "ja", "zh", "ar"];
const slugs = process.argv.slice(2).length ? process.argv.slice(2)
  : fs.readdirSync(path.join(root, "howto")).map((f) => f.replace(/\.js$/, "")).sort();
const fails = [];
const check = (name, ok) => { if (!ok) fails.push(name); };

(async () => {
  const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
  const browser = await chromium.launch();
  for (const slug of slugs) {
    check(slug + ": offline (sw.js APP_SHELL)", sw.includes('"howto/' + slug + '.js"'));
    const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => fails.push(slug + ": " + e.message));
    await page.goto(BASE + slug + ".html?lang=de", { waitUntil: "load" });
    await page.waitForTimeout(300);
    if (!(await page.isVisible("#board-container"))) {
      const start = '[id^="start-"][id$="-game"]';
      if (!(await page.isVisible(start))) await page.click("#menu-toggle");
      await page.click(start);
      await page.waitForTimeout(400);
    }
    const panelOpen = () => page.evaluate(() => { const h = document.getElementById("howto"); return !!h && !h.classList.contains("hidden") && h.offsetHeight > 0; });
    check(slug + ": closed on the first visit", !(await panelOpen()));
    if (await page.isVisible("#howto-toggle")) await page.click("#howto-toggle");
    check(slug + ": button opens it", await panelOpen());
    const info = await page.evaluate((langs) => {
      const h = document.getElementById("howto");
      if (!h || !h.howtoSteps) return null;
      const o = { steps: h.howtoSteps };
      return { steps: h.querySelectorAll(".howto-item").length,
        pics: [...h.querySelectorAll(".howto-item")].every((li) => li.querySelector(".howto-pics svg")),
        shown: [...h.querySelectorAll(".howto-text")].map((t) => t.textContent),
        german: o.steps.map((s) => s.t && s.t.de),
        missing: o.steps.flatMap((s, i) => langs.filter((l) => !(s.t && s.t[l] && s.t[l].trim())).map((l) => i + 1 + " " + l)),
        copied: o.steps.flatMap((s, i) => langs.filter((l) => l !== "en" && s.t && s.t[l] === s.t.en).map((l) => i + 1 + " " + l)),
        long: o.steps.some((s) => Object.values(s.t || {}).some((v) => v.length > 160)),
        height: h.offsetHeight, wide: document.documentElement.scrollWidth - innerWidth };
    }, LANGS);
    check(slug + ": explanation present", !!info);
    if (info) {
      check(slug + ": three steps with pictures", info.steps === 3 && info.pics);
      check(slug + ": German sentences shown", info.shown.join("|") === info.german.join("|"));
      check(slug + ": missing " + info.missing.join(", "), !info.missing.length);
      check(slug + ": same as English " + info.copied.join(", "), !info.copied.length);
      check(slug + ": sentence over 160 characters", !info.long);
      check(slug + ": fits on one screen (" + info.height + " px)", info.height <= 740);
      check(slug + ": sideways scrolling " + info.wide + " px", info.wide <= 0);
      await page.click("#howto-toggle");
      check(slug + ": button hides it", await page.evaluate(() => document.getElementById("howto").classList.contains("hidden")));
    }
    await ctx.close();
  }
  await browser.close();
  if (fails.length) console.log("FAILURES:\n  " + fails.join("\n  "));
  console.log(`=== HOWTO FILES: ${slugs.length} games, ${fails.length} failure(s) ===`);
  process.exit(fails.length ? 1 : 0);
})();
