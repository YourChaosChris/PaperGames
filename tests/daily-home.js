#!/usr/bin/env node
// Task 30: home links for every daily puzzle, 360 px layout, direct daily
// start when no save exists, preserve an unfinished save, and solitaire stats.
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || process.argv[2] || "http://localhost:8000/";
const fails = [];
const check = (name, ok) => { if (!ok) { fails.push(name); console.log("FAIL " + name); } };
const DAILY = ["sudoku", "kakuro", "slitherlink", "twenty48", "nonogram", "killersudoku", "calcudoku", "noneighbors", "hashi", "skyscrapers", "minesweeper", "lightswitch", "cratepusher", "bullsandcows", "futoshiki", "linienwaechter", "freecell", "klondike", "spidersolitaire", "pyramidsolitaire", "mahjong", "cake", "animalsudoku", "shapesort", "linkpairs", "tenpairs", "rechengitter", "pentomino", "glidelanes", "rings", "loosen", "slidepuzzle", "zahlenschritt"];

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: "block" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(BASE + "index.html?lang=en", { waitUntil: "load" });
  const home = await page.evaluate(() => ({
    links: Array.from(document.querySelectorAll("#daily-game-links a")).map((a) => ({ href: a.getAttribute("href"), text: a.textContent.trim(), height: a.getBoundingClientRect().height, shown: a.offsetParent !== null })),
    headings: ["#section-daily h2", "#section-favorites h2", "#section-categories h2"].map((s) => getComputedStyle(document.querySelector(s)).fontSize),
    title: document.querySelector("#section-daily h2").textContent.trim(),
    wide: document.documentElement.scrollWidth - innerWidth
  }));
  check("daily section title", home.title === "Puzzle of the day");
  check("catalog names and daily links for all games", home.links.length === DAILY.length && DAILY.every((slug) => home.links.some((a) => a.href === slug + ".html?daily=1" && a.text)));
  check("links have 44 px targets", home.links.filter((a) => a.shown).every((a) => a.height >= 44));
  check("only four puzzles at first", home.links.filter((a) => a.shown).length === 4);
  check("daily heading as large as the others " + home.headings.join(), new Set(home.headings).size === 1);
  const more = () => page.evaluate(() => { const b = document.getElementById("daily-more"); return b && {
    text: b.textContent.trim(), open: b.getAttribute("aria-expanded"), controls: b.getAttribute("aria-controls"), height: b.getBoundingClientRect().height,
    shown: [...document.querySelectorAll("#daily-game-links a")].filter((a) => a.offsetParent !== null).length }; });
  let m = await more();
  check("show all button " + JSON.stringify(m), m && m.text === "Show all" && m.open === "false" && m.controls === "daily-game-links" && m.height >= 44);
  if (m) {
    await page.focus("#daily-more"); await page.keyboard.press("Enter");
    m = await more();
    check("keyboard opens all " + JSON.stringify(m), m.shown === DAILY.length && m.open === "true" && m.text === "Show fewer");
    check("no sideways scroll with all shown", await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 0));
    await page.keyboard.press("Enter");
    m = await more();
    check("closes again", m.shown === 4 && m.open === "false" && m.text === "Show all");
  }
  check("no sideways scroll at 360", home.wide <= 0);
  await page.evaluate(() => localStorage.setItem("papergames_look", "color"));
  await page.reload({ waitUntil: "load" });
  check("color look has no sideways scroll", await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 0));

  await page.goto(BASE + "calcudoku.html?lang=en&daily=1", { waitUntil: "load" });
  await page.waitForSelector(".rp-cell", { timeout: 20000 });
  const dailyBoard = await page.evaluate(() => ({ shown: !document.getElementById("board-section").classList.contains("hidden"), info: document.getElementById("board-info").textContent }));
  check("daily query starts today's puzzle", dailyBoard.shown && /Daily Challenge/.test(dailyBoard.info));

  await page.goto(BASE + "calcudoku.html?lang=en", { waitUntil: "load" });
  if (!(await page.isVisible("#start-calcudoku-game"))) await page.click("#menu-toggle");
  await page.click("#start-calcudoku-game");
  await page.waitForSelector(".rp-cell", { timeout: 20000 });
  await page.locator(".rp-cell").first().click();
  await page.locator("#rp-numpad button").first().click();
  const before = await page.evaluate(() => JSON.stringify({ puzzle: RegionPuzzle.state.puzzle, grid: RegionPuzzle.state.grid }));
  await page.goto(BASE + "calcudoku.html?lang=en&daily=1", { waitUntil: "load" });
  await page.waitForSelector(".rp-cell");
  const after = await page.evaluate(() => JSON.stringify({ puzzle: RegionPuzzle.state.puzzle, grid: RegionPuzzle.state.grid }));
  check("daily link keeps unfinished saved game", before === after);
  check("existing daily button remains offered", (await page.locator("#daily-calcudoku-button").count()) === 1);

  for (const slug of ["yatzy", "klondike", "spidersolitaire"]) {
    await page.goto(BASE + slug + ".html?lang=en", { waitUntil: "load" });
    const result = await page.evaluate((game) => {
      const beforeWins = GameStats.getAll()[game].wins;
      if (game === "yatzy") {
        AppStateYatzy.state = YatzyCore.createInitialState();
        AppStateYatzy.state.round = YatzyCore.CATEGORIES.length;
        AppStateYatzy.state.rollsUsed = 1;
        AppStateYatzy.state.dice = [1, 2, 3, 4, 5];
        YatzyCore.CATEGORIES.forEach((c) => { AppStateYatzy.state.scores[c.id] = c.id === "yatzy" ? null : 0; });
        chooseYatzyCategory("yatzy");
        chooseYatzyCategory("yatzy");
      } else if (game === "klondike") {
        AppStateKlondike.state = KlondikeCore.createInitialState();
        KlondikeCore.isWon = () => true;
        finishKlondikeAction(); finishKlondikeAction();
      } else {
        AppStateSpider.state = SpiderSolitaireCore.createInitialState(1);
        SpiderSolitaireCore.isWon = () => true;
        finishSpiderAction([]); finishSpiderAction([]);
      }
      return { added: GameStats.getAll()[game].wins - beforeWins, allowed: GameStats.GAMES.indexOf(game) !== -1 };
    }, slug);
    check(slug + " is in stats and records one completed win", result.allowed && result.added === 1);
  }
  // Statistics list only games that were played; otherwise a friendly sentence.
  const stats = () => page.evaluate(() => ({ rows: document.querySelectorAll("#stats-body tr").length,
    table: document.querySelector(".stats-table").offsetParent !== null, empty: document.getElementById("stats-empty").offsetParent !== null }));
  await page.goto(BASE + "stats.html?lang=en", { waitUntil: "load" });
  await page.evaluate(() => localStorage.removeItem("einkchess_stats"));
  await page.reload({ waitUntil: "load" });
  let st = await stats();
  check("nothing played: sentence, no table " + JSON.stringify(st), !st.table && st.empty && st.rows === 0);
  await page.evaluate(() => { GameStats.record("chess", "loss"); GameStats.record("yatzy", "win"); });
  await page.reload({ waitUntil: "load" });
  st = await stats();
  check("only played games " + JSON.stringify(st), st.table && !st.empty && st.rows === 2);
  check("no page errors " + errors.join(" | "), errors.length === 0);
  await browser.close();
  console.log("daily-home: " + fails.length + " failure(s)");
  process.exit(fails.length ? 1 : 0);
})();
