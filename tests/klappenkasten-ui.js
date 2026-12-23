#!/usr/bin/env node
// Klappenkasten in the browser (task 270), English page at 360 x 640 and 600
// wide, one person against one computer: when the computer has played its
// turn, the status line at the person's roll says what it did (the dice and
// the flaps it closed, or that it got stuck) and it stays until the person
// rolls; the log below still has it. No sideways scroll, no page error.
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || process.argv[2] || "http://localhost:8000/";
const fails = [];
const check = (name, ok) => { if (!ok) { fails.push(name); console.log("FAIL " + name); } };

// The person's turn: roll two dice, close any flaps that add up, until the turn passes.
async function humanTurn(page) {
  const seq0 = await page.evaluate(() => AppStateKK.state.seq);
  for (let i = 0; i < 60; i++) {
    const st = await page.evaluate(() => ({ phase: AppStateKK.state.phase, seq: AppStateKK.state.seq, cpu: !!AppStateKK.state.computer[AppStateKK.state.current] }));
    // The computer's turns are played at once, so the turn is over when the counter moved.
    if (st.phase === "over" || st.cpu || st.seq !== seq0) return;
    if (st.phase === "roll") { await page.click("#kk-roll2"); continue; }
    const pick = await page.evaluate(() => {
      const s = AppStateKK.state, need = s.dice.reduce((a, b) => a + b, 0), open = s.open.slice();
      for (let mask = 1; mask < (1 << open.length); mask++) {
        const sub = open.filter((_, k) => mask & (1 << k));
        if (sub.reduce((a, b) => a + b, 0) === need) return sub;
      }
      return null;
    });
    if (!pick) return;
    for (const n of pick) await page.locator("#kk-flaps button", { hasText: new RegExp("^" + n + "$") }).click();
    await page.click("#kk-close");
  }
}

// Task 283: the computer's turns one roll at a time.
const stepView = (page) => page.evaluate(() => {
  const box = (id) => { const e = document.getElementById(id); return e && e.offsetHeight > 0 ? e.getBoundingClientRect() : null; };
  const r = AppStateKK.replay, st = r ? r.steps[r.at] : null;
  const seen = ["kk-step", "kk-dice", "kk-flaps", "kk-next"].map(box);
  return {
    step: st, last: r ? r.at === r.steps.length - 1 : false, count: r ? r.steps.length : 0,
    text: (document.getElementById("kk-step") || {}).textContent || "",
    dice: document.getElementById("kk-dice").getAttribute("aria-label") || "",
    ringed: Array.from(document.querySelectorAll(".kk-flap-last")).map((f) => parseInt(f.textContent, 10)),
    open: Array.from(document.querySelectorAll("#kk-flaps button:not(:disabled)")).map((f) => parseInt(f.textContent, 10)),
    next: !!box("kk-next"), skip: !!box("kk-skip"), roll: !!box("kk-roll2"),
    heights: [box("kk-next"), box("kk-skip")].map((b) => (b ? b.height : 0)),
    visible: seen.every((b) => b && b.top >= -1 && b.bottom <= innerHeight + 1),
    log: document.getElementById("kk-last").textContent,
    state: JSON.stringify(AppStateKK.state),
    status: document.getElementById("board-info").textContent.trim(),
    over: AppStateKK.state.phase === "over", result: document.getElementById("game-result").textContent.trim(),
    overflow: document.documentElement.scrollWidth - innerWidth
  };
});

async function startKK(page, players, rounds) {
  await page.evaluate(([p, r]) => {
    // A result window of the game before would cover the buttons.
    if (window.ResultModal) window.ResultModal.hide();
    DiceCommon.setMode("ai");
    document.getElementById("kk-players").value = String(p);
    document.getElementById("kk-rounds").value = String(r);
    startGameKK();
  }, [players, rounds]);
}

