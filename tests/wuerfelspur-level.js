#!/usr/bin/env node
// Task 282: computer levels of Dice Drift with two steps to choose from.
const assert = require("assert");
const C = require("../wuerfelspur-core.js");

const s = C.createInitialState({ moves: "choice" });
const n = [1, 2, 3, 4, 5, 6].find((k) => C.choices(s, 0, k).length > 1);
const free = C.choices(s, 0, n).map((c) => c.i);
assert.strictEqual(C.computerPick(s, n, "normal", () => 0), undefined, "normal leaves the rule");
assert.strictEqual(C.computerPick(s, n, "beginner", () => 0), free[0]);
assert.strictEqual(C.computerPick(s, n, "beginner", () => 0.99), free[free.length - 1]);
assert.strictEqual(C.computerPick(s, n, "medium", () => 0.9), undefined);
assert.strictEqual(C.computerPick(s, n, "medium", () => 0.1), free[0]);
console.log("core ok");

(async () => {
  const { chromium } = require("playwright");
  const BASE = process.env.BASE_URL || "http://localhost:8000/";
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: "block" })).newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("dialog", (d) => d.accept());
  await page.goto(BASE + "wuerfelspur.html?lang=de");
  const open = async () => { if (!(await page.isVisible("#mode-offline-ai"))) await page.click("#menu-toggle"); };
  await open();
  await page.click("#mode-offline-ai");
  assert.strictEqual(await page.isVisible("#ws-level"), false, "no level with fixed steps");
  await page.click('.ws-pick[data-opt="moves"][data-val="choice"]');
  await open();
  assert.strictEqual(await page.isVisible("#ws-level"), true, "level with choice");
  await page.selectOption("#ws-level", "beginner");
  await page.click("#start-wuerfelspur-game");
  assert.deepStrictEqual(errors, []);
  await browser.close();
  console.log("ALL WUERFELSPUR LEVEL CHECKS PASS");
})().catch((e) => { console.log(e.message); process.exit(1); });
