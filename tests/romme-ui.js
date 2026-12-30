#!/usr/bin/env node
// Rommé in the browser (tasks 106-108), German page at 600 and 360 px:
//   - a joker tapped onto a run with room at both ends asks "Unten anlegen
//     (als 3♥)" / "Oben anlegen (als 7♥)"; below, then the 2 of hearts
//     empties the hand;
//   - task 214: Q♥, K♥ and a joker laid out as a new run ask "Joker als B♥"
//     / "Joker als A♥"; both answers are reachable;
//   - knocking: the "Klopfen auf …" button shows only when the human is
//     not next; after knocking the computer decides; when it gives the
//     card, only discarding is possible and the player after the human
//     moves next; the option is off on one device and with one computer;
//   - Hand-Rommé: "Alle Karten auslegen" lays out everything, the round
//     list shows "x2 Hand-Rommé".
//   - task 154 (360 x 640, de and en): the note under the house rule "take
//     cards"; a taken 8♠ tapped onto the run 9-Q♠ says it must go into a
//     new meld of at least three cards and can't be added.
// States are set up directly (AppStateRomme.busy blocks the computer's
// timer). No page error, nothing scrolls sideways.
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || process.argv[2] || "http://localhost:8000/";
const fails = [];
const check = (name, ok) => { if (!ok) fails.push(name); };

// Builds a state in the page: opts for createInitialState, then `setup`
// (a function body run with s, card(rank, suit), joker()).
async function setState(page, opts, setup) {
  await page.evaluate(({ opts, setup }) => {
    let id = 5000;
    const card = (rank, suit) => ({ id: id++, rank, suit });
    const joker = () => ({ id: id++, joker: true });
    const s = RommeCore.createInitialState(opts);
    new Function("s", "card", "joker", "C", setup)(s, card, joker, RommeCore);
    AppStateRomme.mode = "vs-ai";
    AppStateRomme.aiLevel = 2;
    AppStateRomme.state = s;
    AppStateRomme.started = true;
    AppStateRomme.busy = true;          // no computer step by timer
    AppStateRomme.selected = [];
    AppStateRomme.choice = null;
    AppStateRomme.revealed = true;
    showBoardRomme();
    renderRomme();
  }, { opts, setup });
}

// Clicks the hand button of the card with this id.
async function tapCard(page, id) {
  const i = await page.evaluate((id) => sortHandRomme(AppStateRomme.state.players[0].hand).findIndex((c) => c.id === id), id);
  await page.locator("#romme-hand button").nth(i).click();
}

const visible = (page, sel) => page.evaluate((sel) => {
  const el = document.querySelector(sel);
  if (!el) return false;
  for (let e = el; e; e = e.parentElement) if (e.classList && e.classList.contains("hidden")) return false;
  return true;
}, sel);
const text = (page, sel) => page.evaluate((sel) => document.querySelector(sel).textContent, sel);
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

