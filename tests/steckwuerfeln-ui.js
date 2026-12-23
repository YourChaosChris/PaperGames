#!/usr/bin/env node
// Steckwürfeln in the browser (task 167), German page at 360 x 640, one
// person against two computers. Points, one round: the roll that ends your
// turn stays on screen ("Letzter Wurf: Du") with "Weiter"; each computer
// plays its whole turn only on "Weiter", the status names all its rolls
// ("Computer 1 hat ... gewürfelt.") and its dice stay; a reload while a
// computer waits keeps that. After the last turn the result does not open
// by itself: the last roll stays, the button says "Ergebnis"; saved and back
// after a reload; the result opens on the tap and the save is gone. Shared
// board: after your peg computer 1 plays at once and the holes it pegged
// have a ring. An old save without the new fields loads. Buttons 44 px, no
// sideways scroll, no page error.
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || process.argv[2] || "http://localhost:8000/";
const fails = [];
const check = (name, ok) => { if (!ok) { fails.push(name); console.log("FAIL " + name); } };

const view = (page) => page.evaluate(() => {
  const next = document.getElementById("sw-next");
  const s = AppStateSW.state;
  return {
    status: document.getElementById("board-info").textContent.trim(),
    next: next.offsetHeight > 0 ? next.textContent.trim() : "",
    nextH: next.getBoundingClientRect().height,
    roll: document.getElementById("sw-roll").offsetHeight > 0,
    who: document.getElementById("sw-dice-who").textContent.trim(),
    dice: (document.getElementById("sw-dice").getAttribute("aria-label") || ""),
    phase: s.phase, cur: s.current, seq: s.seq, pending: AppStateSW.pending,
    result: document.getElementById("game-result").textContent.trim(),
    overflow: document.documentElement.scrollWidth - innerWidth
  };
});

const stepView = (page) => page.evaluate(() => {
  const box = (id) => { const e = document.getElementById(id); return e && e.offsetHeight > 0 ? e.getBoundingClientRect() : null; };
  const r = AppStateSW.replay, st = r ? r.steps[r.at] : null;
  const nums = (sel) => Array.from(document.querySelectorAll(sel)).map((h) => parseInt(h.textContent, 10));
  return {
    step: st,
    text: (document.getElementById("sw-step") || {}).textContent || "",
    dice: document.getElementById("sw-dice").getAttribute("aria-label") || "",
    ringed: nums(".sw-hole-last"), pegged: nums(".sw-hole-pegged"),
    next: !!box("sw-next"), skip: !!box("sw-skip"), roll: !!box("sw-roll"),
    heights: [box("sw-next"), box("sw-skip")].map((b) => (b ? b.height : 0)),
    visible: ["sw-step", "sw-dice", "sw-holes", "sw-next"].map(box).every((b) => b && b.top >= -1 && b.bottom <= innerHeight + 1),
    log: document.getElementById("sw-last").textContent,
    state: JSON.stringify(AppStateSW.state),
    overflow: document.documentElement.scrollWidth - innerWidth
  };
});

// Taps the first hole of a legal way (task 234: the way buttons may also
// name a way whose holes are taken).
async function tapLegal(page) {
  const n = await page.evaluate(() => SteckwuerfelnCore.choices(AppStateSW.state)[0][0]);
  const holes = await page.$$("#sw-holes button");
  for (const h of holes) if ((await h.textContent()).trim() === String(n)) { await h.click(); return; }
}

