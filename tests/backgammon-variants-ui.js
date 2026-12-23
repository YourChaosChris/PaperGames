#!/usr/bin/env node
// Backgammon variants in the browser at 360 and 600 px (tasks 267/268):
// the "Version" choice starts Tawla 31 / Mahbousa (15 checkers stacked), no cube,
// a won round adds points and shows "Next round", the set ends at 31 / 3 points,
// a pinned checker is drawn under the stack, the standard game is unchanged,
// no sideways scroll, no page error.
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || process.argv[2] || "http://localhost:8000/";
const fails = [];
const check = (name, ok) => { if (!ok) { fails.push(name); console.log("FAIL " + name); } };

(async () => {
  const browser = await chromium.launch();
  for (const vp of [{ width: 360, height: 740 }, { width: 600, height: 800 }]) {
    const w = vp.width + ": ";
    const ctx = await browser.newContext({ viewport: vp, serviceWorkers: "block" });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("dialog", (d) => d.accept());
    await page.goto(BASE + "backgammon.html?lang=en", { waitUntil: "load" });
    await page.waitForTimeout(400);
    const start = async (variant) => {
      await page.evaluate((v) => { document.getElementById("backgammon-variant").value = v; document.getElementById("mode-offline").click(); }, variant);
      await page.waitForTimeout(150);
    };
    const A = (fn) => page.evaluate(fn);

    // Standard stays standard.
    await start("");
    check(w + "standard: 2 on point 24, no match", await A(() => AppStateBackgammon.state.points[24].count === 2 && !AppStateBackgammon.match && !AppStateBackgammon.state.variant));

    // Tawla 31.
    await start("tawla31");
    check(w + "31: 15 stacked, set started", await A(() => AppStateBackgammon.state.points[24].count === 15 && AppStateBackgammon.state.points[1].count === 15 && AppStateBackgammon.match && AppStateBackgammon.match.b === 0));
    check(w + "31: score line shown", /Set to 31 points/.test(await A(() => document.getElementById("backgammon-match-score").textContent)) && await A(() => !document.getElementById("backgammon-match-score").classList.contains("hidden")));
    check(w + "31: no cube offered", await A(() => document.getElementById("backgammon-double-button").classList.contains("hidden") && document.getElementById("backgammon-cube-display").classList.contains("hidden")));
    // Black bears its last checker off: the round is won with white's remaining checkers as points.
    await A(() => {
      const s = AppStateBackgammon;
      s.state.points[1] = { color: null, count: 0 }; s.state.points[24] = { color: null, count: 0 };
      s.state.off = { b: 14, w: 4 }; s.state.points[20] = { color: "b", count: 1 }; s.state.points[3] = { color: "w", count: 11 };
      s.turn = "b"; s.dice = [5]; updateBackgammonBoard();
      applyBackgammonMove({ from: 20, to: "off" }, 5);
    });
    check(w + "31: round won, 11 points", await A(() => AppStateBackgammon.match.b === 11 && AppStateBackgammon.roundOver && AppStateBackgammon.gameOver));
    check(w + "31: status names the points: " + await A(() => document.getElementById("board-info").textContent), /Black wins the round \(points: 11\)\. Set: Black 11 · White 0\./.test(await A(() => document.getElementById("board-info").textContent)));
    check(w + "31: next round button, at least 44 px", await A(() => { const b = document.getElementById("backgammon-next-round"); return !b.classList.contains("hidden") && b.getBoundingClientRect().height >= 44; }));
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(400);
    check(w + "31: set survives a reload between rounds", await A(() => AppStateBackgammon.match && AppStateBackgammon.match.b === 11 && AppStateBackgammon.roundOver));
    await page.click("#backgammon-next-round");
    check(w + "31: next round starts fresh, white first", await A(() => !AppStateBackgammon.roundOver && AppStateBackgammon.state.points[24].count === 15 && AppStateBackgammon.turn === "w" && AppStateBackgammon.match.b === 11));
    // The set ends at 31.
    await A(() => {
      const s = AppStateBackgammon;
      s.match.b = 25;
      s.state.points[1] = { color: null, count: 0 }; s.state.points[24] = { color: null, count: 0 };
      s.state.off = { b: 14, w: 0 }; s.state.points[20] = { color: "b", count: 1 }; s.state.points[3] = { color: "w", count: 15 };
      s.turn = "b"; s.dice = [5]; updateBackgammonBoard();
      applyBackgammonMove({ from: 20, to: "off" }, 5);
    });
    check(w + "31: set won at 31 or more", await A(() => AppStateBackgammon.match.over && AppStateBackgammon.match.b === 40) && await A(() => document.getElementById("backgammon-next-round").classList.contains("hidden")));
    await A(() => { if (window.ResultModal) window.ResultModal.hide(); });

    // Mahbousa: pin, drawing, 2 points, set at 3.
    await start("mahbousa");
    await A(() => {
      const s = AppStateBackgammon;
      s.state.points[1] = { color: "b", count: 14 }; s.state.points[24] = { color: "w", count: 14 };
      s.state.points[4] = { color: "w", count: 1 };
      s.turn = "b"; s.dice = [3]; updateBackgammonBoard();
      applyBackgammonMove({ from: 1, to: 4 }, 3);
    });
    check(w + "mahbousa: pinned, not hit", await A(() => { const p = AppStateBackgammon.state.points[4]; return p.color === "b" && p.held === 1 && AppStateBackgammon.state.bar.w === 0; }));
    check(w + "mahbousa: pinned checker drawn under the stack", (await page.locator('.bg-point[data-point="4"] .bg-checker-pinned').count()) === 1);
    check(w + "mahbousa: aria says pinned", /White checker pinned/.test(await page.getAttribute('.bg-point[data-point="4"]', "aria-label")));
    await A(() => {
      const s = AppStateBackgammon;
      s.match.b = 1;
      s.state = BackgammonCore.createInitialState("mahbousa");
      s.state.points[1] = { color: null, count: 0 }; s.state.points[24] = { color: null, count: 0 };
      s.state.off = { b: 14, w: 0 }; s.state.points[20] = { color: "b", count: 1 }; s.state.points[3] = { color: "w", count: 15 };
      s.turn = "b"; s.dice = [5]; updateBackgammonBoard();
      applyBackgammonMove({ from: 20, to: "off" }, 5);
    });
    check(w + "mahbousa: 2 points (loser bore off none) reach 3, set won", await A(() => AppStateBackgammon.match.b === 3 && AppStateBackgammon.match.over));
    await A(() => { if (window.ResultModal) window.ResultModal.hide(); });
    check(w + "no sideways scroll", await A(() => document.documentElement.scrollWidth - innerWidth <= 0));
    check(w + "no page error " + errors.join("|"), errors.length === 0);
    await ctx.close();
  }
  await browser.close();
  console.log("=== BACKGAMMON VARIANTS UI: Version choice, stacked start, no cube, round points, set at 31 / 3, next round, reload, pinned checker, 360 and 600 px, " + fails.length + " failure(s) ===");
  process.exit(fails.length ? 1 : 0);
})();
