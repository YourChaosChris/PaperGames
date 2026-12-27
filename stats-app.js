// stats-app.js
// Renders the per-game win/loss/draw table on stats.html from GameStats
// (localStorage, vs-AI games only - see game-stats.js).

const STATS_GAME_NAME_KEY = {
  bingo: "game_bingo",
  chess: "game_chess",
  go: "game_go",
  checkers: "game_checkers",
  ur: "game_ur",
  morris: "game_morris",
  backgammon: "game_backgammon",
  xiangqi: "game_xiangqi_short",
  mancala: "game_mancala",
  ludo: "game_ludo",
  arrowludo: "game_arrowludo",
  reversi: "game_reversi",
  fourinarow: "game_four_in_a_row",
  gomoku: "game_gomoku",
  senet: "game_senet",
  shogi: "game_shogi",
  sudoku: "game_sudoku",
  pegsolitaire: "game_peg_solitaire",
  minesweeper: "game_minesweeper",
  nonogram: "game_nonograms",
  twenty48: "game_2048",
  mahjong: "game_mahjong_solitaire",
  freecell: "game_freecell",
  cardtactics: "game_card_tactics",
  hnefatafl: "game_hnefatafl",
  wallmaze: "game_wall_maze",
  hex: "game_hex",
  halma: "game_halma",
  lightswitch: "game_lightswitch",
  bullsandcows: "game_bullsandcows",
  dotsandboxes: "game_dotsandboxes",
  amazons: "game_amazons",
  kakuro: "game_kakuro",
  hashi: "game_hashi",
  skyscrapers: "game_skyscrapers",
  slitherlink: "game_slitherlink",
  fanorona: "game_fanorona",
  admiralsgrid: "game_admiralsgrid",
  konane: "game_konane",
  sternhalma: "game_sternhalma",
  baghchal: "game_baghchal",
  tablut: "game_tablut",
  marblepush: "game_marblepush",
  pyramidsolitaire: "game_pyramidsolitaire",
  surakarta: "game_surakarta",
  domino: "game_domino",
  maumau: "game_maumau",
  calcudoku: "game_calcudoku",
  noneighbors: "game_numberblocks",
  killersudoku: "game_killersudoku",
  schwimmen: "game_schwimmen",
  durak: "game_durak",
  concan: "game_concan",
  doppelkopf: "game_doppelkopf",
  trix: "game_trix",
  cratepusher: "game_cratepusher",
  tictactoe: "game_tictactoe",
  alquerque: "game_alquerque",
  pairs: "game_pairs",
  futoshiki: "game_futoshiki",
  cake: "game_cake",
  linkpairs: "game_linkpairs",
  shapesort: "game_shapesort",
  animalsudoku: "game_animalsudoku",
  foxandgeese: "game_foxandgeese",
  seega: "game_seega",
  romme: "game_romme",
  oldmaid: "game_oldmaid",
  war: "game_war",
  snakesladders: "game_snakesladders",
  yut: "game_yut",
  blockers: "game_blockers",
  blackjack: "game_blackjack",
  poker: "game_poker",
  skat: "game_skat",
  schafkopf: "game_schafkopf",
  canasta: "game_canasta",
  bridge: "game_bridge",
  tenpairs: "game_tenpairs",
  rechengitter: "game_rechengitter",
  differences: "game_differences",
  pentomino: "game_pentomino",
  cardduel: "game_cardduel",
  villains: "game_villains",
  forestvillage: "game_forestvillage",
  adventurebook: "game_adventurebook",
  glidelanes: "game_glidelanes",
  rings: "game_rings",
  tangram: "game_tangram",
  matches: "game_matches",
  catplaces: "game_catplaces",
  loosen: "game_loosen",
  klappenkasten: "game_klappenkasten",
  steckwuerfeln: "game_steckwuerfeln",
  sternjagd: "game_sternjagd",
  patternrow: "game_patternrow",
  shadowmatch: "game_shadowmatch",
  oddone: "game_oddone",
  kleeberg: "game_kleeberg",
  weidefreunde: "game_weidefreunde",
  zoowurf: "game_zoowurf",
  pfotenwurf: "game_pfotenwurf",
  slidepuzzle: "game_slidepuzzle",
  hanoi: "game_hanoi",
  nim: "game_nim",
  teufelsieben: "game_teufelsieben",
  advent: "game_advent",
  gipfelwurf: "game_gipfelwurf",
  zahlenbild: "game_zahlenbild",
  zahlenfaden: "game_zahlenfaden",
  animalchess: "game_animalchess",
  irrgarten: "game_irrgarten",
  suchbild: "game_suchbild",
  viererzug: "game_viererzug",
  zahlenschritt: "game_zahlenschritt",
  poch: "game_poch",
  dreitafeln: "game_dreitafeln",
  maeusekreis: "game_maeusekreis",
  zahlenschloss: "game_zahlenschloss",
  wuerfelspur: "game_wuerfelspur",
  linienwaechter: "game_linienwaechter"
};

