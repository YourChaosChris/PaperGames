#!/usr/bin/env node
// Dots and Boxes with preset lines (task 269). Core: the normal game is
// unchanged (no preset = no line), a preset board has the right share of
// lines owned by "0", never a box with more than 2 sides, the same seed gives
// the same board; GAMES (default 100) computer games with presets on every
// size end with the right number of boxes. Browser (when a server answers at
// BASE_URL / argv[2]): the choice, preset lines drawn differently (a class and
// a thicker bar), saved game and reload keep the board, 360 and 600 px.
//   node tests/dotsandboxes-preset.js [GAMES] [BASE_URL]
const path = require("path");
const Core = require(path.join(__dirname, "..", "dotsandboxes-core.js"));
global.DotsAndBoxesCore = Core;
const Ai = require(path.join(__dirname, "..", "dotsandboxes-ai.js"));

const GAMES = parseInt(process.argv[2], 10) || 100;
const BASE = process.env.BASE_URL || process.argv[3] || "";
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log("FAIL " + m); } };

function lineOwners(s) { return s.hLines.concat(s.vLines).reduce((a, row) => a.concat(row), []); }

// Normal game unchanged.
{
  const s = Core.createInitialState(7);
  ok(!s.preset && s.linesDrawn === 0 && lineOwners(s).every((x) => x === null), "no preset: empty board");
  ok(!Core.cloneState(s).preset, "no preset: clone has none");
}
// Presets.
for (const dots of Core.SIZES) for (const level of ["few", "many"]) {
  const s = Core.createInitialState(dots, { level, seed: 12345 });
  const total = dots * (dots - 1) * 2;
  const n = lineOwners(s).filter((x) => x === "0").length;
  ok(n === s.linesDrawn && n === Math.round(total * Core.PRESET_SHARE[level]), dots + " " + level + ": " + n + " of " + total + " lines preset");
  let maxSides = 0;
  for (let r = 0; r < dots - 1; r++) for (let c = 0; c < dots - 1; c++) maxSides = Math.max(maxSides, Core.boxSidesDrawn ? Core.boxSidesDrawn(s, r, c) : 0);
  ok(s.boxes.every((row) => row.every((b) => b === null)) && s.scores["1"] === 0 && s.scores["2"] === 0, dots + " " + level + ": no box taken at the start");
  const t = Core.createInitialState(dots, { level, seed: 12345 });
  ok(JSON.stringify(t) === JSON.stringify(s), dots + " " + level + ": same seed, same board");
  const u = Core.createInitialState(dots, { level, seed: 999 });
  ok(JSON.stringify(u.hLines) !== JSON.stringify(s.hLines), dots + " " + level + ": another seed, another board");
  ok(Core.cloneState(s).preset.seed === 12345, "clone keeps the preset");
}
// Count sides directly (no export needed).
function sides(s, r, c) { return (s.hLines[r][c] ? 1 : 0) + (s.hLines[r + 1][c] ? 1 : 0) + (s.vLines[r][c] ? 1 : 0) + (s.vLines[r][c + 1] ? 1 : 0); }
for (let k = 0; k < 50; k++) {
  const dots = Core.SIZES[k % 4];
  const s = Core.createInitialState(dots, { level: "many", seed: k * 7919 });
  let worst = 0;
  for (let r = 0; r < dots - 1; r++) for (let c = 0; c < dots - 1; c++) worst = Math.max(worst, sides(s, r, c));
  ok(worst <= 2, "seed " + k + ": no box above 2 sides (" + worst + ")");
}
// Computer games.
let ended = 0;
for (let g = 0; g < GAMES; g++) {
  const dots = Core.SIZES[g % 4];
  let s = Core.createInitialState(dots, { level: g % 2 ? "few" : "many", seed: g * 31 + 1 });
  let guard = 0;
  while (!s.gameOver && guard++ < 400) {
    const lvl = 1 + ((g + (s.turn === "1" ? 0 : 1)) % 3);
    const mv = Ai.chooseMove(s, s.turn, lvl);
    if (!mv) break;
    if (!Core.isLegalMove(s, mv)) { ok(false, "game " + g + ": illegal computer move"); break; }
    s = Core.applyMove(s, mv).state;
  }
  const boxes = (dots - 1) * (dots - 1);
  if (s.gameOver && s.scores["1"] + s.scores["2"] === boxes) ended++;
  else ok(false, "game " + g + ": did not end correctly");
}
ok(ended === GAMES, GAMES + " computer games with presets all end with every box owned");

(async () => {
  if (BASE) {
    const { chromium } = require("playwright");
    const browser = await chromium.launch();
    for (const vp of [{ width: 360, height: 740 }, { width: 600, height: 800 }]) {
      const w = vp.width + ": ";
      const ctx = await browser.newContext({ viewport: vp, serviceWorkers: "block" });
      const page = await ctx.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("dialog", (d) => d.accept()); // "start a new game?" over the running one
      await page.goto(BASE + "dotsandboxes.html?lang=en", { waitUntil: "load" });
      await page.waitForTimeout(400);
      await page.evaluate(() => { document.getElementById("mode-offline").click(); });
      check(w + "normal game: no preset lines", await page.evaluate(() => document.querySelectorAll(".dab-line-preset").length === 0));
      await page.evaluate(() => { document.getElementById("dotsandboxes-preset-inline").value = "many"; document.getElementById("mode-offline").click(); });
      await page.waitForTimeout(150);
      const n = await page.evaluate(() => document.querySelectorAll(".dab-line-preset").length);
      const want = await page.evaluate(() => Math.round(AppStateDotsAndBoxes.state.dots * (AppStateDotsAndBoxes.state.dots - 1) * 2 * 0.28));
      check(w + "preset lines drawn: " + n + " of " + want, n === want && n > 0);
      check(w + "preset lines differ in shape (thicker bar)", await page.evaluate(() => { const b = document.querySelector(".dab-line-preset .dab-line-bar"); const o = document.querySelector(".dab-line:not(.dab-line-preset):not(.dab-line-drawn) .dab-line-bar"); return !!b && !!o && (b.getBoundingClientRect().height > o.getBoundingClientRect().height + 1 || b.getBoundingClientRect().width > o.getBoundingClientRect().width + 1); }));
      const before = await page.evaluate(() => JSON.stringify(AppStateDotsAndBoxes.state.hLines));
      // One move so the game is saved, then reload.
      await page.evaluate(() => { const b = document.querySelector(".dab-line:not(:disabled)"); b.click(); });
      await page.waitForTimeout(200);
      await page.reload({ waitUntil: "load" });
      await page.waitForTimeout(500);
      const after = await page.evaluate(() => JSON.stringify(AppStateDotsAndBoxes.state.hLines).replace(/"[12]"/g, "null"));
      check(w + "same board after reload", after === before.replace(/"[12]"/g, "null") && (await page.evaluate(() => document.getElementById("dotsandboxes-preset-inline").value)) === "many");
      check(w + "no sideways scroll", await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 0));
      check(w + "no page error " + errors.join("|"), errors.length === 0);
      await ctx.close();
    }
    await browser.close();
  }
  console.log("=== DOTS AND BOXES PRESET: normal game unchanged, share and 2-side limit, seed, " + GAMES + " computer games" + (BASE ? ", browser at 360 and 600 px" : "") + ", " + checks + " checks, " + fails + " failure(s) ===");
  process.exit(fails ? 1 : 0);
})();

function check(name, cond) { ok(cond, name); }
