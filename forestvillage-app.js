// forestvillage-app.js
// Wires ForestVillageCore ("Forest Village") to forestvillage.html.
//
// Layout: a status line, the turn count, where the squirrel stands and the
// resources, the forest map (3 x 3 field buttons with what they give alone
// and shared and whose squirrel stands there; fields in reach are framed),
// the Clearing (6 open cards), the hand, the action buttons (Build, End
// turn), the village, the task card, the points (also of the others) and
// the log. A turn: tap a field to move the squirrel, then tap a card
// (Clearing or hand) and "Build", or "End turn" - "Build" shows what is
// missing when it can't be paid.
//
// Against the computer the human is player 0; with several people on one
// device the hand is covered between turns; alone there is no opponent,
// the target score counts. Every text comes from fv_* i18n keys.
// Saves of older rules (no `rules: 4`) are dropped without a message.

const FV_SAVE_KEY = "einkchess_save_forestvillage_v2";
const FV_OLD_SAVE_KEY = "einkchess_save_forestvillage";
const FV_LOG_LINES = 8;

const AppStateFv = {
  mode: "vs-ai",     // "vs-ai" | "hotseat"
  level: "medium",
  state: null,
  gameOver: false,
  revealed: true,
  busy: false,
  sel: null,         // { from: "hand" | "clearing", index }
  status: null,
  fresh: {}          // per player: hand indexes just drawn from the deck (task 235)
};

