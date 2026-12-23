#!/usr/bin/env node
// Marble Brink (Kugelschub) in the browser at 360 and 600 px (task 265):
// a push-off names the place in the status line and marks the cell the marble
// left from on the board (a double outline), for both sides; the mark goes with
// the next move; the colour choice is there; no sideways scroll; no page error.
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || process.argv[2] || "http://localhost:8000/";
const fails = [];
const check = (name, ok) => { if (!ok) { fails.push(name); console.log("FAIL " + name); } };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, serviceWorkers: "block" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("dialog", (d) => d.accept());
  await page.goto(BASE + "marblepush.html?lang=en", { waitUntil: "load" });
  await page.waitForTimeout(500);

  check("colour choice exists", (await page.locator("input[name='marblepush-color']").count()) === 2);

  // Two players; a position where the mover pushes the last marble of a line off the edge.
  const found = await page.evaluate((who) => {
    const C = MarblePushCore;
    document.getElementById("mode-offline").click();
    for (let a = 0; a < C.TOTAL_CELLS; a++) for (let d = 0; d < 6; d++) {
      const b = C.NEIGHBORS[a][d]; if (b === null) continue;
      const w = C.NEIGHBORS[b][d]; if (w === null || C.NEIGHBORS[w][d] !== null) continue;
      const board = new Array(C.TOTAL_CELLS).fill(null);
      const other = who === "b" ? "w" : "b";
      board[a] = who; board[b] = who; board[w] = other;
      // Both sides keep enough marbles (fewer than 6 lost) and a move.
      let extraO = C.PIECES_PER_PLAYER - 4, extraW = C.PIECES_PER_PLAYER - 6;
      for (let i = C.TOTAL_CELLS - 1; i >= 0 && (extraO > 0 || extraW > 0); i--) {
        if (board[i] !== null || C.NEIGHBORS[i].indexOf(a) !== -1 || C.NEIGHBORS[i].indexOf(b) !== -1 || C.NEIGHBORS[i].indexOf(w) !== -1) continue;
        if (extraO > 0) { board[i] = other; extraO--; } else { board[i] = who; extraW--; }
      }
      const mv = C.getLegalMoves(board, who).find((m) => m.capturedCount === 1 && m.enemyLine.indexOf(w) !== -1);
      if (!mv) continue;
      const A = AppStateMarblePush;
      A.board = board; A.turn = who; A.mode = "offline"; A.gameOver = false; A.selected = []; A.lastMove = null; A.undoStack = [];
      updateMarblePushBoard();
      playMarblePushMove(mv);
      return { w, row: C.CELLS[w].row + 1, col: C.CELLS[w].col + 1 };
    }
    return null;
  }, "b");
  check("push-off position found", !!found);
  if (found) {
    const info = await page.evaluate(() => document.getElementById("board-info").textContent);
    check("status names the place: " + info + " over=" + await page.evaluate(() => AppStateMarblePush.gameOver + "/" + JSON.stringify(MarblePushCore.detectGameEnd(AppStateMarblePush.board, AppStateMarblePush.turn)) + AppStateMarblePush.turn + "/" + MarblePushCore.PIECES_PER_PLAYER + "/" + MarblePushCore.MARBLES_TO_LOSE + document.getElementById("game-result").textContent), info.indexOf("Pushed off at row " + found.row + ", position " + found.col) !== -1);
    check("the cell is marked", await page.evaluate((w) => document.querySelectorAll(".marblepush-cell-off").length === 1 && document.querySelector(".marblepush-cell-off").dataset.cell === String(w), found.w));
    check("the mark is saved with the move", await page.evaluate((w) => AppStateMarblePush.lastMove.off === w, found.w));
    // Next move without a push-off: no mark.
    await page.evaluate(() => {
      const A = AppStateMarblePush;
      const mv = MarblePushCore.getLegalMoves(A.board, A.turn).find((m) => m.capturedCount === 0);
      if (mv) playMarblePushMove(mv);
    });
    check("no mark after a quiet move", (await page.locator(".marblepush-cell-off").count()) === 0);
  }
  for (const w of [360, 600]) {
    await page.setViewportSize({ width: w, height: 800 });
    await page.waitForTimeout(150);
    check("no sideways scroll at " + w, await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 0));
  }
  check("no page error " + errors.join("|"), errors.length === 0);
  await browser.close();
  console.log("=== MARBLEPUSH UI: push-off place in the status line and marked on the board, colour choice, no sideways scroll, " + fails.length + " failure(s) ===");
  process.exit(fails.length ? 1 : 0);
})();
