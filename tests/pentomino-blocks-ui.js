#!/usr/bin/env node
// "Sperrfelder" / "Blocked squares" (Pentomino, task 245) in the browser,
// German page at 360 x 740 and 600 x 800.
// The mode is in the list; choosing it hides the level and shows the puzzle
// number field; number 1234 gives a 7 x 7 board with 9 black squares, the
// ten pieces in the tray and the line "Rätsel Nr. 1234"; the same number
// gives the same board, an empty field a random number. With real clicks:
// choose a piece, Turn, Flip, lay it; tapping the laid piece takes it back
// (undo); Hint marks the squares of one piece. Controls are at least 44 px,
// no sideways scroll; the game comes back after a reload; laying the stored
// solution ends with the solved message; no page error, no key names.
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || process.argv[2] || "http://localhost:8000/";
const fails = [];
const check = (name, ok) => { if (!ok) { fails.push(name); console.log("FAIL " + name); } };

async function run(browser, w, h) {
  const tag = w + "px: ";
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: "block" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("dialog", (d) => d.accept());
  await page.goto(BASE + "pentomino.html?lang=de", { waitUntil: "load" });
  await page.waitForTimeout(500);

  check(tag + "mode in the list", await page.evaluate(() => Array.from(document.querySelectorAll("#pt-mode option")).some((o) => o.value === "blocks" && /Sperrfelder/.test(o.textContent))));
  await page.click("#menu-toggle");
  await page.selectOption("#pt-mode", "blocks");
  check(tag + "level hidden, number shown", await page.evaluate(() => document.getElementById("pt-level").classList.contains("hidden") && !document.getElementById("pt-number-wrap").classList.contains("hidden")));
  check(tag + "number field 44 px", (await page.$eval("#pt-number-input", (e) => e.getBoundingClientRect().height)) >= 44);
  await page.fill("#pt-number-input", "1234");
  await page.click("#start-pt-game");
  await page.waitForTimeout(200);
  const info = await page.evaluate(() => { const p = AppStatePt.puzzle; return { mode: p.mode, number: p.number, rows: p.rows, cols: p.cols, blocked: p.blocked.join(","), nb: p.blocked.length, tray: document.querySelectorAll("#pt-tray .pt-piece").length, black: document.querySelectorAll('#pt-board svg rect[fill="#141413"]').length, line: document.getElementById("pt-number").textContent, field: document.getElementById("pt-number-input").value }; });
  check(tag + "puzzle 1234 " + JSON.stringify(info), info.mode === "blocks" && info.number === 1234 && info.rows === 7 && info.cols === 7 && info.nb === 9 && info.tray === 10 && info.black >= 9 && info.line === "Rätsel Nr. 1234" && info.field === "");
  // Same number, same board; empty field, a random number.
  await page.click("#menu-toggle");
  await page.fill("#pt-number-input", "1234");
  await page.click("#start-pt-game");
  await page.waitForTimeout(200);
  check(tag + "same number, same board", await page.evaluate((b) => AppStatePt.puzzle.blocked.join(",") === b, info.blocked));
  await page.click("#menu-toggle");
  await page.click("#start-pt-game");
  await page.waitForTimeout(200);
  const rnd = await page.evaluate(() => ({ n: AppStatePt.puzzle.number, line: document.getElementById("pt-number").textContent }));
  check(tag + "empty field, random number " + JSON.stringify(rnd), rnd.n >= 1 && rnd.n <= 99999 && rnd.line === "Rätsel Nr. " + rnd.n);

  // Real clicks: the first stored piece. Choose it, press Turn and Flip
  // until it has the stored shape, tap the square of its dot.
  const plan = await page.evaluate(() => {
    const p = AppStatePt.puzzle, pl = p.solution.find((s) => s.cells.length === 5);
    const want = JSON.stringify(PentominoCore.normalize(pl.cells.map((i) => [Math.floor(i / p.cols), i % p.cols])));
    for (let m = 0; m < 2; m++) for (let r = 0; r < 4; r++) {
      const sh = PentominoCore.transform(pl.piece, r, m === 1);
      if (JSON.stringify(sh) !== want) continue;
      const first = pl.cells.slice().sort((a, b) => a - b)[0];
      return { piece: pl.piece, index: p.pieces.indexOf(pl.piece), r, m, first, size: pl.cells.length };
    }
    return null;
  });
  const trayButtons = await page.$$("#pt-tray .pt-piece");
  await trayButtons[plan.index].click();
  if (plan.m) await page.click("#pt-mirror");
  for (let k = 0; k < plan.r; k++) await page.click("#pt-rotate");
  check(tag + "turn and flip " + JSON.stringify(plan), await page.evaluate((q) => AppStatePt.selected === q.piece && AppStatePt.rot === q.r && AppStatePt.mirror === (q.m === 1), plan));
  await page.click('.pt-cell[data-i="' + plan.first + '"]');
  check(tag + "piece laid", await page.evaluate((q) => AppStatePt.placements.length === 1 && AppStatePt.placements[0].piece === q.piece, plan));
  await page.click('.pt-cell[data-i="' + plan.first + '"]');
  check(tag + "tap takes it back (undo)", await page.evaluate((q) => AppStatePt.placements.length === 0 && AppStatePt.selected === q.piece, plan));
  await page.click("#pt-hint");
  const hint = await page.evaluate(() => ({ piece: AppStatePt.hintPiece, n: document.querySelectorAll("#pt-board .pt-hint").length, size: AppStatePt.hintPiece ? PentominoCore.SHAPES[AppStatePt.hintPiece].length : 0 }));
  check(tag + "hint marks one piece " + JSON.stringify(hint), hint.piece && hint.n === hint.size);

  // 44 px for every control, no sideways scroll.
  const small = await page.evaluate(() => Array.from(document.querySelectorAll("#start-pt-game, #pt-rotate, #pt-mirror, #pt-hint, #pt-tray .pt-piece, #pt-mode")).filter((e) => e.offsetParent && e.getBoundingClientRect().height < 44).map((e) => e.id || e.className));
  check(tag + "controls 44 px " + small.join(","), small.length === 0);
  const cell = await page.$eval(".pt-cell", (e) => Math.round(e.getBoundingClientRect().width));
  console.log(tag + "board square " + cell + " px");
  check(tag + "no sideways scroll", await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));

  // Lay all but one stored piece, reload, finish.
  await page.evaluate(() => {
    const p = AppStatePt.puzzle;
    window.__lay = (pl) => {
      selectPt(pl.piece);
      const want = JSON.stringify(PentominoCore.normalize(pl.cells.map((i) => [Math.floor(i / p.cols), i % p.cols])));
      for (let m = 0; m < 2; m++) for (let r = 0; r < 4; r++) {
        if (JSON.stringify(PentominoCore.transform(pl.piece, r, m === 1)) !== want) continue;
        AppStatePt.rot = r; AppStatePt.mirror = m === 1;
        onCellPt(pl.cells.slice().sort((a, b) => a - b)[0]);
        return;
      }
    };
    p.solution.slice(0, -1).forEach(window.__lay);
  });
  const number = await page.evaluate(() => AppStatePt.puzzle.number);
  check(tag + "nine laid", await page.evaluate(() => AppStatePt.placements.length === 9));
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(400);
  check(tag + "saved game comes back", await page.evaluate((n) => AppStatePt.puzzle && AppStatePt.puzzle.mode === "blocks" && AppStatePt.puzzle.number === n && AppStatePt.placements.length === 9 && document.getElementById("pt-number").textContent === "Rätsel Nr. " + n, number));
  await page.evaluate(() => {
    const p = AppStatePt.puzzle;
    const pl = p.solution.find((s) => !AppStatePt.placements.some((x) => x.piece === s.piece));
    selectPt(pl.piece);
    const want = JSON.stringify(PentominoCore.normalize(pl.cells.map((i) => [Math.floor(i / p.cols), i % p.cols])));
    for (let m = 0; m < 2; m++) for (let r = 0; r < 4; r++) {
      if (JSON.stringify(PentominoCore.transform(pl.piece, r, m === 1)) === want) { AppStatePt.rot = r; AppStatePt.mirror = m === 1; onCellPt(pl.cells.slice().sort((a, b) => a - b)[0]); return; }
    }
  });
  await page.waitForTimeout(200);
  const res = await page.evaluate(() => document.getElementById("game-result").textContent);
  check(tag + "solved message " + res, /Alle freien Felder sind belegt/.test(res));
  check(tag + "no sideways scroll after the game", await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  check(tag + "no key names", await page.evaluate(() => !/\b(pt_|msg_pt)[a-z_]+/.test(document.body.innerText)));
  check(tag + "no page error " + errors.join("|"), errors.length === 0);
  await ctx.close();
}

(async () => {
  const browser = await chromium.launch();
  await run(browser, 360, 740);
  await run(browser, 600, 800);
  await browser.close();
  console.log("\n=== PENTOMINO UI (Blocked squares): " + fails.length + " failure(s) ===");
  process.exit(fails.length ? 1 : 0);
})();