const FC = () => ForestVillageCore;
function tFv(key) { return typeof I18n !== "undefined" ? I18n.t(key) : key; }
function fillFv(key, vars) {
  let s = tFv(key);
  Object.keys(vars || {}).forEach((k) => { s = s.split("{" + k + "}").join(String(vars[k])); });
  return s;
}
function escFv(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

function isAiFv(i) { return AppStateFv.mode === "vs-ai" && i !== 0; }
function viewerFv() { return AppStateFv.mode === "vs-ai" ? 0 : AppStateFv.state.current; }
function playerNameFv(i) {
  if (AppStateFv.state && AppStateFv.state.players.length === 1) return tFv("fv_you");
  if (AppStateFv.mode === "vs-ai") return i === 0 ? tFv("fv_you") : fillFv("fv_computer_n", { n: i });
  return fillFv("fv_player_n", { n: i + 1 });
}
function cardNameFv(id) { return tFv("fv_card_" + id); }

// "2 clay, 1 feathers" in the current language.
function resTextFv(r) {
  const parts = FC().RES.filter((k) => r && r[k]).map((k) => fillFv("fv_res_amount", { n: r[k], r: tFv("fv_res_" + k) }));
  return parts.join(tFv("fv_list_sep"));
}

function cardTextFv(id) {
  const c = FC().card(id);
  const parts = [];
  if (c.fx.prod) parts.push(fillFv("fv_fx_prod", { s: resTextFv(c.fx.prod) }));
  if (c.fx.gain) parts.push(fillFv("fv_fx_gain", { s: resTextFv(c.fx.gain) }));
  if (c.fx.draw) parts.push(c.fx.draw === 1 ? tFv("fv_fx_draw1") : fillFv("fv_fx_draw", { n: c.fx.draw }));
  if (c.fx.end) {
    const e = c.fx.end;
    parts.push(e.per === "habitat" ? fillFv("fv_fx_end_habitat", { n: e.n, s: tFv("fv_habitat_" + e.h) }) : fillFv("fv_fx_end_" + e.per, { n: e.n }));
  }
  return parts.join(" ");
}

function drawTextFv(n) { return n === 1 ? tFv("fv_field_draw1") : fillFv("fv_field_draw", { n }); }

// What a field gives: { resources, draw } as "+2 clay, +1 card".
function gainTextFv(g, draw) {
  const parts = [];
  if (FC().RES.some((k) => g && g[k])) parts.push("+" + resTextFv(g));
  if (draw) parts.push(drawTextFv(draw));
  return parts.join(tFv("fv_list_sep"));
}
function fieldTextFv(f) { return gainTextFv(f.gain, f.draw); }
// The smaller amount when another squirrel stands there: "shared: +1 clay".
function sharedTextFv(f) { return fillFv("fv_field_shared", { s: gainTextFv(f.shared, f.shared.draw) }); }

function taskTextFv(id) {
  const t = FC().TASKS.find((x) => x.id === id);
  return fillFv("fv_task_" + id, { n: t.n, m: t.pts });
}

function setStatusFv(key, vars) {
  AppStateFv.status = key ? { key, vars: vars || {} } : null;
  const el = document.getElementById("board-info");
  if (el) {
    if (AppStateFv.mode === "vs-ai" && key) {
      if (key === "fv_status_computer") el.textContent = I18n.t("ui_status_computer_turn") + " " + fillFv(key, vars);
      else if (["fv_status_turn", "fv_status_build_you"].includes(key)) el.textContent = I18n.t("ui_status_your_turn") + " " + fillFv(key, vars);
      else el.textContent = fillFv(key, vars);
    } else el.textContent = key ? fillFv(key, vars) : "";
  }
}

function saveFvGame() {
  if (typeof GameStorage === "undefined" || !AppStateFv.state) return;
  GameStorage.save(FV_SAVE_KEY, { mode: AppStateFv.mode, level: AppStateFv.level, state: AppStateFv.state });
}
function clearSavedFvGame() { if (typeof GameStorage !== "undefined") GameStorage.clear(FV_SAVE_KEY); }

/*** Setup ***/

function initFvApp() {
  const menuToggle = document.getElementById("menu-toggle");
  const settingsPanel = document.getElementById("settings-panel");
  const modeHotseat = document.getElementById("mode-offline");
  const modeAi = document.getElementById("mode-offline-ai");
  const levelWrap = document.getElementById("fv-level-wrap");
  let pendingMode = "vs-ai";
  function setMode(mode) {
    pendingMode = mode;
    if (modeHotseat) modeHotseat.classList.toggle("active-mode", mode === "hotseat");
    if (modeAi) modeAi.classList.toggle("active-mode", mode === "vs-ai");
    if (levelWrap) levelWrap.classList.toggle("hidden", mode !== "vs-ai");
  }
  if (menuToggle && settingsPanel) {
    menuToggle.addEventListener("click", () => {
      const hidden = settingsPanel.classList.toggle("hidden");
      I18n.setKey(menuToggle, hidden ? "menu_toggle" : "menu_close");
    });
  }
  if (modeHotseat) modeHotseat.addEventListener("click", () => setMode("hotseat"));
  if (modeAi) modeAi.addEventListener("click", () => setMode("vs-ai"));
  document.getElementById("start-forestvillage-game").addEventListener("click", () => {
    const n = parseInt(document.getElementById("fv-players").value, 10) || 2;
    startNewFvGame(pendingMode, document.getElementById("fv-level").value, n);
  });
  document.getElementById("resign-button").addEventListener("click", resignFv);
  document.getElementById("fv-build").addEventListener("click", onBuildFv);
  document.getElementById("fv-end").addEventListener("click", () => { if (humanTurnFv()) doFv({ type: "end" }); });
  document.getElementById("fv-show-hand").addEventListener("click", () => { AppStateFv.revealed = true; promptFv(); });
  if (typeof I18n !== "undefined" && typeof I18n.onChange === "function") {
    I18n.onChange(() => {
      if (AppStateFv.status) setStatusFv(AppStateFv.status.key, AppStateFv.status.vars);
      if (AppStateFv.state) renderFv();
    });
  }
  setMode("vs-ai");
  // Saves of the first rules (own key) and of rules 2 are dropped silently.
  if (typeof GameStorage !== "undefined" && GameStorage.load(FV_OLD_SAVE_KEY)) GameStorage.clear(FV_OLD_SAVE_KEY);
  let saved = typeof GameStorage !== "undefined" ? GameStorage.load(FV_SAVE_KEY) : null;
  if (saved && (!saved.state || !FC().isCurrentState(saved.state))) { clearSavedFvGame(); saved = null; }
  if (saved && !saved.state.over) {
    AppStateFv.mode = saved.mode === "hotseat" ? "hotseat" : "vs-ai";
    AppStateFv.level = saved.level || "medium";
    AppStateFv.state = saved.state;
    AppStateFv.gameOver = false;
    AppStateFv.revealed = AppStateFv.mode !== "hotseat" || saved.state.players.length === 1;
    setMode(AppStateFv.mode);
    document.getElementById("fv-level").value = AppStateFv.level;
    showBoardFv();
    if (isAiFv(AppStateFv.state.current)) runAiFv();
    else promptFv();
  }
}

function showBoardFv() {
  document.getElementById("board-placeholder").classList.add("hidden");
  document.getElementById("board-container").classList.remove("hidden");
  const settingsPanel = document.getElementById("settings-panel");
  const menuToggle = document.getElementById("menu-toggle");
  if (settingsPanel) settingsPanel.classList.add("hidden");
  if (menuToggle) I18n.setKey(menuToggle, "menu_toggle");
}

// Task 235: cards drawn face down (field or building) are marked
// (card-new) in the hand until the player's next own action, and named in
// the status line. The core counts the cards drawn per player
// (players[p].drawn); a drawn card goes to the end of the hand.
function drawnCountsFv(s) {
  return s.players.map((p) => p.drawn || 0);
}

function noteDrawnFv(s, before, actor) {
  AppStateFv.fresh[actor] = [];
  s.players.forEach((p, i) => {
    const d = (p.drawn || 0) - before[i];
    if (d <= 0) return;
    const list = AppStateFv.fresh[i] || [];
    for (let k = d; k >= 1; k--) if (list.indexOf(p.hand.length - k) < 0) list.push(p.hand.length - k);
    AppStateFv.fresh[i] = list;
  });
}

function drewTextFv() {
  const s = AppStateFv.state, me = viewerFv(), hand = s.players[me].hand;
  const names = (AppStateFv.fresh[me] || []).filter((i) => hand[i]).map((i) => cardNameFv(hand[i]));
  return names.length ? I18n.msg("You drew: " + names.join(", ") + ".") : "";
}

function startNewFvGame(mode, level, n) {
  AppStateFv.mode = n === 1 ? "hotseat" : mode;
  AppStateFv.level = level;
  AppStateFv.state = FC().createGame(n);
  AppStateFv.fresh = {};
  AppStateFv.gameOver = false;
  AppStateFv.busy = false;
  AppStateFv.revealed = AppStateFv.mode !== "hotseat" || n === 1;
  AppStateFv.sel = null;
  const result = document.getElementById("game-result");
  if (result) result.textContent = "";
  if (window.ResultModal) window.ResultModal.hide();
  showBoardFv();
  saveFvGame();
  promptFv();
}

function humanTurnFv() {
  const s = AppStateFv.state;
  return !!s && !AppStateFv.gameOver && !AppStateFv.busy && !isAiFv(s.current) && AppStateFv.revealed;
}

function promptFv() {
  const s = AppStateFv.state;
  if (!s || AppStateFv.gameOver) return;
  if (AppStateFv.mode === "hotseat" && !AppStateFv.revealed) setStatusFv("fv_status_pass", { p: playerNameFv(s.current) });
  else if (s.phase === "build") setStatusFv(s.players.length === 1 || AppStateFv.mode === "vs-ai" ? "fv_status_build_you" : "fv_status_build", { p: playerNameFv(s.current) });
  else setStatusFv(s.players.length === 1 || AppStateFv.mode === "vs-ai" ? "fv_status_turn" : "fv_status_turn_player", { p: playerNameFv(s.current) });
  const drew = AppStateFv.mode === "hotseat" && !AppStateFv.revealed ? "" : drewTextFv();
  const el = document.getElementById("board-info");
  if (drew && el) el.textContent += " " + drew;
  renderFv();
}

/*** Actions ***/

function doFv(act) {
  const s = AppStateFv.state;
  const me = s.current;
  const drawn = drawnCountsFv(s);
  if (!FC().apply(s, act)) return false;
  noteDrawnFv(s, drawn, me);
  AppStateFv.sel = null;
  if (s.over) { endGameFv(); return true; }
  saveFvGame();
  if (s.current !== me && AppStateFv.mode === "hotseat" && s.players.length > 1) AppStateFv.revealed = false;
  if (isAiFv(s.current)) { runAiFv(); return true; }
  promptFv();
  return true;
}

function onFieldFv(i) {
  if (!humanTurnFv()) return;
  doFv({ type: "move", field: i });
}

function onCardFv(from, index) {
  if (!humanTurnFv()) return;
  const same = AppStateFv.sel && AppStateFv.sel.from === from && AppStateFv.sel.index === index;
  AppStateFv.sel = same ? null : { from, index };
  renderFv();
}

function onBuildFv() {
  if (!humanTurnFv() || !AppStateFv.sel) return;
  doFv({ type: "build", from: AppStateFv.sel.from, index: AppStateFv.sel.index });
}

/*** The computer ***/

function runAiFv() {
  if (AppStateFv.busy) return;
  AppStateFv.busy = true;
  setStatusFv("fv_status_computer", { p: playerNameFv(AppStateFv.state.current) });
  renderFv();
  setTimeout(stepAiFv, typeof AiPacing !== "undefined" ? AiPacing.delay(600) : 600);
}

function stepAiFv() {
  const s = AppStateFv.state;
  if (!s || AppStateFv.gameOver || !isAiFv(s.current)) { AppStateFv.busy = false; return; }
  const act = FC().chooseAction(s, AppStateFv.level);
  const drawn = drawnCountsFv(s);
  const actor = s.current;
  if (FC().apply(s, act)) noteDrawnFv(s, drawn, actor);
  if (s.over) { AppStateFv.busy = false; endGameFv(); return; }
  saveFvGame();
  if (!isAiFv(s.current)) { AppStateFv.busy = false; promptFv(); return; }
  setStatusFv("fv_status_computer", { p: playerNameFv(s.current) });
  renderFv();
  setTimeout(stepAiFv, typeof AiPacing !== "undefined" ? AiPacing.delay(600) : 600);
}

/*** End ***/

function endGameFv(resigned) {
  const s = AppStateFv.state;
  AppStateFv.gameOver = true;
  AppStateFv.busy = false;
  AppStateFv.sel = null;
  const n = s.players.length;
  const totals = s.players.map((p, i) => FC().score(s, i).total);
  let title, text, w;
  if (n === 1) {
    const ok = totals[0] >= FC().SOLO_TARGET;
    title = tFv(ok ? "fv_result_win" : "fv_result_lose");
    text = fillFv(ok ? "fv_result_solo_win" : "fv_result_solo_lose", { n: totals[0], m: FC().SOLO_TARGET });
  } else if (resigned) {
    title = tFv("fv_result_lose");
    text = tFv("fv_result_resigned");
  } else {
    w = FC().winners(s);
    const best = totals[w[0]];
    const names = w.map(playerNameFv).join(tFv("fv_list_sep"));
    if (AppStateFv.mode === "vs-ai") title = tFv(w.indexOf(0) !== -1 ? (w.length > 1 ? "fv_result_tie" : "fv_result_win") : "fv_result_lose");
    else title = fillFv(w.length > 1 ? "fv_result_tie_players" : "fv_result_player_wins", { p: names });
    text = fillFv(w.length > 1 ? "fv_result_tie_text" : "fv_result_text", { p: names, n: best });
    if (AppStateFv.mode === "vs-ai" && typeof GameStats !== "undefined") GameStats.record("forestvillage", w.indexOf(0) !== -1 ? (w.length > 1 ? "draw" : "win") : "loss");
  }
  setStatusFv(null);
  document.getElementById("board-info").textContent = AppStateFv.mode === "vs-ai" && n > 1 && w && w.length === 1 ? I18n.t(w[0] === 0 ? "ui_status_you_win" : "ui_status_computer_wins") + " " + text : text;
  document.getElementById("game-result").textContent = text;
  if (window.ResultModal) window.ResultModal.show(title, text);
  clearSavedFvGame();
  renderFv();
}

function resignFv() {
  const s = AppStateFv.state;
  if (!s || AppStateFv.gameOver) return;
  s.over = true;
  if (AppStateFv.mode === "vs-ai" && typeof GameStats !== "undefined" && s.players.length > 1) GameStats.record("forestvillage", "loss");
  endGameFv(true);
}

/*** Drawing ***/

function cardHtmlFv(id, from, index, p, s, canTap, fresh) {
  const c = FC().card(id);
  const sel = AppStateFv.sel && AppStateFv.sel.from === from && AppStateFv.sel.index === index;
  const built = from === "village";
  const ok = built || FC().canBuild(s, p, id);
  const cls = ["fv-card"];
  if (sel) cls.push("fv-selected");
  if (!ok) cls.push("fv-unaffordable");
  if (fresh) cls.push("card-new");
  // Cards already in the village show no price.
  const cost = built ? "" : fillFv("fv_cost", { s: resTextFv(c.cost) });
  // Open cards of the forest say which field they lie on.
  const where = from === "clearing" ? fillFv("fv_card_field", { s: tFv("fv_field_" + FC().FIELDS[index].id) }) : "";
  const lines = [where, fillFv("fv_points", { n: c.pts }), cost, cardTextFv(id), fillFv("fv_habitat_line", { s: tFv("fv_habitat_" + c.habitat) })].filter(Boolean);
  const label = [cardNameFv(id)].concat(lines).concat(ok ? [] : [tFv("fv_aria_unaffordable")]).join(", ");
  const inner = '<span class="fv-card-name">' + escFv(cardNameFv(id)) + "</span>" + lines.map((l) => '<span class="fv-card-line">' + escFv(l) + "</span>").join("");
  if (!canTap) return '<li class="' + cls.join(" ") + '" aria-label="' + escFv(label) + '">' + inner + "</li>";
  return '<li><button type="button" class="' + cls.join(" ") + '" data-from="' + from + '" data-index="' + index + '" aria-label="' + escFv(label) + '">' + inner + "</button></li>";
}

function missingTextFv(p, id) {
  const c = FC().card(id);
  const miss = {};
  const cost = FC().costFor(p, id);
  Object.keys(cost).forEach((k) => { if (p.res[k] < cost[k]) miss[k] = cost[k] - p.res[k]; });
  return resTextFv(miss);
}

function renderFv() {
  const s = AppStateFv.state;
  if (!s) return;
  const me = viewerFv();
  const p = s.players[me];
  const covered = AppStateFv.mode === "hotseat" && !AppStateFv.revealed && !AppStateFv.gameOver;
  const myTurn = humanTurnFv() && s.current === me;
  const legal = myTurn ? FC().legalActions(s) : [];

  // Turn, squirrel, resources.
  const turnNo = Math.min(FC().TURNS, p.turns + (s.current === me && s.phase === "move" ? 1 : 0));
  document.getElementById("fv-me").innerHTML =
    "<strong>" + escFv(playerNameFv(me)) + "</strong> · " + escFv(fillFv("fv_turn_now", { n: Math.max(1, turnNo), m: FC().TURNS })) +
    " · " + escFv(fillFv("fv_pos_now", { x: tFv("fv_field_" + FC().FIELDS[p.pos].id) })) +
    '<br><span class="fv-res">' + FC().RES.map((k) => escFv(fillFv("fv_res_amount", { n: p.res[k], r: tFv("fv_res_" + k) }))).join(" · ") + "</span>";

  // Forest map (3 x 3).
  const fields = document.getElementById("fv-fields");
  fields.innerHTML = FC().FIELDS.map((f, i) => {
    const who = s.players.map((q, j) => (q.pos === i ? playerNameFv(j) : null)).filter(Boolean);
    const can = legal.some((a) => a.type === "move" && a.field === i);
    const cls = ["fv-field"];
    if (who.length) cls.push("fv-taken");
    if (can) cls.push("fv-target");
    const text = fieldTextFv(f);
    const shared = sharedTextFv(f);
    const whoText = who.length ? fillFv("fv_field_who", { p: who.join(tFv("fv_list_sep")) }) : "";
    const label = [tFv("fv_field_" + f.id), text, shared, whoText].filter(Boolean).join(", ");
    return '<button type="button" class="' + cls.join(" ") + '" data-field="' + i + '"' + (can ? "" : " disabled") + ' aria-label="' + escFv(label) + '">' +
      '<span class="fv-field-name">' + escFv(tFv("fv_field_" + f.id)) + "</span>" +
      '<span class="fv-field-gain">' + escFv(text) + "</span>" +
      '<span class="fv-field-shared">' + escFv(shared) + "</span>" +
      (whoText ? '<span class="fv-field-who">' + escFv(whoText) + "</span>" : "") + "</button>";
  }).join("");
  fields.querySelectorAll(".fv-field").forEach((b) => b.addEventListener("click", () => onFieldFv(parseInt(b.getAttribute("data-field"), 10))));

  // Clearing and hand.
  const clearing = document.getElementById("fv-clearing");
  clearing.innerHTML = s.clearing.map((id, i) => (id ? cardHtmlFv(id, "clearing", i, p, s, true) : "")).join("");
  const cover = document.getElementById("fv-hand-cover");
  const hand = document.getElementById("fv-hand");
  cover.classList.toggle("hidden", !covered);
  if (covered) document.getElementById("fv-hand-cover-text").textContent = fillFv("fv_status_pass", { p: playerNameFv(s.current) });
  hand.classList.toggle("hidden", covered);
  hand.innerHTML = covered ? "" : p.hand.map((id, i) => cardHtmlFv(id, "hand", i, p, s, true, (AppStateFv.fresh[me] || []).indexOf(i) >= 0)).join("");
  [clearing, hand].forEach((box) => box.querySelectorAll(".fv-card").forEach((b) => b.addEventListener("click", () => onCardFv(b.getAttribute("data-from"), parseInt(b.getAttribute("data-index"), 10)))));

  // Buttons and the line under them.
  const sel = AppStateFv.sel;
  const selId = sel ? (sel.from === "hand" ? p.hand[sel.index] : s.clearing[sel.index]) : null;
  const canBuild = !!selId && legal.some((a) => a.type === "build" && a.from === sel.from && a.index === sel.index);
  document.getElementById("fv-build").disabled = !canBuild;
  document.getElementById("fv-end").disabled = !legal.some((a) => a.type === "end");
  document.getElementById("resign-button").classList.toggle("hidden", AppStateFv.gameOver);
  let info = "";
  if (selId && !canBuild && myTurn) {
    if (s.phase === "move") info = tFv("fv_info_place_first");
    else if (sel.from === "clearing" && sel.index !== p.pos) info = fillFv("fv_info_not_here", { c: cardNameFv(selId), s: tFv("fv_field_" + FC().FIELDS[sel.index].id) });
    else info = fillFv("fv_info_missing", { c: cardNameFv(selId), s: missingTextFv(p, selId) });
  } else if (selId) info = cardNameFv(selId) + ": " + (cardTextFv(selId) || fillFv("fv_points", { n: FC().card(selId).pts }));
  document.getElementById("fv-info").textContent = info;

  // Village.
  document.getElementById("fv-village-title").textContent = fillFv("fv_village_title", { n: p.village.length });
  document.getElementById("fv-village").innerHTML = p.village.map((v) => cardHtmlFv(v.id, "village", 0, p, s, false)).join("") || "<li>" + escFv(tFv("fv_village_empty")) + "</li>";

  // Task and points.
  document.getElementById("fv-task").textContent = taskTextFv(p.task) + " " + (FC().taskDone(s, p) ? tFv("fv_task_done") : "");
  document.getElementById("fv-score").innerHTML = s.players.map((q, i) => {
    const sc = FC().score(s, i);
    // Second line in the name cell: cards in the village (saves a column on narrow screens).
    const count = tFv("fv_score_count") + ": " + q.village.length;
    return "<tr><th scope=\"row\">" + escFv(playerNameFv(i)) + '<span class="fv-score-count">' + escFv(count) + "</span></th><td>" + sc.cards + "</td><td>" + sc.ranges + "</td><td>" + sc.bonus + "</td><td>" + sc.task + "</td><td><strong>" + sc.total + "</strong></td></tr>";
  }).join("");
  document.getElementById("fv-solo").textContent = s.players.length === 1 ? fillFv("fv_solo_target", { n: FC().SOLO_TARGET }) : "";

  document.getElementById("fv-log").innerHTML = s.log.slice(-FV_LOG_LINES).map((e) => "<li>" + escFv(logLineFv(s, e)) + "</li>").join("");
}

function logLineFv(s, e) {
  switch (e.k) {
    case "move": return fillFv(e.shared ? "fv_log_move_shared" : "fv_log_move", { p: playerNameFv(e.p), x: tFv("fv_field_" + FC().FIELDS[e.field].id) });
    case "income": return fillFv("fv_log_income", { p: playerNameFv(e.p), s: resTextFv(e.g) });
    case "build": return fillFv("fv_log_build", { p: playerNameFv(e.p), c: cardNameFv(e.c) });
    case "end": return tFv("fv_log_end");
    default: return "";
  }
}

document.addEventListener("DOMContentLoaded", initFvApp);

// Task 216: Hint button - marks the next action of the hard computer: a
// field, a card plus Build, or End turn. The chance part of its choice is
// fixed, so pressing Hint twice shows the same action.
document.addEventListener("DOMContentLoaded", () => {
  MoveHint.init({
    button: "forestvillage-hint", board: "board-container", app: AppStateFv,
    canHint: humanTurnFv,
    move: () => {
      AppStateFv.sel = null;
      renderFv();
      return FC().chooseAction(AppStateFv.state, "hard", () => 0.5);
    },
    marks: (a) => {
      if (a.type === "move") return [`#fv-fields [data-field="${a.field}"]`];
      if (a.type === "build") return [`#fv-${a.from} [data-from="${a.from}"][data-index="${a.index}"]`, "#fv-build"];
      return ["#fv-end"];
    }
  });
});
