// Tips and supporter pack (task 241): store.js and store-bridge.js in a
// fake window, without a page. Also: no other file sells or locks anything.
// Run with: node tests/store-core.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const bridgeSource = fs.readFileSync(path.join(ROOT, "store-bridge.js"), "utf8");
const storeSource = fs.readFileSync(path.join(ROOT, "store.js"), "utf8");
let checks = 0;
let failures = 0;

function check(name, condition) {
  checks++;
  if (!condition) {
    failures++;
    console.log("FAIL: " + name);
  }
}

function storage(seed) {
  const data = Object.assign({}, seed || {});
  return {
    data,
    getItem(key) { return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null; },
    setItem(key, value) { data[key] = String(value); },
    removeItem(key) { delete data[key]; }
  };
}

function scenario(options) {
  options = options || {};
  const window = {
    localStorage: options.localStorage || storage(),
    sessionStorage: options.sessionStorage || storage(),
    PAPERGAMES_STORE: options.store,
    PAPERGAMES_STORE_SIMULATE: options.simulate
  };
  const context = { window, Intl, Promise, I18n: undefined };
  vm.createContext(context);
  vm.runInContext(bridgeSource, context);
  vm.runInContext(storeSource, context);
  return { store: window.PGStore, window };
}

async function main() {
  const webStorage = storage({ papergames_store_supporter: "1" });
  const web = scenario({ localStorage: webStorage });
  check("web disabled", web.store.enabled() === false);
  check("web supporter false", web.store.isSupporter() === false);
  check("web buy unavailable", JSON.stringify(await web.store.buy("supporter")) === JSON.stringify({ ok: false, reason: "unavailable" }));
  check("web restore empty", (await web.store.restore()).length === 0);
  check("web card back lines", web.store.cardBack() === "lines");

  const expected = [["tip_small", 1.99], ["tip_medium", 4.99], ["tip_large", 9.99]];
  check("product ids and prices", JSON.stringify(web.store.PRODUCTS.map((p) => [p.id, p.price])) === JSON.stringify(expected));

  const plain = scenario({ store: 1 });
  check("placeholder tip does not buy", (await plain.store.buy("tip_small")).ok === false);
  check("placeholder does not grant supporter", plain.store.isSupporter() === false);
  check("unknown product does not buy", (await plain.store.buy("unknown")).ok === false);

  const session = storage();
  const sim = scenario({ store: 1, simulate: 1, sessionStorage: session });
  check("simulated tip succeeds", (await sim.store.buy("tip_medium")).ok === true);
  check("any tip unlocks the extras", sim.store.isSupporter() === true);
  check("the former pack is no longer sold", (await sim.store.buy("supporter")).ok === false);
  sim.store.setCardBack("dots");
  check("supporter selects dots", sim.store.cardBack() === "dots");
  sim.store.setCardBack("nonsense");
  check("invalid back preserves dots", sim.store.cardBack() === "dots");

  const restored = scenario({ store: 1, simulate: 1, sessionStorage: session });
  check("restore starts without local supporter", restored.store.isSupporter() === false);
  const restoredList = await restored.store.restore();
  check("restore returns the tip", restoredList.indexOf("tip_medium") !== -1);
  check("restore grants supporter", restored.store.isSupporter() === true);

  for (const id of ["tip_small", "tip_medium", "tip_large"]) {
    const shared = storage();
    const buyer = scenario({ store: 1, simulate: 1, sessionStorage: shared });
    check(id + ": buying unlocks", (await buyer.store.buy(id)).ok === true && buyer.store.isSupporter());
    const fresh = scenario({ store: 1, simulate: 1, sessionStorage: shared });
    await fresh.store.restore();
    check(id + ": restore unlocks on a fresh install", fresh.store.isSupporter() === true);
  }
  const waiting = scenario({ store: 1, simulate: 2 });
  const pend = await waiting.store.buy("tip_small");
  check("waiting purchase is pending and unlocks nothing", pend.reason === "pending" && waiting.store.isSupporter() === false);
  const old = scenario({ store: 1, localStorage: storage({ papergames_store_supporter: "1" }) });
  await old.store.restore();
  check("whoever had the pack keeps everything", old.store.isSupporter() === true);
  const refunded = scenario({ store: 1, localStorage: storage({ papergames_store_supporter: "0" }) });
  check("a refunded purchase does not count", refunded.store.isSupporter() === false);

  const nonSupporter = scenario({ store: 1 });
  nonSupporter.store.setCardBack("waves");
  check("non-supporter cannot set back", nonSupporter.store.cardBack() === "lines");

  const prices = await sim.store.prices();
  check("all prices are non-empty strings", ["tip_small", "tip_medium", "tip_large"].every((id) => typeof prices[id] === "string" && prices[id].length > 0));

  const pause = sim.store.HINT_PAUSE_MS;
  const now = 100 * pause;
  check("hint before threshold", sim.store.hintDue(19, 0, now, false) === false);
  check("hint at threshold", sim.store.hintDue(20, 0, now, false) === true);
  check("supporter has no hint", sim.store.hintDue(20, 0, now, true) === false);
  check("hint paused at 29 days", sim.store.hintDue(20, now - 29 * 24 * 60 * 60 * 1000, now, false) === false);
  check("hint due after 31 days", sim.store.hintDue(20, now - 31 * 24 * 60 * 60 * 1000, now, false) === true);
  check("hint threshold constant", sim.store.HINT_AFTER === 20);

  const counted = scenario({ store: 1 });
  counted.store.noteFinished();
  counted.store.noteFinished();
  counted.store.noteFinished();
  check("store finished count increments", counted.window.localStorage.getItem("papergames_store_finished") === "3");
  const webCount = scenario();
  webCount.store.noteFinished();
  check("web finished count untouched", webCount.window.localStorage.getItem("papergames_store_finished") === null);

  // Purchases only through store.js: no other page script calls the store,
  // asks isSupporter() or locks anything (settings-menu.js only lets store.js
  // add its link, high-contrast.js only loads store.js in the store build).
  const allowed = { "store.js": 1, "store-bridge.js": 1, "settings-menu.js": 1, "high-contrast.js": 1 };
  const users = fs.readdirSync(ROOT).filter((f) => /\.(js|html)$/.test(f) && !allowed[f])
    .filter((f) => /PGStoreBridge|isSupporter|PGStore\.(buy|restore|prices|hintDue|noteFinished)/.test(fs.readFileSync(path.join(ROOT, f), "utf8")));
  check("no other file uses the store: " + users.join(", "), users.length === 0);
  // The store switch itself (task 248: hidden games, no online chess, store
  // texts) is read only by these files.
  const switchOk = { "app.js": 1, "game-switcher.js": 1, "games-catalog.js": 1, "i18n.js": 1, "lichess-api.js": 1 };
  const switchUsers = fs.readdirSync(ROOT).filter((f) => /\.(js|html)$/.test(f) && !allowed[f] && !switchOk[f])
    .filter((f) => /PGStore|PAPERGAMES_STORE/.test(fs.readFileSync(path.join(ROOT, f), "utf8")));
  check("store switch only in the known files: " + switchUsers.join(", "), switchUsers.length === 0);
  const settings = fs.readFileSync(path.join(ROOT, "settings-menu.js"), "utf8").match(/PGStore\.[a-zA-Z]+/g) || [];
  check("settings-menu.js only calls decorateSettings: " + settings, settings.every((m) => m === "PGStore.decorateSettings"));

  console.log(failures ? "store-core: " + checks + " checks, " + failures + " failed" : "store-core: " + checks + " checks, all pass");
  process.exitCode = failures ? 1 : 0;
}

main().catch((error) => {
  console.log("FAIL: unexpected error: " + error.message);
  process.exitCode = 1;
});
