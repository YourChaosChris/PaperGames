#!/usr/bin/env node
// Tips and supporter pack (task 241), German pages.
// Website (no window.PAPERGAMES_STORE): no purchase button, no hint, no
// support link from the footer, the support page only says it is in the apps.
// Store build (PAPERGAMES_STORE = 1, purchases simulated): footer and
// settings link to support.html; the about page hides the outside donation
// link; the hint shows on the home page after 20 finished games exactly
// once, never on a game page, can be closed and comes back only 30 days and
// 20 games later; tips only thank, the supporter pack unlocks the extras
// (card backs, letters motif in Pairs, badge on the stats page), restore
// brings them back; a non-supporter has none of them and every game,
// level and hint button stays. No horizontal scrolling at 360 and 600 px.
const { chromium } = require("playwright");
const argBase = process.argv.indexOf("--base");
const BASE = (argBase > 0 && process.argv[argBase + 1]) || process.env.BASE_URL || "http://localhost:8000/";
const SHOTS = process.env.STORE_SHOTS || "";
const fails = [];
let checks = 0;
const check = (name, ok) => { checks++; if (!ok) fails.push(name); };

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  async function context(store, width) {
    const ctx = await browser.newContext({ viewport: { width: width || 360, height: 740 }, serviceWorkers: "block" });
    if (store) await ctx.addInitScript(() => { window.PAPERGAMES_STORE = 1; window.PAPERGAMES_STORE_SIMULATE = 1; });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    page.on("dialog", (d) => d.accept());
    return { ctx, page };
  }
  const go = async (page, file) => { await page.goto(BASE + file + (file.indexOf("?") === -1 ? "?lang=de" : "&lang=de"), { waitUntil: "load" }); await page.waitForTimeout(400); };
  const count = (page, sel) => page.evaluate((s) => document.querySelectorAll(s).length, sel);
  const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const record = (page, n) => page.evaluate((k) => { for (let i = 0; i < k; i++) GameStats.record("tictactoe", "draw"); }, n);

  // ---- Website ----
  {
    const { ctx, page } = await context(false);
    for (const file of ["index.html", "war.html", "stats.html", "about.html", "support.html"]) {
      await go(page, file);
      const web = await page.evaluate(() => ({
        store: typeof window.PGStore, scripts: Array.from(document.scripts).filter((s) => /store/.test(s.src)).length,
        buy: document.querySelectorAll(".store-buy, .store-restore, #store-hint, #store-badge").length,
        link: document.querySelectorAll('a[href="support.html"]').length
      }));
      check("web " + file + ": no store code, button, hint or support link " + JSON.stringify(web), web.store === "undefined" && web.scripts === 0 && web.buy === 0 && web.link === 0);
    }
    await go(page, "tictactoe.html");
    await record(page, 25);
    await go(page, "index.html");
    check("web: no hint after 25 games", (await count(page, "#store-hint")) === 0);
    await go(page, "support.html");
    const note = await page.evaluate(() => { const n = document.getElementById("support-web-note"); return n && !n.classList.contains("hidden") ? n.textContent : ""; });
    check("web support page: only the note " + note, /nur in den Apps/.test(note) && (await count(page, "#support-store button")) === 0);
    await go(page, "about.html");
    check("web about page keeps its donation link", (await count(page, ".about-donate:not(.hidden) .btn-donate")) === 1);
    await ctx.close();
  }

  // ---- Store build, not a supporter ----
  const { ctx, page } = await context(true);
  await go(page, "war.html");
  const game = await page.evaluate(() => ({ store: !!window.PGStore, supporter: PGStore.isSupporter(), back: document.documentElement.getAttribute("data-pg-back"), footer: document.querySelectorAll('.site-footer a[href="support.html"]').length }));
  check("store game page: store code, footer link, standard back " + JSON.stringify(game), game.store && !game.supporter && game.back === null && game.footer === 1);
  await page.evaluate(() => SettingsMenu.show());
  await page.waitForTimeout(200);
  check("settings link to the support page", (await count(page, '#settings-modal-overlay a#store-settings-link[href="support.html"]')) === 1);
  await go(page, "about.html");
  const about = await page.evaluate(() => ({ donate: getComputedStyle(document.querySelector(".about-donate")).display, link: !!document.getElementById("store-about-link") }));
  check("store about page: no outside donation link " + JSON.stringify(about), about.donate === "none" && about.link);
  await go(page, "datenschutz.html");
  check("store build hides website-only parts (PayPal note)", await page.evaluate(() => Array.from(document.querySelectorAll(".web-only")).every((e) => getComputedStyle(e).display === "none")));

  // Not a supporter: games, levels and hints untouched, extras locked.
  await go(page, "pairs.html");
  const pairs = await page.evaluate(() => Array.from(document.querySelectorAll("#pairs-motif option")).map((o) => o.value));
  check("pairs without the pack: no letters motif " + pairs, pairs.indexOf("letters") === -1 && pairs.length === 4);
  for (const file of ["sudoku.html", "chess.html", "minesweeper.html"]) {
    await go(page, file);
    const st = await page.evaluate(() => ({
      disabled: Array.from(document.querySelectorAll("#settings-panel select option, #settings-panel button")).filter((e) => e.disabled).length,
      locked: document.querySelectorAll("[data-store-locked], .store-locked").length
    }));
    check("store " + file + ": nothing locked " + JSON.stringify(st), st.disabled === 0 && st.locked === 0);
  }
  await go(page, "stats.html");
  check("no badge without the pack", (await count(page, "#store-badge")) === 0);

  // Hint: 19 games -> nothing; 20 -> once on the home page, never on a game page.
  await go(page, "tictactoe.html");
  await record(page, 19);
  await go(page, "index.html");
  check("no hint after 19 games", (await count(page, "#store-hint")) === 0);
  await go(page, "tictactoe.html");
  await record(page, 1);
  await page.waitForTimeout(200);
  check("no hint on a game page", (await count(page, "#store-hint")) === 0);
  await go(page, "index.html");
  const hint = await page.evaluate(() => { const h = document.getElementById("store-hint"); return h ? { text: h.textContent, close: !!h.querySelector(".store-hint-close"), h: h.querySelector(".store-hint-close").getBoundingClientRect().height } : null; });
  check("hint after 20 games " + JSON.stringify(hint), hint && /Trinkgeld/.test(hint.text) && hint.close && hint.h >= 44);
  if (SHOTS) await page.screenshot({ path: SHOTS + "/hint-360.png" });
  await page.click(".store-hint-close");
  check("hint closes", (await count(page, "#store-hint")) === 0);
  await go(page, "index.html");
  check("hint shown exactly once", (await count(page, "#store-hint")) === 0);
  await go(page, "tictactoe.html");
  await record(page, 25);
  await go(page, "index.html");
  check("no new hint within 30 days", (await count(page, "#store-hint")) === 0);
  await page.evaluate(() => localStorage.setItem("papergames_store_hint_at", String(Date.now() - 31 * 864e5)));
  await go(page, "index.html");
  check("hint again after 30 days and 20 more games", (await count(page, "#store-hint")) === 1);

  // Support page: three tips, the pack with its extras, restore.
  for (const w of [360, 600]) {
    await page.setViewportSize({ width: w, height: 900 });
    await go(page, "support.html");
    const sp = await page.evaluate(() => ({
      tips: document.querySelectorAll('.store-buy[data-product^="tip_"]').length,
      pack: document.querySelectorAll('.store-buy[data-product="supporter"]').length,
      restore: document.querySelectorAll(".store-restore").length,
      extras: document.querySelectorAll(".store-extras li").length,
      small: Array.from(document.querySelectorAll(".store-buy, .store-restore")).filter((b) => b.getBoundingClientRect().height < 44).length,
      web: !document.getElementById("support-web-note") || document.getElementById("support-web-note").classList.contains("hidden"),
      text: document.getElementById("support-store").textContent
    }));
    check("support page " + w + " px " + JSON.stringify(Object.assign({}, sp, { text: undefined })), sp.tips === 3 && sp.pack === 1 && sp.restore === 1 && sp.extras === 3 && sp.small === 0 && sp.web);
    check("support page in German with prices", /Kleines Trinkgeld/.test(sp.text) && /1,99/.test(sp.text) && /Unterstützer-Paket kaufen/.test(sp.text) && !/Quillwild/.test(sp.text));
    check("support page no horizontal scrolling at " + w, (await overflow(page)) <= 0);
    if (SHOTS) await page.screenshot({ path: SHOTS + "/support-" + w + ".png", fullPage: true });
  }
  await page.setViewportSize({ width: 360, height: 740 });
  await page.click('.store-buy[data-product="tip_small"]');
  await page.waitForTimeout(200);
  const afterTip = await page.evaluate(() => ({ status: document.getElementById("support-status").textContent, supporter: PGStore.isSupporter() }));
  check("tip: Danke, still no pack " + JSON.stringify(afterTip), afterTip.status === "Danke!" && !afterTip.supporter);
  await page.click('.store-buy[data-product="supporter"]');
  await page.waitForTimeout(300);
  const afterPack = await page.evaluate(() => ({ supporter: PGStore.isSupporter(), owned: !!document.getElementById("support-owned"), select: !!document.getElementById("store-card-back"), packBtn: document.querySelectorAll('.store-buy[data-product="supporter"]').length }));
  check("pack bought: extras section " + JSON.stringify(afterPack), afterPack.supporter && afterPack.owned && afterPack.select && afterPack.packBtn === 0);
  await page.selectOption("#store-card-back", "dots");
  if (SHOTS) await page.screenshot({ path: SHOTS + "/support-owned-360.png", fullPage: true });

  // The extras in the games.
  await go(page, "war.html");
  await page.waitForTimeout(300);
  const back = await page.evaluate(() => {
    const el = document.querySelector(".pc-card-back");
    return { attr: document.documentElement.getAttribute("data-pg-back"), bg: el ? getComputedStyle(el).backgroundImage : "none" };
  });
  check("card back dots in War " + JSON.stringify(back), back.attr === "dots" && /radial-gradient/.test(back.bg));
  if (SHOTS) await page.screenshot({ path: SHOTS + "/war-dots-360.png" });
  await page.setViewportSize({ width: 600, height: 900 });
  await go(page, "pairs.html");
  const motifs = await page.evaluate(() => Array.from(document.querySelectorAll("#pairs-motif option")).map((o) => o.value + ":" + o.textContent));
  check("pairs with the pack: letters motif " + motifs, motifs.some((m) => m === "letters:Buchstaben"));
  await page.evaluate(() => { const p = document.getElementById("settings-panel"); if (p) p.classList.remove("hidden"); });
  await page.selectOption("#pairs-motif", "letters");
  await page.click("#start-pairs-game");
  await page.waitForTimeout(300);
  await page.evaluate(() => { const c = document.querySelector("#board-container .pairs-card"); if (c) c.click(); });
  await page.waitForTimeout(300);
  const letter = await page.evaluate(() => ({ motif: AppStatePairs.motif, text: Array.from(document.querySelectorAll("#board-container .pairs-card svg.pairs-symbol text")).map((t) => t.textContent).join("") }));
  check("pairs shows letters " + JSON.stringify(letter), letter.motif === "letters" && /^[A-Z]+$/.test(letter.text));
  check("pairs no horizontal scrolling at 600", (await overflow(page)) <= 0);
  if (SHOTS) await page.screenshot({ path: SHOTS + "/pairs-letters-600.png" });
  await go(page, "pairs.html");
  check("letters motif survives a reload", await page.evaluate(() => AppStatePairs.motif === "letters"));
  await go(page, "stats.html");
  check("badge on the stats page", /Unterstützer/.test(await page.evaluate(() => (document.getElementById("store-badge") || {}).textContent || "")));
  await page.evaluate(() => localStorage.setItem("papergames_store_hint_at", "1"));
  await go(page, "tictactoe.html");
  await record(page, 30);
  await go(page, "index.html");
  check("supporters never see the hint", (await count(page, "#store-hint")) === 0);

  // Restore on a fresh device of the same store account (same tab storage).
  await page.evaluate(() => { localStorage.removeItem("papergames_store_supporter"); });
  await go(page, "support.html");
  check("pack gone before restore", !(await page.evaluate(() => PGStore.isSupporter())));
  await page.click(".store-restore");
  await page.waitForTimeout(300);
  const restored = await page.evaluate(() => ({ supporter: PGStore.isSupporter(), status: document.getElementById("support-status").textContent }));
  check("restore brings the pack back " + JSON.stringify(restored), restored.supporter && /wiederhergestellt/.test(restored.status));
  await ctx.close();

  check("no console errors: " + errors.join(" | "), errors.length === 0);
  await browser.close();
  if (fails.length) {
    fails.forEach((f) => console.log("FAIL: " + f));
    console.log("store-ui: " + fails.length + " of " + checks + " checks failed");
    process.exit(1);
  }
  console.log("store-ui: " + checks + " checks, all pass");
})().catch((e) => { console.error(e); process.exit(1); });