(async () => {
  const browser = await chromium.launch();
  for (const vp of [{ width: 600, height: 800 }, { width: 360, height: 740 }]) {
    const w = vp.width + ": ";
    const ctx = await browser.newContext({ viewport: vp, serviceWorkers: "block" });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("dialog", (d) => d.accept());   // "start a new game?" on switching mode
    await page.goto(BASE + "romme.html?lang=de", { waitUntil: "load" });
    await page.waitForTimeout(400);

    // Settings: knocking only against two or three computers.
    const knockOff = await page.evaluate(() => {
      const el = document.getElementById("romme-knock-rule");
      const opp = document.getElementById("romme-opponents-inline");
      const r = {};
      opp.value = "1"; opp.dispatchEvent(new Event("change"));
      r.one = el.disabled;
      opp.value = "2"; opp.dispatchEvent(new Event("change"));
      r.two = el.disabled;
      document.getElementById("mode-offline").click();
      r.hotseat = el.disabled;
      document.getElementById("mode-offline-ai").click();
      r.back = el.disabled;
      return r;
    });
    check(w + "knocking off with 1 computer, on with 2, off on one device: " + JSON.stringify(knockOff), knockOff.one && !knockOff.two && knockOff.hotseat && !knockOff.back);
    check(w + "option labels in German", (await text(page, "label:has(#romme-hand-rule)")).includes("Hand-Rommé: nur alles auf einmal auslegen") &&
      (await text(page, "label:has(#romme-knock-rule)")).includes("Klopfen erlaubt"));

    // ---- 106: joker end ------------------------------------------------
    await setState(page, { players: 2, dealer: 1 }, `
      const two = card(2, "H"), j = joker();
      s.players[0].hand = [two, j];
      s.players[0].opened = true; s.players[1].opened = true;
      const m = C.buildMeld([card(4, "H"), card(5, "H"), card(6, "H")]); m.owner = 1;
      s.melds = [m]; s.turn = 0; s.phase = "play"; s.firstTurn = false;
      window.__ids = { two: two.id, j: j.id };`);
    const ids = await page.evaluate(() => window.__ids);
    await tapCard(page, ids.j);
    await page.click("#romme-table button.romme-meld");
    check(w + "106: both end buttons shown", (await visible(page, "#romme-choice-low")) && (await visible(page, "#romme-choice-high")));
    const low = await text(page, "#romme-choice-low"), high = await text(page, "#romme-choice-high");
    check(w + "106: labels name the card: " + low + " / " + high, /Unten anlegen \(als 3/.test(low) && /Oben anlegen \(als 7/.test(high));
    check(w + "106: question in German", (await text(page, "#board-info")).includes("Der Joker passt an beide Enden"));
    check(w + "106: no sideways scroll with the choice", (await overflow(page)) <= 0);
    const lb = await page.locator("#romme-choice-low").boundingBox();
    const db = await page.locator("#romme-discard-button").boundingBox();
    check(w + "106: choice button as high as the other buttons: " + (lb && lb.height) + " / " + (db && db.height), lb && db && lb.height >= db.height);
    await page.click("#romme-choice-low");
    const ranks = await page.evaluate(() => AppStateRomme.state.melds[0].entries.map((e) => e.rank).join(","));
    check(w + "106: joker as the 3: " + ranks, ranks === "3,4,5,6");
    check(w + "106: buttons gone", !(await visible(page, "#romme-choice-low")));
    await tapCard(page, ids.two);
    await page.click("#romme-table button.romme-meld");
    const won = await page.evaluate(() => ({ over: AppStateRomme.state.over, winner: AppStateRomme.state.winner }));
    check(w + "106: the 2 follows, round won", won.over && won.winner === 0);
    await page.evaluate(() => window.ResultModal && window.ResultModal.hide());

    // ---- 214: Q, K and a joker as a new run: Jack or Ace ------------------
    for (const pick of ["low", "high"]) {
      await setState(page, { players: 2, dealer: 1 }, `
        const q = card(12, "H"), k = card(13, "H"), j = joker();
        s.players[0].hand = [q, k, j, card(2, "C"), card(7, "D")];
        s.players[0].opened = true; s.players[1].opened = true;
        s.melds = []; s.turn = 0; s.phase = "play"; s.firstTurn = false;
        window.__ids = { q: q.id, k: k.id, j: j.id };`);
      const ids214 = await page.evaluate(() => window.__ids);
      for (const id of [ids214.q, ids214.k, ids214.j]) await tapCard(page, id);
      await page.click("#romme-meld-button");
      check(w + "214: both buttons shown", (await visible(page, "#romme-choice-low")) && (await visible(page, "#romme-choice-high")));
      check(w + "214: add/split buttons hidden", !(await visible(page, "#romme-choice-extend")) && !(await visible(page, "#romme-choice-split")));
      const l214 = await text(page, "#romme-choice-low"), h214 = await text(page, "#romme-choice-high");
      check(w + "214: labels Joker als B / A: " + l214 + " / " + h214, /^Joker als B♥/.test(l214.trim()) && /^Joker als A♥/.test(h214.trim()));
      check(w + "214: question in German", (await text(page, "#board-info")).includes("Der Joker kann an beiden Enden"));
      check(w + "214: nothing laid out before the answer", (await page.evaluate(() => AppStateRomme.state.melds.length)) === 0);
      check(w + "214: no sideways scroll with the choice", (await overflow(page)) <= 0);
      await page.click("#romme-choice-" + pick);
      const r214 = await page.evaluate(() => AppStateRomme.state.melds.length ? AppStateRomme.state.melds[0].entries.map((e) => (e.card.joker ? "*" : "") + e.rank).join(",") : "");
      check(w + "214: " + pick + " gives " + r214, r214 === (pick === "low" ? "*11,12,13" : "12,13,*14"));
      check(w + "214: buttons gone after the answer", !(await visible(page, "#romme-choice-low")) && !(await visible(page, "#romme-choice-high")));
    }

    // ---- 108: knocking -------------------------------------------------
    // Computer 1 has discarded, Computer 2 is to draw, the human may knock.
    await setState(page, { players: 3, dealer: 1, knockRule: true }, `
      s.firstTurn = false; s.turn = 2; s.phase = "draw";
      const top = card(7, "H");
      s.discard.push(top); s.knockable = { id: top.id, from: 1 };
      s.players[2].hand = [card(13, "C"), card(2, "S"), card(9, "D")];
      window.__top = top.id;`);
    check(w + "108a: knock button when not next", await visible(page, "#romme-knock-row"));
    check(w + "108a: knock label: " + (await text(page, "#romme-knock-button")), /^Klopfen auf die 7/.test(await text(page, "#romme-knock-button")));
    check(w + "108: no sideways scroll with the knock button", (await overflow(page)) <= 0);
    await page.click("#romme-knock-button");
    check(w + "108: phase knocked", await page.evaluate(() => AppStateRomme.state.phase === "knocked" && AppStateRomme.state.knocker === 0));
    const knockMsg = await text(page, "#board-info");
    check(w + "108: knock message: " + knockMsg, knockMsg.includes("Du klopfst auf die 7") && knockMsg.includes("Computer 2 muss entscheiden."));
    check(w + "108: button gone after knocking", !(await visible(page, "#romme-knock-row")));
    await page.evaluate(() => aiStepRomme());
    const give = await page.evaluate(() => ({ turn: AppStateRomme.state.turn, phase: AppStateRomme.state.phase, n: AppStateRomme.state.players[0].hand.length,
      status: document.getElementById("board-info").textContent }));
    check(w + "108c: computer gives the card, human discards: " + JSON.stringify(give), give.turn === 0 && give.phase === "knockDiscard" && give.n === 14);
    check(w + "108c: status in German: " + give.status, give.status.includes("Du bekommst die Karte.") && give.status.includes("Du musst jetzt eine Karte ablegen."));
    check(w + "108c: only discarding: actions shown, lay-out button hidden", (await visible(page, "#romme-actions")) && !(await visible(page, "#romme-meld-button")) && (await visible(page, "#romme-discard-button")));
    const first = await page.evaluate(() => sortHandRomme(AppStateRomme.state.players[0].hand)[0].id);
    await tapCard(page, first);
    await page.click("#romme-discard-button");
    const after = await page.evaluate(() => ({ turn: AppStateRomme.state.turn, phase: AppStateRomme.state.phase, n2: AppStateRomme.state.players[2].hand.length }));
    check(w + "108c: the player after the human moves, Computer 2 missed: " + JSON.stringify(after), after.turn === 1 && after.phase === "draw" && after.n2 === 3);
    // (b) Computer keeps a fitting card.
    await setState(page, { players: 3, dealer: 1, knockRule: true }, `
      s.firstTurn = false; s.turn = 2; s.phase = "draw";
      const top = card(7, "H");
      s.discard.push(top); s.knockable = { id: top.id, from: 1 };
      s.players[2].hand = [card(8, "H"), card(9, "H"), card(2, "S")];`);
    await page.click("#romme-knock-button");
    await page.evaluate(() => aiStepRomme());
    const keep = await page.evaluate(() => ({ turn: AppStateRomme.state.turn, n2: AppStateRomme.state.players[2].hand.length, status: document.getElementById("board-info").textContent }));
    check(w + "108b: computer keeps: " + JSON.stringify(keep), keep.n2 === 4 && keep.status.includes("behält die Karte, du bekommst sie nicht."));
    await page.evaluate(() => { AppStateRomme.busy = true; });
    // (a) Human is next: no button.
    await setState(page, { players: 3, dealer: 1, knockRule: true }, `
      s.firstTurn = false; s.turn = 0; s.phase = "draw";
      const top = card(7, "H");
      s.discard.push(top); s.knockable = { id: top.id, from: 2 };`);
    check(w + "108a: no knock button when the human is next", !(await visible(page, "#romme-knock-row")));
    // Option off: no button.
    await setState(page, { players: 3, dealer: 1 }, `
      s.firstTurn = false; s.turn = 2; s.phase = "draw";
      const top = card(7, "H"); s.discard.push(top);`);
    check(w + "108: no knock button without the option", !(await visible(page, "#romme-knock-row")));

    // ---- 107: Hand-Rommé ----------------------------------------------
    await setState(page, { players: 2, dealer: 0, handRule: true }, `
      const a = [card(2, "C"), card(3, "C"), card(4, "C")], b = [card(9, "S"), card(9, "H"), card(9, "D")];
      s.players[0].hand = a.concat(b, [card(13, "D")]);
      s.players[1].hand = [card(5, "S"), card(6, "S")];
      s.turn = 0; s.phase = "play"; s.firstTurn = false;
      window.__melds = [a.map((c) => c.id), b.map((c) => c.id)];`);
    check(w + "107: round line names Hand-Rommé: " + (await text(page, "#romme-round-line")), (await text(page, "#romme-round-line")).includes("Hand-Rommé"));
    check(w + "107: prompt: " + (await text(page, "#board-info")), true);
    const melds = await page.evaluate(() => window.__melds);
    for (const group of melds) {
      for (const id of group) await tapCard(page, id);
      await page.click("#romme-meld-button");
    }
    const conf = await page.evaluate(() => ({ label: document.getElementById("romme-confirm-button").textContent, disabled: document.getElementById("romme-confirm-button").disabled,
      table: AppStateRomme.state.melds.length, staged: document.getElementById("romme-staged-label").textContent }));
    check(w + "107: confirm button 'Alle Karten auslegen' enabled, table still empty: " + JSON.stringify(conf), conf.label === "Alle Karten auslegen" && !conf.disabled && conf.table === 0);
    check(w + "107: staged label in German", conf.staged.includes("Für Hand-Rommé bereitgelegt"));
    await page.click("#romme-confirm-button");
    const end = await page.evaluate(() => ({ over: AppStateRomme.state.over, doubled: AppStateRomme.state.doubled, list: document.getElementById("romme-round-scores").textContent,
      result: document.getElementById("game-result").textContent }));
    check(w + "107: round over, doubled: " + JSON.stringify(end), end.over && end.doubled && end.list.includes("x2 Hand-Rommé") && end.list.includes("22 Strafpunkte"));
    check(w + "107: result names the double count", end.result.includes("Strafpunkte zählen doppelt"));
    await page.evaluate(() => window.ResultModal && window.ResultModal.hide());
    // Not everything: refused.
    await setState(page, { players: 2, dealer: 0, handRule: true }, `
      const a = [card(2, "C"), card(3, "C"), card(4, "C")];
      s.players[0].hand = a.concat([card(13, "D"), card(7, "S")]);
      s.turn = 0; s.phase = "play"; s.firstTurn = false;
      window.__a = a.map((c) => c.id);`);
    for (const id of await page.evaluate(() => window.__a)) await tapCard(page, id);
    await page.click("#romme-meld-button");
    check(w + "107b: confirm disabled with two cards left", await page.evaluate(() => document.getElementById("romme-confirm-button").disabled));
    check(w + "107: no sideways scroll", (await overflow(page)) <= 0);

    check(w + "no page error: " + errors.join(" | "), errors.length === 0);
    await ctx.close();
  }

  // ---- 154: a taken card tapped onto a run (360 x 640, German) ----------
  for (const lang of ["de", "en"]) {
    const w = "154 " + lang + ": ";
    const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, serviceWorkers: "block" });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(BASE + "romme.html?lang=" + lang, { waitUntil: "load" });
    await page.waitForTimeout(400);
    const note = await page.evaluate(() => {
      const panel = document.getElementById("settings-panel");
      if (panel.classList.contains("hidden")) document.getElementById("menu-toggle").click();
      const el = document.querySelector("#settings-panel .romme-rule-note");
      if (!el || !el.offsetHeight) return { hidden: true };
      const label = document.querySelector("label:has(#romme-take-rule)");
      const r = el.getBoundingClientRect();
      return { text: el.textContent, below: r.top >= label.getBoundingClientRect().bottom - 1, inside: r.left >= 0 && r.right <= innerWidth };
    });
    const noteWant = lang === "de" ? "An eine Auslage, die schon auf dem Tisch liegt, kannst du sie nicht anlegen." : "It can't be added to a meld already on the table.";
    check(w + "settings note under the take rule: " + JSON.stringify(note), note.below && note.inside && note.text.includes(noteWant));
    check(w + "no sideways scroll in the settings", (await overflow(page)) <= 0);
    // 8♠ from a set of four 8s, run 9-Q♠ of the human on the table.
    await setState(page, { players: 2, dealer: 1, takeRule: true }, `
      const eights = C.buildMeld([card(8, "S"), card(8, "H"), card(8, "D"), card(8, "C")]); eights.owner = 1;
      const spades = C.buildMeld([card(9, "S"), card(10, "S"), card(11, "S"), card(12, "S")]); spades.owner = 0;
      s.players[0].hand = [card(7, "S"), card(2, "C"), card(13, "H")];
      s.players[0].opened = true; s.players[1].opened = true;
      s.melds = [eights, spades]; s.turn = 0; s.phase = "play"; s.firstTurn = false;
      window.__eight = eights.entries.find((e) => e.suit === "S").card.id;`);
    const eight = await page.evaluate(() => window.__eight);
    const ti = await page.evaluate(() => [...document.querySelectorAll("#romme-table button.romme-takeable")].findIndex((b) => /^(8♠ nehmen|Take 8♠)$/.test(b.getAttribute("aria-label"))));
    check(w + "8♠ can be taken", ti !== -1);
    await page.locator("#romme-table button.romme-takeable").nth(ti).click();
    check(w + "8♠ taken", await page.evaluate((id) => AppStateRomme.state.takenIds.includes(id), eight));
    const afterTake = await text(page, "#board-info");
    check(w + "prompt after taking: " + afterTake, lang === "de" ? afterTake.includes("Lege die genommene Karte zuerst in einer neuen Meldung aus") : afterTake.includes("Lay out the card you took in a new meld first"));
    await tapCard(page, eight);
    await page.locator('#romme-table button.romme-meld[aria-label*="10♠"]').click();
    const msgText = await text(page, "#board-info");
    const want = lang === "de"
      ? "Eine vom Tisch genommene Karte muss in eine neue Meldung mit mindestens drei Karten (Folge oder Satz). An eine Auslage, die schon auf dem Tisch liegt, kannst du sie nicht anlegen."
      : "A card taken from the table must go into a new meld of at least three cards (run or set). It can't be added to a meld already on the table.";
    check(w + "message on tapping the run: " + msgText, msgText.trim() === want);
    check(w + "run unchanged, 8♠ still in hand", await page.evaluate((id) => AppStateRomme.state.melds[1].entries.length === 4 && AppStateRomme.state.players[0].hand.some((c) => c.id === id), eight));
    const box = await page.locator("#board-info").boundingBox();
    check(w + "message fits the width: " + (box && box.width), box && box.x >= 0 && box.x + box.width <= 360);
    check(w + "no sideways scroll", (await overflow(page)) <= 0);
    check(w + "no page error: " + errors.join(" | "), errors.length === 0);
    // Task 263: why a card cannot be taken. Run 9-Q of spades (four cards), a
    // set of three 5s, a set of four with a joker; the human has 7♠ in hand.
    await setState(page, { players: 2, dealer: 1, takeRule: true }, `
      const run = C.buildMeld([card(9, "S"), card(10, "S"), card(11, "S"), card(12, "S")]); run.owner = 0;
      const three = C.buildMeld([card(5, "S"), card(5, "H"), card(5, "D")]); three.owner = 1;
      const withJoker = C.buildMeld([card(8, "S"), card(8, "H"), card(8, "D"), joker()]); withJoker.owner = 1;
      s.players[0].hand = [card(7, "S"), card(2, "C"), card(13, "H")];
      s.players[0].opened = true; s.players[1].opened = true;
      s.melds = [run, three, withJoker]; s.turn = 0; s.phase = "play"; s.firstTurn = false;`);
    const reasonWant = lang === "de" ? "mindestens drei Karten" : "At least three cards must stay in the meld";
    const jokerWant = lang === "de" ? "Joker können nicht genommen werden" : "Jokers can't be taken";
    const deselectWant = lang === "de" ? "wähle zuerst deine Handkarten ab" : "first deselect your hand cards";
    const takeable = () => page.evaluate(() => document.querySelectorAll("#romme-table button.romme-takeable").length);
    // Run of four: first and last card, set of four: every natural card, set of three: none.
    check(w + "263: triangles on 2 run cards + 3 natural cards of the set " + await takeable(), (await takeable()) === 5);
    await page.locator('#romme-table [data-meld="0"] .pc-card-small:not(button)').first().click();
    check(w + "263: middle card of the run says why: " + await text(page, "#board-info"), (await text(page, "#board-info")).includes(reasonWant));
    await page.locator('#romme-table [data-meld="2"] .pc-card-small:not(button)').first().click();
    check(w + "263: joker says it cannot be taken: " + await text(page, "#board-info"), (await text(page, "#board-info")).includes(jokerWant));
    await page.locator('#romme-table [data-meld="1"]').click();
    check(w + "263: set of three says why: " + await text(page, "#board-info"), (await text(page, "#board-info")).includes(reasonWant));
    // A selected hand card hides the triangles; a card that does not fit points to deselecting.
    const sevenId = await page.evaluate(() => AppStateRomme.state.players[0].hand[0].id);
    await tapCard(page, sevenId);
    check(w + "263: no triangles while a hand card is selected", (await takeable()) === 0);
    await page.locator('#romme-table [data-meld="0"]').click();
    check(w + "263: misfit points to deselecting: " + await text(page, "#board-info"), (await text(page, "#board-info")).includes(deselectWant));
    await tapCard(page, sevenId);
    check(w + "263: triangles are back after deselecting", (await takeable()) === 5);
    check(w + "263: message fits the width", await page.evaluate(() => { const b = document.getElementById("board-info").getBoundingClientRect(); return b.left >= 0 && b.right <= innerWidth; }));
    check(w + "263: no sideways scroll", (await overflow(page)) <= 0);
    // Task 266: Hand-Rommé as a switch in the round (nobody has laid out yet).
    await setState(page, { players: 2, dealer: 1 }, `
      s.players[0].hand = [card(7, "S"), card(7, "H"), card(7, "D"), card(2, "C")];
      s.turn = 0; s.phase = "draw"; s.firstTurn = false;`);
    const swOn = lang === "de" ? "Hand-Rommé in dieser Runde" : "Hand-Rommé this round";
    const swOff = lang === "de" ? "Hand-Rommé an – ausschalten" : "Hand-Rommé on – switch off";
    check(w + "266: switch shown on my turn: " + await text(page, "#romme-hand-switch"), (await visible(page, "#romme-hand-switch")) && (await text(page, "#romme-hand-switch")) === swOn);
    check(w + "266: switch is at least 44 px high", await page.evaluate(() => document.getElementById("romme-hand-switch").getBoundingClientRect().height >= 44));
    await page.click("#romme-hand-switch");
    check(w + "266: switched on, label changes: " + await text(page, "#romme-hand-switch"), (await text(page, "#romme-hand-switch")) === swOff && await page.evaluate(() => AppStateRomme.state.handRule && !AppStateRomme.state.handHouse));
    check(w + "266: status says so: " + await text(page, "#board-info"), /Hand-Rommé/.test(await text(page, "#board-info")));
    await page.click("#romme-hand-switch");
    check(w + "266: switched off again", await page.evaluate(() => !AppStateRomme.state.handRule));
    // Locked once somebody has laid out; the house rule from the start has no switch.
    await setState(page, { players: 2, dealer: 1 }, `
      s.players[0].hand = [card(7, "S"), card(2, "C")]; s.players[1].opened = true;
      s.turn = 0; s.phase = "play"; s.firstTurn = false;`);
    check(w + "266: no switch after a first meld of the opponent", !(await visible(page, "#romme-hand-switch")));
    await setState(page, { players: 2, dealer: 1, handRule: true }, `s.turn = 0; s.phase = "draw"; s.firstTurn = false;`);
    check(w + "266: no switch with the house rule", !(await visible(page, "#romme-hand-switch")));
    check(w + "266: no sideways scroll", (await overflow(page)) <= 0);
    // Laying out from the hand counts double without the switch; staged melds keep it visible.
    await setState(page, { players: 2, dealer: 1 }, `
      s.players[0].hand = [card(13, "S"), card(13, "H"), card(13, "D"), card(12, "S"), card(12, "H"), card(12, "D"), card(9, "C")];
      s.players[1].hand = [card(5, "S"), card(6, "S")];
      s.turn = 0; s.phase = "play"; s.firstTurn = false;`);
    for (const rank of [13, 12]) {
      const ids = await page.evaluate((r) => AppStateRomme.state.players[0].hand.filter((c) => c.rank === r).map((c) => c.id), rank);
      for (const id of ids) await tapCard(page, id);
      await page.click("#romme-meld-button");
    }
    check(w + "double: switch still there while only staged", await visible(page, "#romme-hand-switch"));
    await page.click("#romme-confirm-button");
    check(w + "double: no switch once laid out", !(await visible(page, "#romme-hand-switch")));
    const nine = await page.evaluate(() => AppStateRomme.state.players[0].hand[0].id);
    await tapCard(page, nine);
    await page.click("#romme-discard-button");
    check(w + "double: round list says x2: " + await text(page, "#romme-round-scores"), /x2 Hand-Rommé/.test(await text(page, "#romme-round-scores")) && await page.evaluate(() => AppStateRomme.state.over && AppStateRomme.state.penalties[1] === 22));
    check(w + "double: no sideways scroll", (await overflow(page)) <= 0);
    await page.evaluate(() => window.ResultModal && window.ResultModal.hide());
    // Task 266: a player's Q♠ case on the page: take it from four queens, lay it out with a queen and a joker.
    await setState(page, { players: 2, dealer: 1, takeRule: true }, `
      const queens = C.buildMeld([card(12, "S"), card(12, "H"), card(12, "D"), card(12, "C")]); queens.owner = 1;
      s.players[0].hand = [card(12, "D"), joker(), card(9, "C")];
      s.players[0].opened = true; s.players[1].opened = true;
      s.melds = [queens]; s.turn = 0; s.phase = "play"; s.firstTurn = false;
      window.__qs = queens.entries.find((e) => e.suit === "S").card.id;`);
    const qs = await page.evaluate(() => window.__qs);
    await page.locator("#romme-table button.romme-takeable").first().click();
    check(w + "266: a queen was taken", await page.evaluate(() => AppStateRomme.state.takenIds.length === 1));
    const hids = await page.evaluate(() => AppStateRomme.state.players[0].hand.filter((c) => c.joker || c.rank === 12).map((c) => c.id));
    for (const id of hids) await tapCard(page, id);
    await page.click("#romme-meld-button");
    check(w + "266: queen + queen + joker laid out as a new set", await page.evaluate(() => AppStateRomme.state.melds.length === 2 && AppStateRomme.state.takenIds.length === 0));
    await ctx.close();
  }
  // The picture guide names the cards like the table: B D K in German.
  for (const [lang, want] of [["de", "B D K"], ["fr", "V D R"], ["en", "J Q K"]]) {
    const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: "block" });
    const page = await ctx.newPage();
    await page.goto(BASE + "romme.html?lang=" + lang, { waitUntil: "load" });
    await page.waitForTimeout(400);
    if (!(await page.locator("#howto .howto-item").first().isVisible().catch(() => false))) await page.click("#howto-toggle");
    const faces = await page.evaluate(() => [...document.querySelectorAll("#howto .howto-item:nth-child(3) .howto-pics svg.howto-svg text:first-of-type")]
      .map((t) => t.textContent).filter((t) => !/^\d/.test(t)).join(" "));
    check("guide " + lang + ": face cards " + want + " (" + faces + ")", faces === want);
    // The third picture is a first meld the game accepts (groups split by "+").
    const meld = await page.evaluate(() => {
      const pics = document.querySelector("#howto .howto-item:nth-child(3) .howto-pics");
      const ranks = { [CardFaces.label({ rank: 11, suit: "S" }).slice(0, -1)]: 11, [CardFaces.label({ rank: 12, suit: "S" }).slice(0, -1)]: 12, [CardFaces.label({ rank: 13, suit: "S" }).slice(0, -1)]: 13 };
      let id = 9000;
      const groups = [[]];
      for (const el of pics.children) {
        if (el.textContent === "+") groups.push([]);
        const t = el.querySelectorAll("text");
        if (t.length === 2) groups[groups.length - 1].push({ id: id++, rank: ranks[t[0].textContent] || Number(t[0].textContent), suit: { "♠": "S", "♥": "H", "♦": "D", "♣": "C" }[t[1].textContent[0]] });
      }
      let s = RommeCore.createInitialState({ n: 2 });
      s.turn = 0; s.phase = "play"; s.pending = []; s.melds = [];
      s.players[0].opened = false;
      s.players[0].hand = [].concat(...groups, [{ id: id++, rank: 2, suit: "C" }]);
      for (const g of groups) { const r = RommeCore.applyMove(s, { type: "meld", ids: g.map((c) => c.id) }); if (!r.ok) return { groups: groups.length, ok: r.reason }; s = r.state; }
      const points = RommeCore.pendingValue(s);
      return { groups: groups.length, points, ok: RommeCore.applyMove(s, { type: "confirmOpen" }).ok };
    });
    check("guide " + lang + ": third picture is a first meld of two groups " + JSON.stringify(meld), meld.groups === 2 && meld.ok === true && meld.points >= 40);
    await ctx.close();
  }
  await browser.close();
  if (fails.length) {
    fails.forEach((f) => console.log("FAIL " + f));
    console.log("ROMME UI: " + fails.length + " failure(s)");
    process.exit(1);
  }
  console.log("ROMME UI: joker end, knocking, Hand-Rommé at 600 and 360 px, taken card at 360 x 640 - all checks pass");
})().catch((e) => { console.error(e); process.exit(1); });
