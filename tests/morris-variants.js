#!/usr/bin/env node
// Task 282: Six Men's Morris and the "no flying" rule.
const assert = require("assert");
const C = require("../morris-core.js");
global.MorrisCore = C;
const AI = require("../morris-ai.js");
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || "http://localhost:8000/";

const six = C.createInitialState("six");
assert.strictEqual(six.toPlace.b, 6);
assert.strictEqual(C.millsOf(six).length, 8);
assert.strictEqual(C.getLegalMoves(six, "b").length, 16, "16 points");
assert.strictEqual(C.cloneState(six).variant, "six");
// Three pieces do not fly in Six Men's Morris or with noFly; nine flies.
const three = (s) => { s.toPlace = { b: 0, w: 0 }; [0, 2, 4].forEach((i) => (s.board[i] = "b")); s.board[9] = "w"; return s; };
assert.strictEqual(C.phaseFor(three(C.createInitialState("six")), "b"), "move");
assert.strictEqual(C.phaseFor(three(C.createInitialState(undefined, true)), "b"), "move");
assert.strictEqual(C.cloneState(C.createInitialState("twelve", true)).noFly, true);
assert.strictEqual(C.phaseFor(three(C.createInitialState()), "b"), "fly");
// Computer games only use the 16 points and always end or keep moving legally.
for (let g = 0; g < 20; g++) {
  let s = C.createInitialState("six"), turn = "b";
  for (let n = 0; n < 80 && C.detectGameEnd(s, turn).status === "normal"; n++) {
    const m = AI.chooseMove(s, turn, g % 5 === 0 ? 2 : 1);
    assert(C.getLegalMoves(s, turn).some((x) => x.to === m.to && x.from === m.from && x.remove === m.remove));
    assert(m.to < 16);
    s = C.applyMove(s, turn, m);
    turn = C.otherColor(turn);
  }
}

(async () => {
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: "block" })).newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("dialog", (d) => d.accept());
  await page.goto(BASE + "morris.html?lang=de");
  if (!(await page.isVisible("#morris-variant"))) await page.click("#menu-toggle");
  await page.selectOption("#morris-variant", "six");
  await page.click("#mode-offline");
  assert.strictEqual(await page.locator(".morris-point").count(), 16);
  assert(/Sechsermühle/.test(await page.textContent("#game-label")));
  await page.click('.morris-point[data-point="0"]');
  await page.reload();
  assert.strictEqual(await page.locator(".morris-point").count(), 16, "six after reload");
  assert.strictEqual(await page.locator(".morris-piece-black").count(), 1);
  await page.click("#menu-toggle");
  await page.selectOption("#morris-variant", "nine");
  await page.check("#morris-nofly");
  await page.click("#mode-offline");
  await page.click('.morris-point[data-point="0"]');
  await page.reload();
  assert(await page.evaluate(() => AppStateMorris.state.noFly === true && document.getElementById("morris-nofly").checked));
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  assert.deepStrictEqual(errors, []);
  await browser.close();
  console.log("ALL MORRIS VARIANT CHECKS PASS");
})().catch((e) => { console.log(e.message); process.exit(1); });
