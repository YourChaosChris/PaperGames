#!/usr/bin/env node
// Animal Chess in the browser (task 285), German page at 360 x 640 and
// 600 x 800: a game against the computer by taps only, the computer's move
// named and marked, hint, undo, reload, resign with one stats entry, two
// players on one device, Black at the bottom when playing Black, cells at
// least 44 px, no sideways scroll, no page error.
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || process.argv[2] || "http://localhost:8000/";
const fails = [];
const check = (name, ok) => { if (!ok) { fails.push(name); console.log("FAIL " + name); } };

const view = (page) => page.evaluate(() => {
  const s = AppStateAC.state;
  const cells = Array.from(document.querySelectorAll("#ac-board .ac-cell"));
  const rects = cells.map((c) => c.getBoundingClientRect());
  return {
    board: s.board.slice(), turn: s.turn, over: s.over, human: AppStateAC.humanColor, mode: AppStateAC.mode,
    status: document.getElementById("board-info").textContent.trim(),
    result: document.getElementById("game-result").textContent.trim(),
    cells: cells.length, small: rects.filter((r) => r.width < 43.5 || r.height < 43.5).length,
    pieces: cells.filter((c) => c.querySelector("svg")).length,
    first: +cells[0].dataset.cell,
    lastTo: cells.filter((c) => c.classList.contains("ac-last-to")).length,
    hint: cells.filter((c) => c.classList.contains("ac-hint-target")).length,
    overflow: document.documentElement.scrollWidth - innerWidth
  };
});
const tap = (page, cell) => page.click('#ac-board [data-cell="' + cell + '"]');
const move = (page) => page.evaluate(() => AnimalChessCore.legalMoves(AppStateAC.state)[0]);
const waitHuman = (page) => page.waitForFunction(() => AppStateAC.state.over || AppStateAC.state.turn === AppStateAC.humanColor, null, { timeout: 20000 });
async function start(page, color, level) {
  await page.evaluate(() => window.ResultModal && window.ResultModal.hide());
  if (!(await page.isVisible("#mode-offline-ai"))) await page.click("#menu-toggle");
  await page.click("#mode-offline-ai");
  await page.check('input[name="ac-color"][value="' + color + '"]');
  await page.selectOption("#ac-level", level);
  await page.click("#start-animalchess-game");
}
// Confirm dialogs (confirm-actions.js): accept whatever is asked.
async function confirmYes(page) {
  const yes = await page.$(".confirm-yes, #confirm-yes, [data-confirm='yes']");
  if (yes) await yes.click();
}

(async () => {
  const browser = await chromium.launch();
  for (const vp of [{ width: 360, height: 640 }, { width: 600, height: 800 }]) {
    const w = vp.width + ": ";
    const ctx = await browser.newContext({ viewport: vp, serviceWorkers: "block" });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("dialog", (d) => d.accept());
    await page.goto(BASE + "animalchess.html?lang=de", { waitUntil: "load" });
    await page.waitForTimeout(500);
    await start(page, "white", "2");
    let v = await view(page);
    check(w + "board " + JSON.stringify([v.cells, v.pieces]), v.cells === 63 && v.pieces === 16);
    check(w + "cells 44 px (" + v.small + ")", v.small === 0);
    check(w + "no sideways scroll (" + v.overflow + ")", v.overflow <= 0);
    check(w + "status: " + v.status, v.status === "Du bist dran.");
    const before = v.board.slice();
    const m = await move(page);
    await tap(page, m.from);
    v = await view(page);
    check(w + "choosing asks for the square: " + v.status, v.status === "Tippe jetzt das Zielfeld an.");
    await tap(page, m.to);
    await waitHuman(page);
    v = await view(page);
    check(w + "computer's move named: " + v.status, /^Du bist dran\. Letzter Zug \(Der Computer\): \S+/.test(v.status));
    check(w + "computer's move marked", v.lastTo === 1);
    await page.click("#ac-hint");
    v = await view(page);
    check(w + "hint marks a square: " + v.status, v.hint === 1 && /^Tipp:/.test(v.status));
    await page.click("#undo-btn");
    v = await view(page);
    check(w + "undo takes back both moves", JSON.stringify(v.board) === JSON.stringify(before) && v.turn === "w");
    const m2 = await move(page);
    await tap(page, m2.from);
    await tap(page, m2.to);
    await waitHuman(page);
    const played = (await view(page)).board;
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(500);
    v = await view(page);
    check(w + "reload restores the game", v.mode === "offline-ai" && JSON.stringify(v.board) === JSON.stringify(played) && v.pieces === 16);
    await page.click(".more-actions");
    await page.click("#resign-button");
    await confirmYes(page);
    v = await view(page);
    check(w + "resign: " + v.result, v.over && v.result === "Schwarz gewinnt durch Aufgabe.");
    const stats = await page.evaluate(() => JSON.stringify(Object.keys(localStorage).filter((k) => /stats/.test(k)).map((k) => localStorage.getItem(k))));
    check(w + "one stats entry: " + stats, /animalchess/.test(stats));

    await start(page, "black", "1");
    await waitHuman(page);
    v = await view(page);
    check(w + "Black sits at the bottom", v.human === "b" && v.first === 62 && v.turn === "b");

    await page.click("#menu-toggle");
    await page.click("#mode-offline");
    v = await view(page);
    check(w + "two players: " + v.status, v.mode === "offline" && v.first === 0 && v.status === "Weiß ist am Zug.");
    const m3 = await move(page);
    await tap(page, m3.from);
    await tap(page, m3.to);
    v = await view(page);
    check(w + "two players, black next: " + v.status, v.turn === "b" && /^Schwarz ist am Zug\. Letzter Zug \(Weiß\)/.test(v.status));
    if (process.env.SHOTS) await page.screenshot({ path: process.env.SHOTS + "/ac-" + vp.width + ".png", fullPage: true });
    check(w + "no page error " + errors.join(" | "), errors.length === 0);
    await ctx.close();
  }
  await browser.close();
  console.log(fails.length + " failures");
  process.exit(fails.length ? 1 : 0);
})();
