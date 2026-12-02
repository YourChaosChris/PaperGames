#!/usr/bin/env node
// Forest Village UI (rules 4): German page at 360 x 640. A turn is "move the
// squirrel 1-2 steps on the 3 x 3 map, then build or end the turn"; fields
// show what they give alone and shared; the computer moves; a whole game against the computer ends with
// a result; save and reload; an old save (rules 2) and the first save key are
// dropped without an error (rules 3 too); buttons at least 44 px; no horizontal scrolling
// on the game and the rules page; no console errors.
const { chromium } = require("playwright");
const argBase = process.argv.indexOf("--base");
const BASE = (argBase > 0 && process.argv[argBase + 1]) || process.env.BASE_URL || "http://localhost:8000/";
const fails = [];
const check = (name, ok) => { if (!ok) fails.push(name); };
const KEY = "einkchess_save_forestvillage_v2";
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, hasTouch: true, isMobile: true, serviceWorkers: "block" });
  const page = await ctx.newPage(), errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.addInitScript(() => { try { localStorage.setItem("papergames_ai_pacing", "fast"); } catch (e) {} });
  const load = () => page.goto(BASE + "forestvillage.html?lang=de", { waitUntil: "load" });
  const waitHuman = () => page.waitForFunction(() => AppStateFv.state && (AppStateFv.gameOver || (AppStateFv.state.current === 0 && !AppStateFv.busy)), null, { timeout: 30000 });

  await load(); await page.waitForTimeout(400);
  await page.evaluate((k) => localStorage.removeItem(k), KEY);
  if (!(await page.isVisible("#start-forestvillage-game"))) await page.tap("#menu-toggle");
  await page.selectOption("#fv-players", "2");
  await page.selectOption("#fv-level", "hard");
  await page.tap("#start-forestvillage-game");
  await waitHuman();
  const st = await page.evaluate(() => ({ rules: AppStateFv.state.rules, turns: AppStateFv.state.players[0].turns, hand: AppStateFv.state.players[0].hand.length, pos: AppStateFv.state.players[0].pos, info: document.getElementById("board-info").textContent, me: document.getElementById("fv-me").textContent }));
  check("new game: rules 4, 3 cards (starting player of 2), squirrel on the Market " + JSON.stringify(st), st.rules === 4 && st.turns === 0 && st.hand === 3 && st.pos === 4);
  check("status asks to move the squirrel: " + st.info, /Eichhörnchen/.test(st.info));
  check("own line names the turn and the place: " + st.me, /Zug 1 von 16/.test(st.me) && /Markt/.test(st.me));
  const fieldInfo = await page.evaluate(() => Array.from(document.querySelectorAll(".fv-field")).map((b) => { const r = b.getBoundingClientRect(); return { h: r.height, w: r.width, t: b.textContent, on: !b.disabled }; }));
  check("9 fields, 8 in reach from the middle, at least 44 px", fieldInfo.length === 9 && fieldInfo.filter((f) => f.on).length === 8 && !fieldInfo[4].on && fieldInfo.every((f) => f.h >= 44 && f.w >= 44));
  check("fields show the shared amount", fieldInfo.every((f) => /geteilt:/.test(f.t)));
  check("the map is 3 x 3", await page.evaluate(() => { const b = Array.from(document.querySelectorAll(".fv-field")).map((x) => Math.round(x.getBoundingClientRect().top)); return b[0] === b[2] && b[3] === b[5] && b[6] === b[8] && b[0] < b[3] && b[3] < b[6]; }));
  check("End turn is disabled before the squirrel moves", await page.isDisabled("#fv-end"));
  const sizes = await page.evaluate(() => Array.from(document.querySelectorAll(".fv-actions button")).map((b) => { const r = b.getBoundingClientRect(); return [r.width, r.height]; }));
  check("action buttons at least 44 px " + JSON.stringify(sizes), sizes.length === 2 && sizes.every(([w, h]) => w >= 44 && h >= 44));

  // A card selected before moving says: first the squirrel.
  await page.tap("#fv-hand .fv-card");
  check("before moving, Build is off and the hint says so", (await page.isDisabled("#fv-build")) && /zuerst dein Eichhörnchen/.test(await page.textContent("#fv-info")));

  // Deterministic turn: Clay Bank (2 clay alone), then build the Bakery.
  await page.evaluate(() => {
    const s = AppStateFv.state;
    s.players[0].res = { c: 2, s: 2, f: 2 };
    s.players[0].hand = ["bakery", "hedgehog", "bear", "stag"];
    AppStateFv.sel = null; renderFv();
  });
  await page.tap('.fv-field[data-field="0"]');
  const afterPlace = await page.evaluate(() => ({ phase: AppStateFv.state.phase, c: AppStateFv.state.players[0].res.c, pos: AppStateFv.state.players[0].pos, here: document.querySelector('.fv-field[data-field="0"]').textContent }));
  check("squirrel on the Clay Bank: 2 clay, build phase " + JSON.stringify(afterPlace), afterPlace.phase === "build" && afterPlace.c === 4 && afterPlace.pos === 0);
  check("the field names who stands there", /Hier: Du/.test(afterPlace.here));
  check("End turn is enabled in the build phase", !(await page.isDisabled("#fv-end")));
  // Open cards name their field; one on another field cannot be built (task 246).
  check("open cards name their field", await page.evaluate(() => /Feld: Farnpfad/.test(document.querySelector('#fv-clearing .fv-card[data-index="8"]').textContent)));
  await page.evaluate(() => { AppStateFv.state.players[0].res = { c: 9, s: 9, f: 9 }; renderFv(); });
  await page.tap('#fv-clearing .fv-card[data-index="8"]');
  check("a card on another field: Build off, hint names the field", (await page.isDisabled("#fv-build")) && /liegt auf Farnpfad/.test(await page.textContent("#fv-info")));
  await page.tap('#fv-clearing .fv-card[data-index="8"]');
  await page.evaluate(() => { AppStateFv.state.players[0].res = { c: 4, s: 2, f: 2 }; renderFv(); });
  await page.tap('#fv-hand .fv-card[data-index="0"]');
  await page.tap("#fv-build");
  const built = await page.evaluate(() => ({ v: AppStateFv.state.players[0].village.map((x) => x.id), log: document.getElementById("fv-log").textContent, card: document.querySelector("#fv-hand .fv-card") ? document.querySelector("#fv-hand .fv-card").textContent : "" }));
  check("the Bakery is built " + JSON.stringify(built.v), built.v.length === 1 && built.v[0] === "bakery");
  check("hand cards name their habitat: " + built.card, /Lebensraum:/.test(built.card));
  await waitHuman();
  check("the computer has moved", await page.evaluate(() => AppStateFv.state.log.some((e) => e.p === 1 && e.k === "move")));
  check("from the corner only fields in reach are usable", await page.evaluate(() => { const on = Array.from(document.querySelectorAll(".fv-field")).map((b, i) => (b.disabled ? -1 : i)).filter((i) => i >= 0); return JSON.stringify(on) === JSON.stringify(ForestVillageCore.reachable(AppStateFv.state, 0)); }));

  // Task 235: cards drawn from a field are marked and named; the next own
  // action takes the marks away.
  const drawFv = await page.evaluate(() => {
    const s = AppStateFv.state, p = s.players[0];
    const before = p.hand.length, drawn = p.drawn || 0;
    const field = [4, 3, 5].find((f) => FC().isLegal(s, { type: "move", field: f }));
    if (field === undefined) return { skip: true };
    // Enough to build afterwards, so the turn stays with the player.
    p.res = { c: 9, s: 9, f: 9 };
    doFv({ type: "move", field });
    const marks = Array.from(document.querySelectorAll("#fv-hand .fv-card")).map((b, i) => (b.classList.contains("card-new") ? i : -1)).filter((i) => i >= 0);
    const d = (p.drawn || 0) - drawn;
    const want = []; for (let k = d; k >= 1; k--) want.push(p.hand.length - k);
    return { d, marks, want, status: document.getElementById("board-info").textContent, names: want.map((i) => cardNameFv(p.hand[i])).join(", "), before, field };
  });
  check("235: drawn cards marked and named " + JSON.stringify(drawFv), drawFv.skip || (drawFv.d > 0 && JSON.stringify(drawFv.marks) === JSON.stringify(drawFv.want) && drawFv.status.indexOf("Du hast gezogen: " + drawFv.names + ".") >= 0));
  if (!drawFv.skip) {
    const gone = await page.evaluate(() => {
      if (!(AppStateFv.state.current === 0 && AppStateFv.state.phase === "build")) return { fresh: 0, marks: 0, noBuild: true };
      doFv({ type: "end" });
      return { fresh: (AppStateFv.fresh[0] || []).length, marks: document.querySelectorAll("#fv-hand .card-new").length };
    });
    check("235: marks gone after the next own action " + JSON.stringify(gone), gone.fresh === 0 && gone.marks === 0);
    await waitHuman();
  }

  // Save and reload in the middle of the game.
  await page.reload({ waitUntil: "load" }); await page.waitForTimeout(500);
  check("save resumes on reload", await page.evaluate(() => !!AppStateFv.state && AppStateFv.state.rules === 4 && AppStateFv.state.players[0].village.length === 1));
  await waitHuman();

  // Play the game to its end (the human side plays like the computer).
  for (let i = 0; i < 120; i++) {
    const over = await page.evaluate(() => {
      if (AppStateFv.gameOver) return true;
      if (AppStateFv.state.current === 0 && !AppStateFv.busy) doFv(ForestVillageCore.chooseAction(AppStateFv.state, "medium"));
      return AppStateFv.gameOver;
    });
    if (over) break;
    await waitHuman();
  }
  const end = await page.evaluate((k) => ({ over: AppStateFv.gameOver, turns: AppStateFv.state.players.map((p) => p.turns), res: document.getElementById("game-result").textContent, saved: localStorage.getItem(k) }), KEY);
  check("the game ends after 16 turns each with a result " + JSON.stringify(end), end.over && end.turns.every((t) => t === 16) && /Punkte/.test(end.res));
  check("the save is cleared after the end", !end.saved);
  const overflowGame = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check("no horizontal scrolling at 360 px (game)", overflowGame <= 0);

  // Old saves: rules 2 under the current key, rules 1 under the first key.
  await page.goto(BASE + "about.html", { waitUntil: "load" });
  await page.evaluate((k) => {
    const old = { deck: [], discard: [], meadow: ["bakery"], fields: [[], [], [], [], [], [], [], []], task: "pairs", current: 0, turn: 3, over: false, log: [],
      players: [{ res: { c: 1, s: 0, f: 0 }, hand: ["owl"], village: [], workers: 2, placed: 1, placementsSinceProduction: 1, season: 0, passed: false, turns: 1 },
        { res: { c: 0, s: 0, f: 0 }, hand: [], village: [], workers: 2, placed: 0, season: 0, passed: false, turns: 1 }] };
    localStorage.setItem(k, JSON.stringify({ mode: "vs-ai", level: "medium", state: old }));
    localStorage.setItem("einkchess_save_forestvillage", JSON.stringify({ state: { players: [] } }));
  }, KEY);
  await load(); await page.waitForTimeout(500);
  const legacy = await page.evaluate((k) => {
    const raw = JSON.parse(localStorage.getItem(k) || "null");
    const s = AppStateFv.state;
    return { stateOk: !s || s.rules === 4, savedOk: !raw || (raw.state && raw.state.rules === 4), first: localStorage.getItem("einkchess_save_forestvillage"), info: document.getElementById("board-info").textContent };
  }, KEY);
  check("old saves are dropped silently " + JSON.stringify(legacy), legacy.stateOk && legacy.savedOk && legacy.first === null);

  // A save of rules 3 from before the own names (key `meadow`, v273) is dropped too.
  await page.evaluate((k) => {
    const s = ForestVillageCore.createGame(2);
    s.meadow = s.clearing; delete s.clearing; s.turn = 7;
    localStorage.setItem(k, JSON.stringify({ mode: "vs-ai", level: "medium", state: s }));
  }, KEY);
  await load(); await page.waitForTimeout(500);
  // The page may start a fresh game on its own; the old one must be gone.
  const v273 = await page.evaluate((k) => {
    const s = AppStateFv.state, raw = JSON.parse(localStorage.getItem(k) || "null");
    const fresh = (x) => !x || (Array.isArray(x.clearing) && !("meadow" in x) && x.turn !== 7);
    return { state: fresh(s), saved: !raw || fresh(raw.state), title: document.querySelector('[data-i18n="fv_clearing_title"]').textContent };
  }, KEY);
  check("a v273 save with meadow is dropped silently " + JSON.stringify(v273), v273.state && v273.saved && /Senke/.test(v273.title));

  // Rules page in German.
  await page.goto(BASE + "forestvillage-rules.html?lang=de", { waitUntil: "load" }); await page.waitForTimeout(500);
  const rules = await page.evaluate(() => ({ text: document.body.textContent, over: document.documentElement.scrollWidth - innerWidth }));
  check("rules page names home ranges, habitats and 16 turns, no seasons", /Revier/.test(rules.text) && /Lebensr/.test(rules.text) && /16 Züge/.test(rules.text) && !/Winter|Jahreszeit|Frühling/.test(rules.text));
  check("no horizontal scrolling at 360 px (rules)", rules.over <= 0);
  check("no console or page errors: " + errors.join(" | "), errors.length === 0);
  await browser.close();
  fails.forEach((x) => console.log("FAIL " + x));
  console.log("=== FOREST VILLAGE UI: 360 px, turn flow, build, computer, full game, save/load, old saves, rules page, " + fails.length + " failure(s) ===");
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
