// "Puzzle of the day" links (?daily=1) for every game in DAILY_GAMES:
// no save or an untouched one -> today's puzzle starts directly; a game the
// player has begun -> the page asks first and nothing is lost unasked;
// a begun daily puzzle of today -> it simply goes on.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const BASE = process.env.BASE_URL || "http://localhost:8010/";
const ROOT = path.join(__dirname, "..");
let GAMES = JSON.parse(fs.readFileSync(path.join(ROOT, "home-app.js"), "utf8").match(/DAILY_GAMES = (\[[^\]]*\])/)[1]);
if (process.env.ONLY) GAMES = GAMES.filter((s) => process.env.ONLY.split(",").includes(s));
let failed = 0;
const check = (name, ok, extra) => { if (!ok) { failed++; console.log("FAIL " + name + (extra ? "  " + extra : "")); } };

const saveKey = (slug) => "einkchess_save_" + (slug === "twenty48" ? "2048" : slug);
const read = (p, slug) => p.evaluate((k) => localStorage.getItem(k), saveKey(slug));
const isDaily = (p, slug) => p.evaluate((s) => DailyChallenge.isActive(s), slug);
const prompt = (p) => p.$("#daily-ask");
// Clock fields differ between two starts of the same puzzle.
const puzzleOf = (raw) => raw && JSON.stringify(JSON.parse(raw), (k, v) => (/time|elapsed|started|seconds/i.test(k) ? undefined : v));

// Waits until the page stops rewriting its save (puzzles are generated in steps).
async function settle(p, slug) {
  let last = null;
  for (let i = 0, same = 0; i < 80 && same < 4; i++) {
    await p.waitForTimeout(150);
    const now = await read(p, slug);
    same = now !== null && now === last ? same + 1 : 0;
    last = now;
  }
  return last;
}
async function open(p, slug, daily) {
  await p.goto(BASE + slug + ".html?lang=en" + (daily ? "&daily=1" : ""), { waitUntil: "load" });
  return settle(p, slug);
}

// Plays on the page like a person until the save changes.
async function makeMove(p, slug, before, from = 0) {
  const targets = "#board-section button:visible, #board-section [role=button]:visible, #board-section [role=gridcell]:visible, #board-section .pc-card:visible, #board-section svg [data-index]:visible";
  const skip = /daily|start|new|hint|resign|restart|menu|rules|print|more|undo|level|size|mode/i;
  const changed = async () => { await p.waitForTimeout(40); return (await read(p, slug)) !== before; };
  const key = async (k) => { await p.keyboard.press(k); return changed(); };
  for (const k of ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"]) if (slug === "twenty48" && await key(k)) return true;
  const n = await p.locator(targets).count();
  let clicks = 0;
  for (let i = from; i < n && clicks < 260; i++) {
    const el = p.locator(targets).nth(i);
    const label = await el.evaluate((e) => (e.id || "") + " " + (e.getAttribute("data-i18n") || "")).catch(() => null);
    if (label === null || skip.test(label)) continue;
    clicks++;
    await el.click({ timeout: 500, force: true }).catch(() => {});
    if (await changed()) return true;
    for (const k of ["1", "2", "3"]) if (await key(k)) return true;
    const pad = p.locator("[id$=numpad] button:visible, .number-pad button:visible");
    for (let j = 0; j < Math.min(3, await pad.count()); j++) {
      await pad.nth(j).click({ timeout: 500 }).catch(() => {});
      if (await changed()) return true;
    }
  }
  // A second pass for games that need two different targets (cards, pairs).
  for (let i = 0; i < Math.min(n, 30); i++) {
    for (let j = 0; j < Math.min(n, 40); j++) {
      if (i === j) continue;
      for (const idx of [i, j]) {
        const el = p.locator(targets).nth(idx);
        const label = await el.evaluate((e) => (e.id || "") + " " + (e.getAttribute("data-i18n") || "")).catch(() => null);
        if (label === null || skip.test(label)) continue;
        await el.click({ timeout: 500, force: true }).catch(() => {});
      }
      if (await changed()) return true;
    }
  }
  return false;
}

(async () => {
  const browser = await chromium.launch();
  for (const slug of GAMES) {
    const context = await browser.newContext({ viewport: { width: 632, height: 840 } });
    const p = await context.newPage();
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));

    // 1. Nothing saved: today's puzzle starts at once.
    const reference = puzzleOf(await open(p, slug, true));
    check(slug + ": fresh link does not ask", !(await prompt(p)));
    check(slug + ": fresh link starts today's puzzle", await isDaily(p, slug));

    // 2. Only visited before (the page starts a game by itself): no question.
    await p.evaluate(() => localStorage.clear());
    const untouched = await open(p, slug, false);
    check(slug + ": a plain visit is not marked as daily", !(await isDaily(p, slug)));
    const afterVisit = puzzleOf(await open(p, slug, true));
    check(slug + ": after a visit the link does not ask", !(await prompt(p)));
    check(slug + ": after a visit the link starts today's puzzle", await isDaily(p, slug) && afterVisit === reference);

    // 3. A game the player has begun: ask.
    await p.evaluate(() => localStorage.clear());
    const before = await open(p, slug, false);
    const moved = await makeMove(p, slug, before);
    check(slug + ": the test could make a move", moved);
    if (moved) {
      const begun = await settle(p, slug);
      const kept = await open(p, slug, true);
      check(slug + ": begun game -> the page asks", !!(await prompt(p)));
      check(slug + ": nothing replaced while asking", puzzleOf(kept) === puzzleOf(begun));
      if (await prompt(p)) {
        const boxes = await p.$$eval("#daily-ask button", (list) => list.map((b) => b.getBoundingClientRect()));
        check(slug + ": two large buttons", boxes.length === 2 && boxes.every((r) => r.height >= 48 && r.width >= 200));
        await p.click("#daily-ask-continue");
        check(slug + ": continue closes the question", !(await prompt(p)));
        check(slug + ": continue keeps the game", puzzleOf(await settle(p, slug)) === puzzleOf(begun) && !(await isDaily(p, slug)));
        check(slug + ": continue drops daily=1 from the address", !/daily=1/.test(p.url()), p.url());
        await open(p, slug, true);
        if (await prompt(p)) await p.click("#daily-ask-start");
        const started = puzzleOf(await settle(p, slug));
        check(slug + ": start closes the question", !(await prompt(p)));
        check(slug + ": start gives today's puzzle", await isDaily(p, slug) && started === reference);
      }
      // 4. Today's puzzle begun: it goes on without a question.
      await p.evaluate(() => localStorage.clear());
      let daily = await open(p, slug, true);
      let movedDaily = await makeMove(p, slug, daily);
      // Some days the first cell is a mine: the game is over and its save gone. Try another cell.
      for (let from = 1; from < 20 && movedDaily && (await read(p, slug)) === null; from++) {
        await p.evaluate(() => localStorage.clear());
        daily = await open(p, slug, true);
        movedDaily = await makeMove(p, slug, daily, from);
      }
      if (movedDaily) {
        const playing = puzzleOf(await settle(p, slug));
        check(slug + ": begun daily puzzle is saved", playing !== null);
        const again = puzzleOf(await open(p, slug, true));
        check(slug + ": begun daily puzzle -> no question", !(await prompt(p)));
        check(slug + ": begun daily puzzle goes on", again === playing);
      } else check(slug + ": the test could make a move in the daily puzzle", false);
    }
    check(slug + ": no page errors", !errors.length, errors.join("; "));
    await context.close();
  }
  await browser.close();
  console.log(GAMES.length + " games, " + failed + " failures");
  process.exit(failed ? 1 : 0);
})();
