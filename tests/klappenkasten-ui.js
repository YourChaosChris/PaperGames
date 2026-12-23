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
    // The computer plays at once, so the turn is over when the turn counter moved.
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
    check(w + "no page error " + errors.join("|"), errors.length === 0);
    await ctx.close();
  }
  await browser.close();
  console.log("=== KLAPPENKASTEN UI: the computer's turn named in the status line, 360 and 600 px, " + fails.length + " failure(s) ===");
  process.exit(fails.length ? 1 : 0);
})();
