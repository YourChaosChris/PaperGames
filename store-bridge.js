// store-bridge.js (task 241)
// Placeholder connection to the app store. store.js is the only caller.
// The store apps later replace exactly this file (or define
// window.PGStoreBridge before the page loads) with the in-app purchase
// plugin (Capacitor: StoreKit on iOS, Google Play Billing on Android).
// The contract stays the same:
//   prices()  -> Promise<{ productId: "1,99 €", ... } | null>  (null: use the placeholders in store.js)
//   buy(id)   -> Promise<{ ok: true } | { ok: false, reason: "cancelled" | "pending" | "unavailable" | "failed" }>
//                ("pending": waits for approval, e.g. a child's purchase)
//   restore() -> Promise<[productId, ...]>  (purchases owned; refunded ones don't count)
// This placeholder never buys anything: no payment data, no server. Only the
// tests set window.PAPERGAMES_STORE_SIMULATE = 1 to pretend a purchase works
// (2: it waits for approval);
// the pretended purchases live in sessionStorage of that browser tab.

(function () {
  if (window.PGStoreBridge) return;
  const SIM_KEY = "papergames_store_simulated";

  function simulating() {
    return window.PAPERGAMES_STORE_SIMULATE === 1 || window.PAPERGAMES_STORE_SIMULATE === 2;
  }

  function simOwned() {
    try { return JSON.parse(window.sessionStorage.getItem(SIM_KEY) || "[]"); } catch (e) { return []; }
  }

  window.PGStoreBridge = {
    placeholder: true,
    prices() {
      return Promise.resolve(null);
    },
    buy(id) {
      if (!simulating()) return Promise.resolve({ ok: false, reason: "unavailable" });
      if (window.PAPERGAMES_STORE_SIMULATE === 2) return Promise.resolve({ ok: false, reason: "pending" });
      const owned = simOwned();
      if (owned.indexOf(id) === -1) owned.push(id);
      try { window.sessionStorage.setItem(SIM_KEY, JSON.stringify(owned)); } catch (e) { /* ignore */ }
      return Promise.resolve({ ok: true });
    },
    restore() {
      return Promise.resolve(simulating() ? simOwned() : []);
    }
  };
})();