// The person's whole turn: roll and take the first way until the turn ends.
async function humanTurn(page) {
  for (let i = 0; i < 40; i++) {
    const st = await page.evaluate(() => ({ phase: AppStateSW.state.phase, cpu: !!AppStateSW.state.computer[AppStateSW.state.current] }));
    if (st.phase === "over" || st.cpu) return;
    if (st.phase === "plug") await tapLegal(page);
    else await page.click("#sw-roll");
    await page.waitForTimeout(30);
  }
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, serviceWorkers: "block" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(BASE + "steckwuerfeln.html?lang=de", { waitUntil: "load" });
  await page.waitForTimeout(500);
  await page.evaluate(() => {
    DiceCommon.setMode("ai");
    document.getElementById("sw-players").value = "3";
    document.getElementById("sw-mode").value = "score";
    document.getElementById("sw-rounds").value = "1";
    document.getElementById("sw-sixes").value = "plug";
    startGameSW();
  });
  check("you begin", await page.evaluate(() => AppStateSW.state.current === 0 && !AppStateSW.state.computer[0]));
  await humanTurn(page);
  const a = await view(page);
  check("your last roll stays " + JSON.stringify(a), a.who === "Letzter Wurf: Du" && /Würfel/.test(a.dice) && /^Du: .* nichts passt\./.test(a.status));
  check("then Weiter for computer 1: " + a.status, a.next === "Weiter" && !a.roll && /Computer 1 ist dran: tippe auf Weiter\.$/.test(a.status) && a.cur === 1);
  check("Weiter 44 px (" + a.nextH + ")", a.nextH >= 43.5);
  // Task 283: the computers' turns one roll at a time.
  await page.click("#sw-next");
  await page.waitForTimeout(50);
  const b = await stepView(page);
  check("computer 1 shows its first roll " + JSON.stringify(b), !!b.step && b.step.player === 1 && b.next && b.skip && !b.roll);
  const saved = await page.evaluate(() => localStorage.getItem("einkchess_save_steckwuerfeln"));
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(600);
  const c = await stepView(page);
  check("reload keeps the shown step " + JSON.stringify([b.text, c.text]), c.text === b.text && c.state === b.state && c.next);
  const players = new Set();
  let stuck = 0, pegs = 0;
  for (let n = 0; n < 80; n++) {
    const v = await stepView(page);
    if (!v.step) break;
    players.add(v.step.player);
    check("step dice " + v.dice, v.dice.indexOf(v.step.dice.join(", ")) >= 0);
    check("ringed holes are the pegged ones " + JSON.stringify([v.ringed, v.step.hit]), JSON.stringify(v.ringed) === JSON.stringify(v.step.hit));
    check("pegged holes are filled " + JSON.stringify([v.pegged, v.step.open]), v.pegged.length === 11 - v.step.open.length);
    if (v.step.kind === "peg") { pegs++; check("sentence: " + v.text, /^Computer \d würfelt .*\d.* und steckt .*\d/.test(v.text)); }
    if (v.step.kind === "stuck") { stuck++; check("sentence: " + v.text, /^Computer \d: .* nichts passt\. \d+ Punkte/.test(v.text)); }
    check("dice, board and Weiter visible together", v.visible);
    check("buttons 44 px " + v.heights, v.heights.every((h) => h >= 43.5));
    check("the log does not give the turn away", v.log === "");
    check("no sideways scroll", v.overflow <= 0);
    await page.click("#sw-next");
    await page.waitForTimeout(20);
  }
  check("both computers showed pegs and a stuck roll (" + pegs + ", " + stuck + ")", players.size === 2 && pegs > 0 && stuck === 2);
  const d = await view(page);
  check("game over waits for Ergebnis " + JSON.stringify(d), d.phase === "over" && d.pending && d.next === "Ergebnis" && /Das Spiel ist aus: tippe auf Ergebnis\.$/.test(d.status) && d.result === "" && d.who === "Letzter Wurf: Computer 2");
  check("the log names rolls and holes", /Computer 2 hat gesteckt: .*→/.test(await page.evaluate(() => document.getElementById("sw-last").textContent)));
  check("no result window yet", await page.evaluate(() => !Array.from(document.querySelectorAll(".result-modal, #result-modal")).some((m) => m.offsetHeight > 0)));
  check("saved while waiting", await page.evaluate(() => { const v = JSON.parse(localStorage.getItem("einkchess_save_steckwuerfeln") || "null"); return !!v && v.pending === true && v.state.phase === "over"; }));
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(600);
  const e = await view(page);
  check("reload keeps the end " + JSON.stringify(e), e.phase === "over" && e.next === "Ergebnis" && e.status === d.status);
  await page.click("#sw-next");
  await page.waitForTimeout(100);
  const f = await view(page);
  check("result after the tap " + JSON.stringify(f), f.result.length > 0 && f.next === "" && !f.pending);
  check("save gone after the result", await page.evaluate(() => localStorage.getItem("einkchess_save_steckwuerfeln") === null));
  await page.evaluate(() => { if (window.ResultModal) window.ResultModal.hide(); });

  // Skip and Continue lead to the same kind of end: your turn or the result.
  await page.evaluate((v) => localStorage.setItem("einkchess_save_steckwuerfeln", v), saved);
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(600);
  await page.click("#sw-skip");
  const k = await view(page);
  check("Skip plays to the end " + JSON.stringify(k), k.phase === "over" && k.next === "Ergebnis" && k.who === "Letzter Wurf: Computer 2");

  // Every way to play, three computers: all steps and Skip end at your turn or the result.
  for (const mode of ["score", "shared"]) {
    for (const sixes of ["again", "out", "plug"]) {
      for (const skip of [false, true]) {
        await page.evaluate(([m, x]) => {
          DiceCommon.setMode("ai");
          document.getElementById("sw-players").value = "4";
          document.getElementById("sw-mode").value = m;
          document.getElementById("sw-sixes").value = x;
          document.getElementById("sw-rounds").value = "1";
          startGameSW();
        }, [mode, sixes]);
        let bad = 0, steps = 0;
        for (let n = 0; n < 400; n++) {
          const st = await page.evaluate(() => ({ replay: !!AppStateSW.replay, phase: AppStateSW.state.phase, cpu: !!AppStateSW.state.computer[AppStateSW.state.current], pending: AppStateSW.pending, me: !AppStateSW.state.out[0] }));
          if (st.replay) { steps++; if (!(await stepView(page)).visible) bad++; await page.click(skip ? "#sw-skip" : "#sw-next"); continue; }
          if (st.phase === "over") break;
          if (st.cpu) { await page.click("#sw-next"); continue; }
          if (st.phase === "plug") await tapLegal(page); else await page.click("#sw-roll");
        }
        const end = await view(page);
        check(mode + "/" + sixes + "/" + (skip ? "skip" : "continue") + " ends with the result " + JSON.stringify([steps, bad, end.phase]), end.phase === "over" && end.pending && bad === 0 && steps >= 0);
      }
    }
  }

  // Shared board: computer 1 answers your peg at once; its holes have a ring.
  let ringed = false;
  for (let g = 0; g < 6 && !ringed; g++) {
    await page.evaluate(() => { document.getElementById("sw-mode").value = "shared"; document.getElementById("sw-players").value = "2"; startGameSW(); });
    await page.click("#sw-roll");
    await page.waitForTimeout(30);
    if (!(await page.$("#sw-ways button"))) continue;
    await tapLegal(page);
    await page.waitForTimeout(50);
    const sv = await stepView(page);
    if (sv.step && sv.step.kind === "peg") check("shared: step with ringed holes " + sv.text, JSON.stringify(sv.ringed) === JSON.stringify(sv.step.hit) && /^Computer würfelt .*\d.* und steckt .*\d/.test(sv.text));
    if (sv.step) await page.click("#sw-next");
    const r = await page.evaluate(() => ({ last: AppStateSW.state.last, rings: Array.from(document.querySelectorAll(".sw-hole-last")).map((h) => parseInt(h.textContent, 10)), status: document.getElementById("board-info").textContent.trim() }));
    if (r.last && r.last.player === 1 && r.last.kind === "plug") {
      ringed = true;
      check("shared: ring on the computer's holes " + JSON.stringify(r), JSON.stringify(r.rings) === JSON.stringify(r.last.fields) && /^Computer hat \d \+ \d gewürfelt\./.test(r.status) && /Du bist dran\. Wirf die zwei Würfel\.$/.test(r.status));
    }
  }
  check("shared: computer pegged after you", ringed);

  // Task 234: nothing suggested in advance. Without move suggestions no hole
  // is marked, every free hole can be tapped, a hole that does not fit pegs
  // nothing and says what would; level Easy or the setting mark them again.
  const toPlug = async (level, hints) => {
    await page.evaluate(([lv, h]) => {
      MoveHints.setEnabled(h);
      DiceCommon.setMode("ai");
      document.getElementById("sw-players").value = "2";
      document.getElementById("sw-mode").value = "score";
      document.getElementById("sw-sixes").value = "plug";
      document.getElementById("sw-level").value = String(lv);
      startGameSW();
    }, [level, hints]);
    await page.click("#sw-roll");
    await page.waitForTimeout(30);
    return page.evaluate(() => {
      const s = AppStateSW.state;
      const legal = [].concat.apply([], SteckwuerfelnCore.choices(s)).sort((x, y) => x - y);
      return {
        phase: s.phase, dice: s.dice.slice(), legal: legal,
        marked: Array.from(document.querySelectorAll(".sw-hole-way")).map((h) => parseInt(h.textContent, 10)).sort((x, y) => x - y),
        buttons: document.querySelectorAll("#sw-holes button").length, free: s.open.length
      };
    });
  };
  const h0 = await toPlug(3, false);
  check("234: no marked hole without suggestions " + JSON.stringify(h0), h0.phase === "plug" && h0.marked.length === 0 && h0.buttons === h0.free);
  if (process.env.SHOT_DIR) await page.screenshot({ path: process.env.SHOT_DIR + "/sw-234-360.png", fullPage: true });
  const wrong = await page.evaluate(() => {
    const s = AppStateSW.state;
    const legal = [].concat.apply([], SteckwuerfelnCore.choices(s));
    const n = s.open.filter((f) => legal.indexOf(f) < 0)[0];
    const before = JSON.stringify(s);
    Array.from(document.querySelectorAll("#sw-holes button")).filter((b) => b.textContent === String(n))[0].click();
    return { same: JSON.stringify(AppStateSW.state) === before, status: document.getElementById("board-info").textContent.trim(), dice: s.dice };
  });
  const a0 = wrong.dice[0], b0 = wrong.dice[1];
  const want = a0 !== b0 && a0 >= 2 && b0 >= 2 ? "Würfel " + a0 + " und " + b0 + ": Loch " + (a0 + b0) + " oder die Löcher beider Würfel." : "Würfel " + a0 + " und " + b0 + ": nur Loch " + (a0 + b0) + ".";
  check("234: wrong hole pegs nothing and says why " + JSON.stringify(wrong), wrong.same && wrong.status === want);
  await tapLegal(page);
  check("234: a fitting hole pegs", await page.evaluate(() => AppStateSW.state.phase === "roll" && AppStateSW.state.open.length < 11));
  const h1 = await toPlug(1, false);
  check("234: level Easy marks the legal holes " + JSON.stringify(h1), h1.marked.length > 0 && JSON.stringify(h1.marked) === JSON.stringify(h1.legal));
  const h2 = await toPlug(3, true);
  check("234: suggestions mark the legal holes " + JSON.stringify(h2), h2.marked.length > 0 && JSON.stringify(h2.marked) === JSON.stringify(h2.legal));
  await page.evaluate(() => MoveHints.setEnabled(false));

  // An old save (before task 167) loads and plays on.
  await page.evaluate(() => {
    const s = SteckwuerfelnCore.newGame({ players: 2, computer: [false, true], mode: "score", sixes: "plug", rounds: 3 });
    localStorage.setItem("einkchess_save_steckwuerfeln", JSON.stringify({ state: s, undoStack: [] }));
  });
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(600);
  const old = await view(page);
  check("old save loads " + JSON.stringify(old), old.phase === "roll" && old.roll && old.status === "Du bist dran. Wirf die zwei Würfel.");
  check("page errors " + errors.join(" | "), errors.length === 0);
  await browser.close();
  console.log("=== STECKWUERFELN UI: last roll stays, computer turns on Weiter with their rolls, result on Ergebnis, save and load while waiting and at the end, shared board ring, no marked holes without suggestions (task 234), old save, " + fails.length + " failure(s) ===");
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
