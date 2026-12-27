#!/usr/bin/env node
// Hint buttons for 2048 and Bulls and Cows (task 280).
const assert = require("assert");
const B = require("../bullsandcows-core.js"), T = require("../twenty48-core.js");
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || "http://localhost:8000/";

// The suggestion fits every earlier answer, and following it solves the code.
for (let seed = 1; seed <= 60; seed++) {
  let x = seed;
  const rng = () => ((x = (x * 48271) % 2147483647) / 2147483647);
  let s = B.createState(["easy", "medium", "hard"][seed % 3], rng);
  while (!s.gameOver) {
    const g = B.suggestGuess(s);
    s.guesses.forEach((old) => assert.deepStrictEqual(B.computeFeedback(g, old.guess), { black: old.black, white: old.white }));
    if (!s.allowDuplicates) assert.strictEqual(new Set(g).size, 4);
    s = B.submitGuess(s, g);
  }
  assert(s.won, "seed " + seed + " solved with suggestions");
}
// 2048: a legal direction, none when nothing moves.
const g = [[2, 2, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
assert(["left", "right"].indexOf(T.suggestMove(g)) !== -1, "merge the pair: " + T.suggestMove(g));
assert.strictEqual(T.suggestMove([[2, 4, 2, 4], [4, 2, 4, 2], [2, 4, 2, 4], [4, 2, 4, 2]]), null);

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: "block" });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("dialog", (d) => d.accept());
  const open = async (slug, start) => {
    await page.goto(BASE + slug + ".html?lang=de");
    if (!(await page.isVisible(start))) await page.click("#menu-toggle");
    await page.click(start);
  };
  const height = () => page.evaluate(() => document.getElementById("hint-btn").getBoundingClientRect().height);

  await open("bullsandcows", "#start-bullsandcows-game");
  assert(await height() >= 44, "hint button 44 px");
  await page.click("#bullsandcows-submit-btn");
  await page.click("#hint-btn");
  let st = await page.evaluate(() => ({ hinted: AppStateBullsAndCows.state.hinted, info: document.getElementById("board-info").textContent,
    guess: AppStateBullsAndCows.currentGuess, old: AppStateBullsAndCows.state.guesses[0] }));
  assert(st.hinted === true && /Vorschlag/.test(st.info), "bulls hint " + JSON.stringify(st));
  assert.deepStrictEqual(B.computeFeedback(st.guess, st.old.guess), { black: st.old.black, white: st.old.white });

  await open("twenty48", "#start-twenty48-game");
  assert(await height() >= 44);
  const before = await page.evaluate(() => JSON.stringify(AppState2048.state.grid));
  await page.click("#hint-btn");
  st = await page.evaluate(() => ({ hinted: AppState2048.hinted, info: document.getElementById("board-info").textContent, grid: JSON.stringify(AppState2048.state.grid) }));
  assert(st.hinted === true && /Tipp: nach (oben|unten|links|rechts)/.test(st.info) && st.grid === before, "2048 hint " + JSON.stringify(st));
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "no sideways scroll");
  assert.deepStrictEqual(errors, []);
  await browser.close();
  console.log("ALL PUZZLE HINT CHECKS PASS");
})().catch((e) => { console.log(e.message); process.exit(1); });
