#!/usr/bin/env node
// Dice Drift in the browser, English page at 360 x 640 (and 600 wide).
// Two players: the grid, the table under it, a scripted roll draws a line and
// passes the turn, a blocked step is lost, the last roll of the second player,
// the draw; save and load after a reload; against the computer a whole game
// ends with a result and one stats entry; resign; the roll button is at least
// 44 px, no sideways scroll at 360 and 600 px, no page error, no key names.
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || process.argv[2] || "http://localhost:8000/";
const fails = [];
const check = (name, ok) => { if (!ok) { fails.push(name); console.log("FAIL " + name); } };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, serviceWorkers: "block" });
  await ctx.addInitScript(() => { window.__origRandom = Math.random; try { localStorage.setItem("papergames_ai_pacing", "fast"); } catch (e) { /* ignore */ } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("dialog", (d) => d.accept());
  await page.goto(BASE + "wuerfelspur.html?lang=en", { waitUntil: "load" });
  await page.waitForTimeout(500);
  const status = () => page.evaluate(() => document.getElementById("board-info").textContent);
  const S = () => page.evaluate(() => AppStateWuerfelspur.state);
  const meta = () => page.evaluate(() => document.getElementById("game-meta").textContent);
  const closeModal = () => page.evaluate(() => { const m = document.querySelector("#result-modal-overlay button"); if (m) m.click(); });
  // The next roll shows this face.
  const next = (face) => page.evaluate((f) => { Math.random = () => (f - 0.5) / 6; }, face);
  const roll = async (face) => { await next(face); await page.click("#wuerfelspur-roll"); };
  const setState = (fn, arg) => page.evaluate(([src, a]) => {
    const st = AppStateWuerfelspur.state;
    new Function("st", "a", src)(st, a);
    setStateWuerfelspur(st); updateWuerfelspurBoard(); updateGameLabelsWuerfelspur(); showPromptWuerfelspur();
  }, [fn, arg]);

  // The page starts a game against the computer by itself (like the other games): the person rolls first.
  check("starts against the computer, your turn " + await status(), await page.evaluate(() => AppStateWuerfelspur.mode === "offline-ai" && !document.getElementById("wuerfelspur-roll").disabled) && /Your turn/.test(await status()));

  // Two players.
  await page.evaluate(() => document.getElementById("mode-offline").click());
  await page.waitForTimeout(150);
  check("status: solid line to roll " + await status(), /Solid line to roll/.test(await status()));
  check("63 dots (7 x 9) and two start rings", await page.evaluate(() => {
    const c = Array.from(document.querySelectorAll("#wuerfelspur-board circle"));
    return c.filter((e) => e.getAttribute("r") === "0.8").length === 63 && c.filter((e) => e.getAttribute("r") === "3.2").length === 2;
  }));
  check("table has six cells with arrows", await page.evaluate(() => {
    const c = Array.from(document.querySelectorAll("#wuerfelspur-table .ws-cell")).map((e) => e.textContent);
    return c.length === 6 && c.join("|") === ["1←", "2↘", "3↓", "4↙", "5→", "6↓"].join("|");
  }));
  check("roll button at least 44 px", await page.evaluate(() => { const r = document.getElementById("wuerfelspur-roll").getBoundingClientRect(); return r.width >= 44 && r.height >= 44; }));
  check("no sideways scroll at 360", await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 0));

  // Face 3: one step down; the line is drawn, the turn passes, the table marks the face.
  await roll(3);
  let s = await S();
  check("face 3: solid line one down " + JSON.stringify(s.pos[0]), s.pos[0].x === 1 && s.pos[0].y === 1 && s.lines.length === 1 && s.turn === 1);
  check("line drawn solid", await page.evaluate(() => { const l = document.querySelectorAll("#wuerfelspur-board line:not([x1='3']):not([x1='0'])"); return !!document.querySelector("#wuerfelspur-board line[stroke-width='2']") && !document.querySelector("#wuerfelspur-board line[stroke-dasharray]") && l.length >= 1; }));
  check("table marks face 3", await page.evaluate(() => document.querySelector('.ws-cell[data-face="3"]').classList.contains("ws-hit") && document.querySelectorAll(".ws-hit").length === 1));
  check("meta shows the roll " + await meta(), /Rolled 3: ↓/.test(await meta()));
  check("status: dashed line to roll " + await status(), /Dashed line to roll/.test(await status()));
  await roll(3);
  check("dashed line drawn dashed", await page.evaluate(() => !!document.querySelector("#wuerfelspur-board line[stroke-dasharray]")));

  // A blocked step is lost: over the left edge.
  await setState("st.pos[0] = { x: 0, y: 3 }; st.turn = 0; st.last = null;");
  await roll(1);
  s = await S();
  check("blocked step: stays, no new line, turn passes", s.last.blocked && s.pos[0].x === 0 && s.pos[0].y === 3 && s.turn === 1);
  check("meta says no free step " + await meta(), /no free step/.test(await meta()));

  // Last roll of the second player: the first reaches the bottom, the second misses.
  await page.evaluate(() => document.getElementById("mode-offline").click());
  await setState("st.pos[0] = { x: 3, y: 7 };");
  await roll(3);
  check("first on the bottom row: the game goes on", !(await S()).result && (await S()).turn === 1 && /Dashed line to roll/.test(await status()));
  await roll(1);
  let over = await page.evaluate(() => ({ over: AppStateWuerfelspur.gameOver, res: AppStateWuerfelspur.state.result, text: document.getElementById("game-result").textContent }));
  check("second misses: solid line wins " + JSON.stringify(over), over.over && over.res.winner === 0 && /solid line wins/i.test(over.text));
  check("no roll after the end", await page.evaluate(() => document.getElementById("wuerfelspur-roll").disabled));
  await closeModal();

  // A draw: both on the bottom row in the same round.
  await page.evaluate(() => document.getElementById("mode-offline").click());
  await setState("st.pos[0] = { x: 3, y: 7 }; st.pos[1] = { x: 5, y: 7 };");
  await roll(3);
  await roll(3);
  over = await page.evaluate(() => ({ over: AppStateWuerfelspur.gameOver, res: AppStateWuerfelspur.state.result, text: document.getElementById("game-result").textContent }));
  check("both reach the bottom row: draw " + JSON.stringify(over), over.over && over.res.winner === null && /Draw/.test(over.text));
  await closeModal();

  // Save and load: a running game comes back after a reload.
  await page.evaluate(() => document.getElementById("mode-offline").click());
  await roll(2);
  await roll(5);
  const before = await S();
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(500);
  const after = await S();
  check("game back after reload", JSON.stringify(after) === JSON.stringify(before) && (await page.$$eval("#wuerfelspur-table .ws-cell", (e) => e.length)) === 6 && await page.evaluate(() => !document.getElementById("wuerfelspur-roll").disabled));

  // 600 px.
  await page.setViewportSize({ width: 600, height: 800 });
  await page.waitForTimeout(200);
  check("no sideways scroll at 600", await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 0));
  await page.setViewportSize({ width: 360, height: 640 });

  // Against the computer: the person is the solid line; the computer rolls by itself; a whole game ends.
  await page.evaluate(() => {
    window.__wsRec = [];
    const rec = GameStats.record;
    GameStats.record = (g, o, x) => { window.__wsRec.push(g + ":" + o); return rec(g, o, x); };
    document.getElementById("mode-offline-ai").click();
    document.getElementById("start-wuerfelspur-game").click();
  });
  check("computer game: your turn " + await status(), /Your turn/.test(await status()));
  await page.evaluate(() => { Math.random = window.__origRandom; });
  let rolls = 0;
  while (rolls < 120) {
    const st = await page.evaluate(() => ({ over: AppStateWuerfelspur.gameOver, mine: AppStateWuerfelspur.turn === AppStateWuerfelspur.humanColor, dis: document.getElementById("wuerfelspur-roll").disabled }));
    if (st.over) break;
    if (!st.mine) {
      check("roll button off while the computer rolls", st.dis);
      await page.waitForTimeout(40);
      continue;
    }
    await page.click("#wuerfelspur-roll");
    rolls++;
  }
  const end = await page.evaluate(() => ({ over: AppStateWuerfelspur.gameOver, res: AppStateWuerfelspur.state.result, shown: !!document.getElementById("game-result").textContent, rec: window.__wsRec.join() }));
  check("computer game ends " + JSON.stringify(end), end.over && end.shown && !!end.res);
  check("one stats entry " + end.rec, /^wuerfelspur:(win|loss|draw)$/.test(end.rec));
  await closeModal();

  // Resign against the computer: the person loses.
  await page.evaluate(() => { document.getElementById("mode-offline-ai").click(); document.getElementById("start-wuerfelspur-game").click(); });
  await page.waitForTimeout(200);
  await page.click(".more-actions");
  await page.click("#resign-button");
  check("resign: a loss", await page.evaluate(() => AppStateWuerfelspur.gameOver && /resignation/.test(document.getElementById("game-result").textContent) && window.__wsRec[window.__wsRec.length - 1] === "wuerfelspur:loss"));
  await closeModal();

  // Task 260: the settings under the board.
  const pressed = () => page.evaluate(() => Array.from(document.querySelectorAll("#ws-setup .ws-pick[aria-pressed='true']")).map((b) => b.dataset.opt + "=" + b.dataset.val).join(","));
  const pick = (opt, val) => page.click('#ws-setup .ws-pick[data-opt="' + opt + '"][data-val="' + val + '"]');
  await page.evaluate(() => { localStorage.removeItem("einkchess_wuerfelspur_setup"); });
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(400);
  check("defaults pressed: " + await pressed(), await pressed() === "start=outer,cross=false,size=small,side=left,moves=fixed");
  check("setup buttons at least 44 px", await page.evaluate(() => Array.from(document.querySelectorAll("#ws-setup .ws-pick")).every((b) => { const r = b.getBoundingClientRect(); return r.height >= 44 && r.width >= 44; })));
  // (The page restores the last mode, here the computer game; the side shows there.)
  check("side row shows against the computer", await page.evaluate(() => !document.getElementById("ws-side-row").classList.contains("hidden")));
  await page.evaluate(() => document.getElementById("mode-offline").click());
  await page.waitForTimeout(150);
  check("side row hidden for two players", await page.evaluate(() => document.getElementById("ws-side-row").classList.contains("hidden")));
  check("no sideways scroll with the setup at 360", await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 0));
  await pick("start", "inner"); await pick("cross", "true"); await pick("size", "large"); await pick("moves", "choice");
  check("choices pressed: " + await pressed(), await pressed() === "start=inner,cross=true,size=large,side=left,moves=choice");
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(400);
  check("choices remembered after a reload: " + await pressed(), await pressed() === "start=inner,cross=true,size=large,side=left,moves=choice");
  await page.evaluate(() => document.getElementById("mode-offline").click());
  await page.waitForTimeout(150);
  check("large board: 117 dots, rings at columns 3 and 5", await page.evaluate(() => {
    const c = Array.from(document.querySelectorAll("#wuerfelspur-board circle"));
    const rings = c.filter((e) => e.getAttribute("r") === "3.2").map((e) => Math.round((parseFloat(e.getAttribute("cx")) - 6) / 10));
    return c.filter((e) => e.getAttribute("r") === "0.8").length === 117 && rings.join() === "3,5";
  }));
  check("choice table: 2 diagonal down, 4 sideways, 5 diagonal up (task 264)", await page.evaluate(() => Array.from(document.querySelectorAll("#wuerfelspur-table .ws-cell")).map((e) => e.textContent).join("|") === ["1↓", "2↙↘", "3↑", "4←→", "5↖↗", "6↓"].join("|")));
  // A number with two free steps asks; the roll button waits; the pick moves the line.
  await next(2); await page.click("#wuerfelspur-roll");
  check("two choice buttons " + await status(), (await page.locator("#ws-choice .ws-choice-btn").count()) === 2 && /Choose a step/.test(await status()));
  check("roll button off while choosing", await page.evaluate(() => document.getElementById("wuerfelspur-roll").disabled));
  check("choice buttons at least 44 px", await page.evaluate(() => Array.from(document.querySelectorAll("#ws-choice .ws-choice-btn")).every((b) => b.getBoundingClientRect().height >= 44)));
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(400);
  check("the waiting choice comes back after a reload", (await page.locator("#ws-choice .ws-choice-btn").count()) === 2);
  await page.locator("#ws-choice .ws-choice-btn").nth(1).click();
  let cs = await S();
  check("second step: down-right " + JSON.stringify(cs.pos[0]), cs.pos[0].x === 4 && cs.pos[0].y === 1 && cs.turn === 1 && (await page.locator("#ws-choice .ws-choice-btn").count()) === 0 && /Rolled 2: ↘/.test(await meta()));
  // Against the computer: the side row shows, "right" puts the person on the right start dot.
  await page.evaluate(() => { document.getElementById("mode-offline-ai").click(); });
  check("side row shows against the computer", await page.evaluate(() => !document.getElementById("ws-side-row").classList.contains("hidden")));
  await pick("side", "right");
  await page.evaluate(() => { document.getElementById("start-wuerfelspur-game").click(); });
  await page.waitForTimeout(200);
  cs = await S();
  check("person on the right start dot, still begins " + JSON.stringify(cs.pos), cs.pos[0].x === 5 && cs.pos[1].x === 3 && cs.turn === 0 && !(await page.evaluate(() => document.getElementById("wuerfelspur-roll").disabled)));
  check("label above the board " + await page.evaluate(() => document.getElementById("ws-you").textContent), (await page.evaluate(() => document.getElementById("ws-you").textContent)) === "You play the right start point.");
  // The computer picks for itself in a whole game with choices.
  await page.evaluate(() => { Math.random = window.__origRandom; });
  let r2 = 0;
  while (r2 < 400) {
    const st = await page.evaluate(() => ({ over: AppStateWuerfelspur.gameOver, mine: AppStateWuerfelspur.turn === AppStateWuerfelspur.humanColor, pend: AppStateWuerfelspur.pendingRoll !== null }));
    if (st.over) break;
    if (st.pend) { await page.locator("#ws-choice .ws-choice-btn").first().click(); r2++; continue; }
    if (!st.mine) { await page.waitForTimeout(40); continue; }
    await page.click("#wuerfelspur-roll");
    r2++;
  }
  check("game with choices and the computer ends", await page.evaluate(() => AppStateWuerfelspur.gameOver && !!AppStateWuerfelspur.state.result));
  await closeModal();
  // An old saved game (no opts, no starts) loads and plays on.
  await page.evaluate(() => {
    const old = WuerfelspurCore.createInitialState();
    delete old.opts; delete old.starts;
    localStorage.setItem("einkchess_wuerfelspur_setup", JSON.stringify({ start: "inner", size: "large", moves: "choice" }));
    GameStorage.save("einkchess_save_wuerfelspur", { mode: "offline", state: old });
  });
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(500);
  check("old save loads as the original game", await page.evaluate(() => AppStateWuerfelspur.state.cols === 7 && !AppStateWuerfelspur.state.starts && document.querySelectorAll("#wuerfelspur-table .ws-cell")[1].textContent === "2↘"));
  await page.evaluate(() => { Math.random = () => 0.4; });
  await page.click("#wuerfelspur-roll");
  check("old save: a roll draws a line", await page.evaluate(() => AppStateWuerfelspur.state.lines.length === 1 && AppStateWuerfelspur.turn === 1));
  await page.setViewportSize({ width: 600, height: 800 });
  check("no sideways scroll at 600 with the setup", await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 0));
  await page.setViewportSize({ width: 360, height: 640 });

  check("no key names in the page", await page.evaluate(() => !/\b(ws_|wuerfelspur_|msg_t_)/.test(document.body.innerText)));
  check("page errors " + errors.join(" | "), errors.length === 0);
  await browser.close();
  console.log(`=== WUERFELSPUR UI: grid and table, scripted rolls, blocked step, last roll, draw, save and load, computer game played out, resign, ${fails.length} failure(s) ===`);
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
