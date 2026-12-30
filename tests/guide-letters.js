#!/usr/bin/env node
// Task 289, point 8: the card guides show the letters of the game's table.
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || "http://localhost:8000/";
let fails = 0;
const ok = (c, m) => { if (!c) { console.log("FAIL " + m); fails++; } };
(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ serviceWorkers: "block" });
  await context.addInitScript(() => localStorage.setItem("einkchess_lang", "de"));
  for (const slug of ["skat", "bridge", "canasta", "doppelkopf", "poch", "poker", "schwimmen", "trix"]) {
    const page = await context.newPage();
    await page.goto(BASE + slug + ".html");
    await page.waitForSelector("#howto-toggle", { state: "attached" });
    await page.evaluate(() => { if (!document.querySelector("#howto:not(.hidden)")) document.getElementById("howto-toggle").click(); });
    const read = () => page.$$eval("#howto .howto-pics svg text", (all) => all.map((t) => t.textContent.trim()));
    const de = await read();
    ok(de.length && !de.some((t) => t === "J" || t === "Q"), slug + " de: " + de.join(" "));
    await page.evaluate(() => I18n.setLang("en"));
    await page.waitForTimeout(400);
    const en = await read();
    ok(!en.includes("B") && !en.includes("D"), slug + " en after switching: " + en.join(" "));
    await page.close();
  }
  // Schafkopf is played with German cards, so its guide shows them too.
  const page = await context.newPage();
  await page.goto(BASE + "schafkopf.html");
  await page.waitForSelector("#howto-toggle", { state: "attached" });
  await page.evaluate(() => { if (!document.querySelector("#howto:not(.hidden)")) document.getElementById("howto-toggle").click(); });
  const ranks = await page.$$eval("#howto .howto-pics .pc-rank", (all) => all.map((t) => t.textContent));
  ok(ranks.join(" ") === "A 10 10 O A", "schafkopf: German cards in the guide: " + ranks.join(" "));
  await browser.close();
  console.log("guide-letters: " + fails + " failures");
  process.exit(fails ? 1 : 0);
})();
