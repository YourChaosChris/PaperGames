#!/usr/bin/env node
// Task 282: International draughts on 10 x 10 (ruleset "int").
const assert = require("assert");
const C = require("../checkers-core.js");
global.CheckersCore = C;
const AI = require("../checkers-ai.js");
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || "http://localhost:8000/";

const start = C.createInitialBoard("int");
assert.strictEqual(start.length, 10);
assert.strictEqual(C.countPieces(start, "b"), 20);
assert.strictEqual(C.countPieces(start, "w"), 20);
assert.strictEqual(C.getLegalMoves(start, "w", "int").length, 9, "nine opening moves");
assert.strictEqual(C.createInitialBoard().length, 8, "other rules stay 8 x 8");
const empty = () => Array.from({ length: 10 }, () => new Array(10).fill(null));
// A flying king takes from afar; a man takes backward; the most pieces must be taken.
let b = empty(); b[9][0] = "W"; b[3][6] = "b";
assert(C.getLegalMoves(b, "w", "int").every((m) => m.captured.length === 1), "flying capture");
b = empty(); b[2][3] = "w"; b[3][4] = "b"; b[5][6] = "b"; b[3][2] = "b";
const moves = C.getLegalMoves(b, "w", "int");
assert(moves.length && moves.every((m) => m.captured.length === 2), "majority, backward");
// Promotion on the far rows (0 and 9).
b = empty(); b[8][1] = "b";
assert(C.getLegalMoves(b, "b", "int").every((m) => m.promoted && m.to[0] === 9));
// The computer only plays legal moves.
let s = C.createInitialBoard("int"), turn = "w";
for (let n = 0; n < 30 && C.detectGameEnd(s, turn, "int").status === "normal"; n++) {
  const m = AI.chooseMove(s, turn, 1, "int");
  assert(C.getLegalMoves(s, turn, "int").some((x) => String(x.from) === String(m.from) && String(x.to) === String(m.to)));
  s = C.applyMove(s, m);
  turn = C.otherColor(turn);
}

(async () => {
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: "block" })).newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("dialog", (d) => d.accept());
  await page.goto(BASE + "checkers.html?lang=de");
  if (!(await page.isVisible("#checkers-rules"))) await page.click("#menu-toggle");
  await page.selectOption("#checkers-rules", "int");
  if (!(await page.isVisible("#checkers-level-inline"))) await page.click("#menu-toggle");
  await page.selectOption("#checkers-level-inline", "1");
  await page.click("#start-checkers-game");
  const check = async (when) => {
    const info = await page.evaluate(() => {
      const board = document.getElementById("checkers-board").getBoundingClientRect();
      const sq = [...document.querySelectorAll("#checkers-board .checkers-square")];
      const tops = new Set(sq.map((e) => Math.round(e.getBoundingClientRect().top)));
      return { n: sq.length, rows: tops.size, w: board.width, h: board.height, pieces: document.querySelectorAll("#checkers-board .checkers-piece-black, #checkers-board .checkers-piece-white").length, over: document.documentElement.scrollWidth > innerWidth };
    });
    assert(info.n === 100 && info.rows === 10 && Math.abs(info.w - info.h) < 3 && info.pieces === 40 && !info.over, when + " " + JSON.stringify(info));
  };
  await check("new game");
  await page.reload();
  await page.waitForTimeout(500);
  await check("after reload");
  if (!(await page.isVisible("#checkers-rules"))) await page.click("#menu-toggle");
  await page.selectOption("#checkers-rules", "de");
  await page.waitForTimeout(300);
  assert.strictEqual(await page.locator("#checkers-board .checkers-square").count(), 64, "back to 8 x 8");
  assert.deepStrictEqual(errors, []);
  await browser.close();
  console.log("ALL CHECKERS 10x10 CHECKS PASS");
})().catch((e) => { console.log(e.message); process.exit(1); });
