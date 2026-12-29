// Tolino check, run with every release. tests/lib.js assumes a browser of the
// Chrome 60 generation (Tolino Vision 6, WebView without updates). This test
// cannot run that engine; it checks what can be checked without one:
//  1. every shipped script parses as ES2017 (no ?. or ??, no newer syntax),
//  2. newer CSS has a fallback in the same rule, newer selectors stand alone
//     (an unknown selector drops the whole rule list),
//  3. with the newer JavaScript functions removed, pages still work, the
//     jump links of the timeline arrive, nothing moves, and the long history
//     page starts and scrolls without hanging on a slowed processor.
const { chromium } = require("playwright");
const acorn = require("acorn");
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const BASE = process.env.BASE_URL || "http://localhost:8010/";
const fails = [];
const check = (ok, msg) => { if (!ok) fails.push(msg); };

const list = (dir, ext) => fs.existsSync(path.join(ROOT, dir)) ? fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? list(path.join(dir, e.name), ext) : e.name.endsWith(ext) ? [path.join(dir, e.name)] : []) : [];
const scripts = fs.readdirSync(ROOT).filter((f) => f.endsWith(".js")).concat(list("lang", ".js"), list("text", ".js"));
for (const f of scripts) {
  try { acorn.parse(fs.readFileSync(path.join(ROOT, f), "utf8"), { ecmaVersion: 2017, sourceType: "script" }); }
  catch (e) { fails.push(f + " is newer than ES2017: " + e.message); }
}

const styles = ["base.css"].concat(list("css", ".css"));
for (const f of styles) {
  const css = fs.readFileSync(path.join(ROOT, f), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = m[1].trim(), body = m[2];
    const parts = selector.split(/,(?![^(]*\))/);
    if (parts.length > 1) {
      const newer = parts.filter((p) => /:(is|where|has)\(|:focus-visible/.test(p));
      check(!newer.length || newer.length === parts.length, f + ": newer selector shares a list, old browsers drop the rule: " + selector.replace(/\s+/g, " ").slice(0, 90));
    }
    const have = new Set();
    for (const d of body.split(";")) {
      const at = d.indexOf(":");
      if (at < 0) continue;
      const prop = d.slice(0, at).trim(), value = d.slice(at + 1);
      if (/(^|[\s(,])(clamp|min|max)\(/.test(value) || prop === "inset") check(have.has(prop), f + ": no fallback before " + prop + ": " + value.trim().slice(0, 40) + " in " + selector.replace(/\s+/g, " ").slice(-60));
      have.add(prop);
    }
  }
}

const REMOVE = () => {
  delete Array.prototype.flat; delete Array.prototype.flatMap; delete Array.prototype.at; delete String.prototype.at;
  delete Object.fromEntries; delete String.prototype.replaceAll; delete String.prototype.matchAll;
  delete String.prototype.trimStart; delete String.prototype.trimEnd; delete Promise.prototype.finally;
  delete Promise.allSettled; delete window.ResizeObserver; delete window.structuredClone; delete window.queueMicrotask;
};
const SIZES = [[632, 840], [758, 1024]];
const PAGES = ["index", "games", "games-cards", "games-puzzles", "history", "romme", "skat", "chess", "ludo", "sudoku", "hex", "memory", "pairs", "stats"];

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  for (const [width, height] of SIZES) {
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: true, reducedMotion: "reduce", serviceWorkers: "block" });
    await context.addInitScript(REMOVE);
    await context.addInitScript(() => { localStorage.setItem("einkchess_lang", "de"); });
    const page = await context.newPage();
    let where = "";
    page.on("pageerror", (e) => fails.push(width + " " + where + ": " + e.message));
    for (const name of PAGES) {
      if (!fs.existsSync(path.join(ROOT, name + ".html"))) continue;
      where = name;
      await page.goto(BASE + name + ".html", { waitUntil: "load" });
      await page.waitForTimeout(400);
      check(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), width + " " + name + " scrolls sideways");
      check(await page.evaluate(() => !document.getAnimations || document.getAnimations().length === 0), width + " " + name + " moves");
    }
    // the timeline: every jump link arrives, on a slowed processor
    where = "history";
    const cdp = await context.newCDPSession(page);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 10 });
    const start = Date.now();
    await page.goto(BASE + "history.html", { waitUntil: "load" });
    await page.waitForFunction(() => document.querySelector(".tl-head"), null, { timeout: 30000 });
    const load = Date.now() - start;
    check(load < 12000, width + " history needs " + load + " ms to start at CPU 10x");
    const jumps = await page.$$eval(".tl-jump a", (a) => a.map((x) => x.getAttribute("href")));
    check(jumps.length >= 5, width + " history has " + jumps.length + " jump links");
    let slowest = 0;
    for (const href of jumps) {
      await page.evaluate(() => window.scrollTo(0, 0));
      const t = Date.now();
      await page.click('.tl-jump a[href="' + href + '"]');
      // two painted frames: the page answers again
      await page.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))));
      slowest = Math.max(slowest, Date.now() - t);
      const top = await page.evaluate((h) => {
        const r = document.querySelector(h).getBoundingClientRect();
        const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        return end ? 0 : Math.round(r.top);
      }, href);
      check(top > -80 && top < 120, width + " jump " + href + " ends " + top + " px off");
    }
    check(slowest < 5000, width + " a jump takes " + slowest + " ms at CPU 10x");
    console.log(width + " x " + height + ": history starts in " + load + " ms, slowest jump " + slowest + " ms (CPU 10x)");
    await context.close();
  }
  await browser.close();
  for (const f of process.env.REPORT ? fails : fails.slice(0, 20)) console.log("FAIL " + f);
  console.log("=== TOLINO: " + scripts.length + " scripts, " + styles.length + " style sheets, " + PAGES.length + " pages, " + fails.length + " failure(s) ===");
  process.exit(fails.length ? 1 : 0);
})();
