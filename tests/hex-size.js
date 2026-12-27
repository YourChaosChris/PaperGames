#!/usr/bin/env node
// Task 282: Hex on 11 x 11.
const assert = require("assert");
const C = require("../hex-core.js");
global.HexCore = C;
const AI = require("../hex-ai.js");
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || "http://localhost:8000/";

assert.strictEqual(C.createInitialState().board.length, 9);
let s = C.createInitialState({ size: 11 });
assert.strictEqual(s.board.length, 11);
assert.strictEqual(C.getLegalMoves(s).length, 121);
assert.strictEqual(C.cloneState(s).board.length, 11);
// A column of nine stones wins on 9 x 9 but not on 11 x 11.
for (let r = 0; r < 9; r++) s.board[r][0] = "r";
assert(!C.checkWin(s.board, "r"));
s.board[9][0] = s.board[10][0] = "r";
assert(C.checkWin(s.board, "r"));
// The computer finishes a game legally, quickly enough, on every level.
let slowest = 0;
for (const level of [1, 2, 3]) {
  s = C.createInitialState({ size: 11 });
  let turn = "r";
  for (let n = 0; n < (level === 3 ? 12 : 121) && !s.gameOver; n++) {
    const t = Date.now();
    const m = AI.chooseMove(s, turn, level);
    slowest = Math.max(slowest, Date.now() - t);
    assert(!s.board[m[0]][m[1]], "free cell");
    s = C.applyMove(s, turn, m);
    turn = C.otherPlayer(turn);
  }
}
console.log("slowest move " + slowest + " ms");
assert(slowest < 5000);

(async () => {
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: "block" })).newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("dialog", (d) => d.accept());
  await page.goto(BASE + "hex.html?lang=de");
  const open = async () => { if (!(await page.isVisible("#hex-size"))) await page.click("#menu-toggle"); };
  await open();
  await page.selectOption("#hex-size", "11");
  await page.click("#mode-offline");
  const check = async (when) => {
    const i = await page.evaluate(() => ({ n: document.querySelectorAll(".hex-cell").length, over: document.documentElement.scrollWidth > innerWidth }));
    assert(i.n === 121 && !i.over, when + " " + JSON.stringify(i));
  };
  await check("new game");
  await page.click('.hex-cell[data-row="10"][data-col="10"]');
  await page.reload();
  await check("after reload");
  assert.strictEqual(await page.locator(".hex-stone-r").count(), 1);
  await open();
  await page.selectOption("#hex-size", "9");
  await page.click("#mode-offline");
  assert.strictEqual(await page.locator(".hex-cell").count(), 81);
  assert.deepStrictEqual(errors, []);
  await browser.close();
  console.log("ALL HEX SIZE CHECKS PASS");
})().catch((e) => { console.log(e.message); process.exit(1); });