async function replayChecks(page, w) {
  await startKK(page, 3, 3);
  await humanTurn(page);
  const first = await stepView(page);
  check(w + "the computer's first roll waits for Continue", first.next && first.skip && !first.roll && !!first.step);
  if (!first.step) return;
  const saved = await page.evaluate(() => localStorage.getItem("einkchess_save_klappenkasten"));
  // Reload in the middle: same step, same state, nothing rolled again.
  await page.click("#kk-next");
  const before = await stepView(page);
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(500);
  const after = await stepView(page);
  check(w + "reload keeps the shown step", after.text === before.text && after.state === before.state && after.next);
  // Walk through every step.
  await page.evaluate((v) => localStorage.setItem("einkchess_save_klappenkasten", v), saved);
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(500);
  const players = new Set();
  let n = 0, stuckSeen = false;
  for (; n < 80; n++) {
    const v = await stepView(page);
    if (!v.step) break;
    players.add(v.step.player);
    const dice = v.step.dice.join(", ");
    check(w + "step dice " + dice + " / " + v.dice, v.dice.indexOf(dice) >= 0);
    check(w + "marked flaps are the closed ones " + JSON.stringify([v.ringed, v.step.hit]), JSON.stringify(v.ringed.sort((a, b) => a - b)) === JSON.stringify(v.step.hit));
    check(w + "board after the step " + JSON.stringify([v.open, v.step.open]), v.step.hit.length ? v.open.every((f) => v.step.open.indexOf(f) >= 0) : true);
    if (v.step.hit.length) check(w + "sentence names roll and flaps: " + v.text, /rolls .*\d.* and closes .*\d/.test(v.text));
    else { stuckSeen = true; check(w + "sentence of the roll that does not fit: " + v.text, /nothing fits\. \d+ points/.test(v.text)); }
    check(w + "dice, board and Continue visible together: " + n, v.visible);
    check(w + "buttons 44 px " + v.heights, v.heights.every((h) => h >= 43.5));
    check(w + "the log does not give the turn away", v.log === "");
    check(w + "no sideways scroll", v.overflow <= 0);
    await page.click("#kk-next");
  }
  const end = await stepView(page);
  check(w + "both computers, ending with a stuck roll", end.over || (players.size === 2 && stuckSeen));
  // A computer that shuts the box ends the whole game; then there is no turn left.
  check(w + "then it is your turn: " + end.status, !end.step && !end.next && (end.over || (end.roll && /Your turn/.test(end.status) && /Computer 1 closed|Computer 1:/.test(end.status))));
  check(w + "the log has the turns", /Computer/.test(end.log));
  // Skip ends at the same state as Continue.
  await page.evaluate((v) => localStorage.setItem("einkchess_save_klappenkasten", v), saved);
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(500);
  await page.click("#kk-skip");
  const skipped = await stepView(page);
  check(w + "Skip ends at the same state", !skipped.step && skipped.state === end.state && skipped.status === end.status);
  // The last round: the result only opens after the steps.
  let shown = false;
  for (let g = 0; g < 8 && !shown; g++) {
    await startKK(page, 2, 1);
    await humanTurn(page);
    const v = await stepView(page);
    if (!v.step) continue;
    shown = true;
    check(w + "no result while the computer's turn shows", v.over && v.result === "");
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(500);
    const back = await stepView(page);
    check(w + "reload keeps the last turn", !!back.step && back.over && back.result === "");
    await page.click("#kk-skip");
    const done = await stepView(page);
    check(w + "result after the steps", done.result.length > 0 && !done.next);
    check(w + "save gone", await page.evaluate(() => localStorage.getItem("einkchess_save_klappenkasten") === null));
    await page.evaluate(() => { if (window.ResultModal) window.ResultModal.hide(); });
  }
  check(w + "the last turn was shown", shown);
}

(async () => {
  const browser = await chromium.launch();
  for (const vp of [{ width: 360, height: 640 }, { width: 600, height: 800 }]) {
    const w = vp.width + ": ";
    const ctx = await browser.newContext({ viewport: vp, serviceWorkers: "block" });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(BASE + "klappenkasten.html?lang=en", { waitUntil: "load" });
    await page.waitForTimeout(400);
    await page.evaluate(() => {
      DiceCommon.setMode("ai");
      document.getElementById("kk-players").value = "2";
      document.getElementById("kk-rounds").value = "3";
      startGameKK();
    });
    let seen = false;
    for (let t = 0; t < 12 && !seen; t++) {
      await humanTurn(page);
      if (await page.evaluate(() => !!AppStateKK.replay)) await page.click("#kk-skip");
      const r = await page.evaluate(() => {
        const s = AppStateKK.state;
        return { human: !s.computer[s.current] && s.phase === "roll", log: AppStateKK.log.length && s.computer[AppStateKK.log[0].player], status: document.getElementById("board-info").textContent.trim() };
      });
      if (r.human && r.log) {
        seen = true;
        check(w + "status names what the computer did: " + r.status, /^Computer (closed: |.*(stuck|shut|points))/i.test(r.status) || /Computer/.test(r.status.split("Your turn")[0]) && r.status.indexOf("Your turn") > 5);
        check(w + "status still asks to roll: " + r.status, /Your turn/.test(r.status));
      }
    }
    check(w + "a computer turn was seen", seen);
    await page.click("#kk-roll2");
    check(w + "after rolling the line is the plain hint", await page.evaluate(() => !/^Computer/.test(document.getElementById("board-info").textContent.trim())));
    check(w + "no sideways scroll", await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 0));
    await replayChecks(page, w);
    check(w + "no page error " + errors.join("|"), errors.length === 0);
    await ctx.close();
  }
  await browser.close();
  console.log("=== KLAPPENKASTEN UI: the computer's turn named in the status line and shown roll by roll (task 283), 360 and 600 px, " + fails.length + " failure(s) ===");
  process.exit(fails.length ? 1 : 0);
})();
