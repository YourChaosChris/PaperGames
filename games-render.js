// games-render.js
// Shared card-building + favorite-star helpers for GAMES_CATALOG entries,
// used by both index.html's home-app.js (the "My Favorites" section) and
// games.html's games-app.js (the full searchable/sortable list), so the
// exact same card markup and star-toggle behavior only needs writing once.

const GamesRender = (function () {
  function descriptionText(game) {
    if (game.slug !== "cake" || !window.I18n) return game.descText;
    let motif = "animals";
    try {
      const stored = window.localStorage.getItem("papergames_cake_motif");
      if (["animals", "cats", "bears", "dogs", "magpies", "family", "treasure"].indexOf(stored) !== -1) motif = stored;
    } catch (e) { /* use the default motif */ }
    const suffix = { cats: "_fish", bears: "_cookies", dogs: "_ball", magpies: "_key", family: "_family", treasure: "_treasure" }[motif] || "";
    const keys = ["cake_always_1" + suffix, motif === "family" || motif === "treasure" ? "cake_always_3_people" : "cake_always_3", "cake_always_2" + suffix, "cake_always_4" + suffix];
    return keys.map((key) => I18n.t(key)).join(" ");
  }

  // `kidsView`: the card is shown in the games.html kids filter, so its
  // separate Play action goes to `kidsPlay` when one is set. The dedicated
  // kids page uses buildKidsCardHTML below for its single large tap link.
  function buildGameCardHTML(game, kidsView) {
    const play = kidsView === true && game.kidsPlay ? game.kidsPlay : game.slug + ".html";
    const dynamicCake = game.slug === "cake" && !!window.I18n;
    const descText = descriptionText(game);
    return (
      '<div class="game-select-item" data-slug="' + game.slug + '">' +
      '<button type="button" class="favorite-toggle" data-slug="' + game.slug + '"></button>' +
      '<a class="game-select-play-link" href="' + play + '"><div class="game-select-title">' + game.icon + ' <span data-i18n="' + game.nameKey + '">' + game.nameText + '</span></div></a>' +
      '<p class="game-select-desc"' + (dynamicCake ? '' : ' data-i18n="' + game.descKey + '"') + '>' + descText + '</p>' +
      (game.family
        ? '<p class="game-select-family"><span data-i18n="family_label">Family:</span> <span data-i18n="family_' + game.family + '">' + game.family + '</span></p>'
        : '') +
      '<div class="game-select-actions">' +
      '<a href="' + play + '" class="primary small" data-i18n="nav_play">Play</a>' +
      '<a href="' + game.slug + '-rules.html" class="secondary small" data-i18n="nav_rules">Rules</a>' +
      '<a href="' + game.slug + '-history.html" class="secondary small" data-i18n="nav_history">History</a>' +
      '</div>' +
      '</div>'
    );
  }

  // The short entry on the home page: symbol, name, "Play" and the star.
  function buildCompactCardHTML(game) {
    return (
      '<div class="game-select-item game-compact" data-slug="' + game.slug + '">' +
      '<button type="button" class="favorite-toggle" data-slug="' + game.slug + '"></button>' +
      '<div class="game-select-title">' + game.icon + ' <span data-i18n="' + game.nameKey + '">' + game.nameText + '</span></div>' +
      '<a href="' + game.slug + '.html" class="secondary small game-compact-play" data-i18n="nav_play">Play</a>' +
      '</div>'
    );
  }

  function buildKidsCardHTML(game) {
    const play = game.kidsPlay || game.slug + ".html";
    const noRead = game.noRead === true;
    const mark = '<svg class="no-read-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 5.5c3.3-.9 6.3-.5 9 1.5v13c-2.7-2-5.7-2.4-9-1.5zM21 5.5c-3.3-.9-6.3-.5-9 1.5v13c2.7-2 5.7-2.4 9-1.5z"/><path d="M4 3l16 18"/></svg>';
    return (
      '<div class="game-select-item game-kids-card" data-slug="' + game.slug + '">' +
      '<button type="button" class="favorite-toggle" data-slug="' + game.slug + '"></button>' +
      '<a class="game-kids-play-link" href="' + play + '">' + game.icon + '<span class="game-kids-title" data-i18n="' + game.nameKey + '">' + game.nameText + '</span></a>' +
      (noRead ? '<span class="no-read-mark" title="' + (window.I18n ? I18n.t("card_no_read") : "Can be played without reading") + '" aria-label="' + (window.I18n ? I18n.t("card_no_read") : "Can be played without reading") + '">' + mark + '</span>' : '') +
      '</div>'
    );
  }

  // The children's games (`kids: true`) listed in the current language,
  // in catalog order.
  function kidsGames(list) {
    return list.filter((g) => g.kids === true && isListed(g));
  }

  // Sets each favorite-toggle button's glyph/state within `root` (a
  // container element or `document`) from the current Favorites list -
  // filled vs. outline star, no color needed, matching this site's
  // monochrome convention everywhere else.
  function updateFavoriteButtons(root) {
    const btns = root.querySelectorAll(".favorite-toggle");
    for (let i = 0; i < btns.length; i++) {
      const btn = btns[i];
      const slug = btn.getAttribute("data-slug");
      const fav = window.Favorites ? Favorites.isFavorite(slug) : false;
      btn.textContent = fav ? "★" : "☆";
      btn.classList.toggle("is-favorite", fav);
      btn.setAttribute("aria-pressed", fav ? "true" : "false");
      const key = fav ? "favorite_remove" : "favorite_add";
      btn.setAttribute("aria-label", window.I18n ? I18n.t(key) : key);
    }
  }

  // Translates every data-i18n element within `root` only, instead of
  // the whole document. Callers that rebuild a subtree from
  // GAMES_CATALOG (home-app.js, games-app.js) run on an I18n.onChange
  // listener themselves - calling the global I18n.apply() from inside
  // one would fire that same listener again, calling this function
  // again, calling I18n.apply() again... an infinite loop that only
  // stops once it blows the call stack, which is exactly what made
  // "sort by type" freeze the games page (caught silently by i18n.js's
  // own try/catch, but only after burning a huge number of stack
  // frames first). Scoping the translation to `root` sidesteps that
  // entirely: this never touches the rest of the document, so it never
  // re-triggers the very listener that called it.
  function translateInto(root) {
    if (!window.I18n) return;
    const lang = I18n.getLang();
    root.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = I18n.t(el.getAttribute("data-i18n"), lang);
    });
  }

  // Whether a game is listed in the current language (see hideInLangs in
  // games-catalog.js).
  function isListed(game) {
    const lang = window.I18n ? I18n.getLang() : "en";
    return !(game.hideInLangs && game.hideInLangs.indexOf(lang) !== -1);
  }

  // Newest first by `added` ("YYYY-MM-DDTHH:MM", or a date only for the
  // original collection). Games that came in the same commit (same
  // minute) keep the order in which they were entered: the later catalog
  // entry first. Returns 0 for games that only share a date, so callers
  // can add their own order (e.g. by name).
  function compareNewest(a, b) {
    const d = (b.added || "").localeCompare(a.added || "");
    if (d) return d;
    if ((a.added || "").length > 10 && typeof GAMES_CATALOG !== "undefined") return GAMES_CATALOG.indexOf(b) - GAMES_CATALOG.indexOf(a);
    return 0;
  }

  // The games for "New Games": published within `days` days before
  // `now`, newest first, at most `max` (GameCategories.NEW_MAX).
  function newGames(list, max, days, now) {
    const cutoff = (now === undefined ? Date.now() : now) - days * 24 * 60 * 60 * 1000;
    return list
      .filter((g) => isListed(g) && g.added && Date.parse(g.added.slice(0, 10) + "T00:00:00") >= cutoff)
      .sort(compareNewest)
      .slice(0, max);
  }

  return { buildGameCardHTML, buildCompactCardHTML, buildKidsCardHTML, kidsGames, updateFavoriteButtons, translateInto, isListed, compareNewest, newGames };
})();

// See favorites.js for why this explicit export is needed: a top-level
// `const` doesn't become a `window` property on its own.
window.GamesRender = GamesRender;
