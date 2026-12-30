#!/usr/bin/env node
// Store version of the pages (task 248), German pages.
// Store build (PAPERGAMES_STORE = 1): no online chess (no Lichess button,
// no Lichess text), no request to any other server than the local one,
// the games of PGStore.HIDDEN_GAMES are neither listed nor reachable (home
// page, game menu, timeline, direct call), the privacy page shows the app
// section instead of hosting and Lichess, the calm page the tip line
// instead of the donation line. Website (no PAPERGAMES_STORE): everything
// as before. No horizontal scrolling at 360 px.
const { chromium } = require("playwright");
const argBase = process.argv.indexOf("--base");
const BASE = (argBase > 0 && process.argv[argBase + 1]) || process.env.BASE_URL || "http://localhost:8000/";
const fails = [];
let checks = 0;
const check = (name, ok) => { checks++; if (!ok) fails.push(name); };
const HIDDEN = [];

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  const foreign = [];
  const local = new URL(BASE).host;
  async function context(store) {
    const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: "block" });
    if (store) await ctx.addInitScript(() => { window.PAPERGAMES_STORE = 1; window.PAPERGAMES_STORE_SIMULATE = 1; });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    if (store) page.on("request", (r) => { const u = new URL(r.url()); if (!/^(data|blob|about):/.test(r.url()) && u.host !== local) foreign.push(r.url()); });
    return { ctx, page };
  }
  const go = async (page, file) => { await page.goto(BASE + file + "?lang=de", { waitUntil: "load" }); await page.waitForTimeout(500); };
  const visible = (page, sel) => page.evaluate((s) => { const e = document.querySelector(s); return !!e && e.offsetParent !== null && getComputedStyle(e).display !== "none"; }, sel);
  const text = (page) => page.evaluate(() => document.body.innerText);
  const links = (page) => page.evaluate(() => Array.from(document.querySelectorAll("a[href]")).filter((a) => a.offsetParent !== null).map((a) => a.getAttribute("href")));
  const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const hiddenLink = (hrefs) => hrefs.filter((h) => HIDDEN.some((g) => new RegExp("^" + g + "(-rules|-history)?\\.html").test(h)));

  // ---- Store apps ----
  {
    const { ctx, page } = await context(true);
    await go(page, "games.html");
    check("PGStore.HIDDEN_GAMES is the one list " + JSON.stringify(await page.evaluate(() => PGStore.HIDDEN_GAMES)), JSON.stringify(await page.evaluate(() => PGStore.HIDDEN_GAMES)) === JSON.stringify(HIDDEN));
    const home = await links(page);
    check("game list: no link to a hidden game " + hiddenLink(home).join(","), hiddenLink(home).length === 0);
    const cat = await page.evaluate(() => GAMES_CATALOG.map((g) => g.slug));
    check("catalog: hidden games gone, Forest Village there", HIDDEN.every((g) => cat.indexOf(g) === -1) && cat.indexOf("forestvillage") !== -1);
    check("game list: the chess text has no Lichess", !/Lichess/i.test(await text(page)));
    await go(page, "war.html");
    const menu = await page.evaluate(() => Array.from(document.querySelectorAll("select option, a[href]")).map((o) => o.value || o.getAttribute("href") || ""));
    check("game menu: no hidden game", !menu.some((v) => HIDDEN.some((g) => v === g || v.indexOf(g + ".html") === 0)));
    // Task 247: teufelsieben is in the apps under its own name (Zahlenwagnis).
    for (const f of ["teufelsieben.html", "teufelsieben-rules.html", "teufelsieben-history.html"]) {
      await go(page, f);
      const b = await text(page);
      check(f + " (app): stays, says Zahlenwagnis, not Teuflische Sieben", /teufelsieben/.test(page.url()) && /Zahlenwagnis/.test(b + (await page.title())) && !/Teuflische Sieben/.test(b + (await page.title())));
    }
    // cardduel is in the apps since 05.12.2026 (decision Christopher).
    check("catalog: cardduel there", cat.indexOf("cardduel") !== -1);
    for (const f of ["cardduel.html", "cardduel-rules.html"]) {
      await go(page, f);
      check(f + " (app): stays (" + page.url() + ")", /cardduel/.test(page.url()));
    }
    await go(page, "history.html");
    check("timeline: no visible link to a hidden game", hiddenLink(await links(page)).length === 0);
    await go(page, "chess.html");
    check("chess: no online button", !(await visible(page, "#mode-online")));
    check("chess: no Lichess text on the page", !/Lichess/i.test(await text(page)));
    await page.evaluate(() => { const b = document.getElementById("login-button"); if (b) b.click(); });
    await page.waitForTimeout(300);
    check("chess: the connect button does nothing", /chess\.html/.test(page.url()));
    check("chess: no Lichess request possible", await page.evaluate(async () => { try { await LichessApi.getAccount(); return false; } catch (e) { return true; } }));
    await go(page, "chess-rules.html");
    check("chess rules: no Lichess text", !/Lichess/i.test(await text(page)));
    await go(page, "datenschutz.html");
    const priv = await text(page);
    check("privacy: website offline paragraph hidden", !(await visible(page, '[data-i18n="privacy_offline_body"]')));
    check("privacy: no section numbers", await page.evaluate(() => ![...document.querySelectorAll(".content-page h2")].some((h) => /^\s*\d/.test(h.textContent))));
    check("privacy: app section shown", await visible(page, '[data-i18n="privacy_app_heading"]'));
    check("privacy: hosting and Lichess hidden", !(await visible(page, '[data-i18n="privacy_hosting_heading"]')) && !(await visible(page, '[data-i18n="privacy_lichess_heading"]')));
    check("privacy: no PayPal, GitHub or Lichess", !/PayPal|GitHub|Lichess/.test(priv));
    check("privacy: purchases only through Apple, no Android edition", /App Store/.test(priv) && !/Google(?!mail)|Android|anonym/i.test(priv));
    check("privacy page: no horizontal scrolling", (await overflow(page)) <= 0);
    // Task 250: the app is CalmGames, calm.html is not in the app.
    await page.goto(BASE + "calm.html?lang=de", { waitUntil: "load" }).catch(() => {});
    await page.waitForTimeout(600);
    check("calm.html leads back to the home page (" + page.url() + ")", /index\.html/.test(page.url()));
    for (const f of ["about.html", "impressum.html", "guide.html", "index.html", "support.html"]) {
      await go(page, f);
      const body = await text(page);
      check(f + ": no Lichess text", !/Lichess/i.test(body));
      check(f + ": no PaperGames name (apps say CalmGames)", f === "about.html" ? /CalmGames/.test(body) : !/PaperGames/.test(body.replace(/CalmGames ist die App-Version von PaperGames\./, "")));
      check(f + ": no Calm.com, no meditation words", !/Calm\.com|meditation|achtsamkeit|mindfulness/i.test(body));
      check(f + ": the name Calm only inside CalmGames", !/\bCalm\b(?!Games)/.test(body));
    }
    await go(page, "about.html");
    check("about: note on the app version", /CalmGames ist die App-Version von PaperGames\./.test(await text(page)));
    check("title says CalmGames", /CalmGames/.test(await page.title()) && !/PaperGames/.test(await page.title()));
    check("store: no request to other servers: " + foreign.slice(0, 5).join(" "), foreign.length === 0);
    await ctx.close();
  }

  // ---- Website: unchanged ----
  {
    const { ctx, page } = await context(false);
    await go(page, "games.html");
    const all = await page.evaluate(() => GAMES_CATALOG.map((g) => g.slug));
    check("website: hidden games still in the catalog", HIDDEN.every((g) => all.indexOf(g) !== -1));
    await go(page, "cake.html");
    check("website: cake.html opens", /cake\.html/.test(page.url()));
    await go(page, "chess.html");
    check("website: online button there", await page.evaluate(() => getComputedStyle(document.getElementById("mode-online")).display !== "none"));
    await go(page, "datenschutz.html");
    check("website: hosting and Lichess shown, app section hidden", (await visible(page, '[data-i18n="privacy_hosting_heading"]')) && (await visible(page, '[data-i18n="privacy_lichess_heading"]')) && !(await visible(page, '[data-i18n="privacy_app_heading"]')));
    // Store listings link to #apps (the privacy address for Apple).
    await page.goto(BASE + "datenschutz.html?lang=de#apps", { waitUntil: "load" });
    check("website #apps: app section shown", (await visible(page, '[data-i18n="privacy_app_heading"]')) && (await visible(page, '[data-i18n="privacy_app_icloud"]')));
    await go(page, "calm.html");
    check("website: donation line shown, tip line hidden", (await visible(page, '[data-i18n="calm_point_8"]')) && !(await visible(page, '[data-i18n="calm_store_tip"]')));
    check("website: calm text still names Lichess", /Lichess/.test(await text(page)));
    await go(page, "about.html");
    check("website: PaperGames everywhere, no CalmGames", /PaperGames/.test(await text(page)) && !/CalmGames/.test(await text(page)) && !/CalmGames/.test(await page.title()));
    await ctx.close();
  }

  check("no console errors: " + errors.slice(0, 5).join(" | "), errors.length === 0);
  await browser.close();
  if (fails.length) {
    fails.forEach((f) => console.log("FAIL: " + f));
    console.log("=== STORE APP: " + fails.length + " of " + checks + " checks failed ===");
    process.exit(1);
  }
  console.log("=== STORE APP: " + checks + " checks, 0 failure(s) ===");
})().catch((e) => { console.error(e); process.exit(1); });