function gameDisplayName(game) {
  const key = STATS_GAME_NAME_KEY[game];
  const fallback = game.charAt(0).toUpperCase() + game.slice(1);
  return (window.I18n && key ? window.I18n.t(key) : null) || fallback;
}

function renderStats() {
  const body = document.getElementById("stats-body");
  const empty = document.getElementById("stats-empty");
  const table = document.querySelector(".stats-table");
  if (!body || typeof GameStats === "undefined") return;

  const all = GameStats.getAll();
  const totalGames = GameStats.GAMES.reduce((sum, g) => sum + all[g].wins + all[g].losses + all[g].draws, 0);

  body.innerHTML = "";
  GameStats.GAMES.forEach((game) => {
    const rec = all[game];
    if (rec.wins + rec.losses + rec.draws === 0) return; // only games that were played
    const tr = document.createElement("tr");
    const nameTd = document.createElement("td");
    nameTd.textContent = gameDisplayName(game);
    const winsTd = document.createElement("td");
    winsTd.textContent = String(rec.wins);
    // Wins made with the hint button are part of the wins; how many of
    // them there were is added in brackets, never subtracted.
    if (rec.hintedWins > 0) {
      const withHints = ((window.I18n && window.I18n.t("stats_with_hints")) || "{n} with hints").replace("{n}", String(rec.hintedWins));
      winsTd.textContent += " (" + withHints + ")";
    }
    const lossesTd = document.createElement("td");
    lossesTd.textContent = String(rec.losses);
    const drawsTd = document.createElement("td");
    drawsTd.textContent = String(rec.draws);
    const streakTd = document.createElement("td");
    // A live win streak (rec.streak > 0) is shown with a small flame mark
    // so it stands out from the permanent best-streak number - both are
    // plain text/Unicode, no color, so they read the same on E-Ink.
    streakTd.textContent = rec.streak > 0 ? rec.bestStreak + " (\u{1F525}" + rec.streak + ")" : String(rec.bestStreak);
    tr.appendChild(nameTd);
    tr.appendChild(winsTd);
    tr.appendChild(lossesTd);
    tr.appendChild(drawsTd);
    tr.appendChild(streakTd);
    body.appendChild(tr);
  });

  if (table) table.classList.toggle("hidden", totalGames === 0);
  if (empty) empty.classList.toggle("hidden", totalGames > 0);
}

function renderAchievements() {
  const grid = document.getElementById("achievements-grid");
  if (!grid || typeof Achievements === "undefined") return;

  grid.innerHTML = "";
  Achievements.getStatus().forEach((a) => {
    const badge = document.createElement("div");
    badge.className = "achievement-badge" + (a.unlocked ? "" : " locked");

    const icon = document.createElement("span");
    icon.className = "achievement-badge-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = a.unlocked ? a.icon : "\u{1F512}";

    const text = document.createElement("div");
    text.className = "achievement-badge-text";
    const name = document.createElement("span");
    name.className = "achievement-badge-name";
    name.textContent = (window.I18n && window.I18n.t(a.nameKey)) || a.id;
    const desc = document.createElement("span");
    desc.className = "achievement-badge-desc";
    desc.textContent = (window.I18n && window.I18n.t(a.descKey)) || "";
    text.appendChild(name);
    text.appendChild(desc);

    badge.appendChild(icon);
    badge.appendChild(text);
    grid.appendChild(badge);
  });
}

function initStatsApp() {
  renderStats();
  renderAchievements();
  // Backup/restore now lives in the shared Settings menu (settings-menu.js)
  // on every page, not just this one - see its wireBackup().
  if (window.I18n && typeof I18n.onChange === "function") {
    I18n.onChange(() => {
      renderStats();
      renderAchievements();
    });
  }
  const resetBtn = document.getElementById("stats-reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      const msg = (window.I18n && window.I18n.t("stats_reset_confirm")) || "Reset all stats? This cannot be undone.";
      window.safeConfirm(msg, (yes) => {
        if (!yes) return;
        GameStats.reset();
        renderStats();
        renderAchievements();
      });
    });
  }
}

document.addEventListener("DOMContentLoaded", initStatsApp);
