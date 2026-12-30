/* howto.js: the shared picture explanation "How does it work?" of the
   simple games. A game calls Howto.init({ slug, steps: [{ pics, key }] })
   with four steps; each step is a row of pictures (inline SVG, black on
   white) and one short sentence. The panel opens by itself until the first
   game on this device (the guides with their sentences in the step start
   closed); a button above it shows or hides it again. No
   animation, no sound, no time limit. */
const Howto = (function () {
  const INK = "#141413";

  function text(key) {
    return window.I18n && I18n.t ? I18n.t(key) : key;
  }

  function svg(w, h, body) {
    return '<svg class="howto-svg" viewBox="0 0 ' + w + " " + h + '" width="' + w + '" height="' + h + '" aria-hidden="true" focusable="false">' + body + "</svg>";
  }

  var PIPS = {
    1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]],
    4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]],
    6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]]
  };

  // A die with 1 to 6 pips; size in pixels.
  function die(value, size) {
    const s = size || 48;
    let b = '<rect x="3" y="3" width="94" height="94" rx="14" fill="#fff" stroke="' + INK + '" stroke-width="6"/>';
    (PIPS[value] || []).forEach(function (p) {
      b += '<circle cx="' + (26 + p[0] * 24) + '" cy="' + (26 + p[1] * 24) + '" r="9" fill="' + INK + '"/>';
    });
    return '<svg class="howto-svg" viewBox="0 0 100 100" width="' + s + '" height="' + s + '" aria-hidden="true" focusable="false">' + b + "</svg>";
  }

  function arrow() {
    return svg(30, 20, '<path d="M2 10H24M17 3L25 10L17 17" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>');
  }

  // A plain sign between pictures, such as "+" or "=".
  function sign(ch) {
    return '<span class="howto-sign">' + ch + "</span>";
  }

  // A numbered box. state: "" (open), "shut" (struck out with a cross),
  // "peg" (black disc) or "mark" (ticked).
  function tile(label, state, size) {
    const s = size || 40;
    let b = '<rect x="2" y="2" width="36" height="36" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
    if (state === "peg") b += '<circle cx="20" cy="20" r="11" fill="' + INK + '"/>';
    else if (state === "shut") b += '<path d="M8 8L32 32M32 8L8 32" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>';
    else if (state === "mark") b += '<path d="M9 21L17 29L32 10" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    if (label !== "" && label !== undefined && state !== "peg") b += '<text x="20" y="' + (state ? 36 : 27) + '" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="' + (state ? 11 : 18) + '" fill="' + INK + '">' + label + "</text>";
    return '<svg class="howto-svg" viewBox="0 0 40 40" width="' + s + '" height="' + s + '" aria-hidden="true" focusable="false">' + b + "</svg>";
  }

  // A step has either a translation key or its own sentences per language (t).
  function sentence(step) {
    if (!step.t) return text(step.key);
    const lang = window.I18n && I18n.getLang ? I18n.getLang() : "en";
    return step.t[lang] || step.t.en;
  }

  // A playing card such as "10♥"; "" is a face-down card. Black suits are
  // filled, red ones drawn as an outline.
  function card(name) {
    const rank = name.slice(0, -1), suit = name.slice(-1);
    let b = '<rect x="1.5" y="1.5" width="31" height="43" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';
    if (!name) b += '<path d="M7 7L27 39M27 7L7 39" stroke="' + INK + '" stroke-width="1.5"/>';
    else {
      const red = suit === "♥" || suit === "♦";
      const letter = /^[AJQK]$/.test(rank) ? ' data-rank="' + rank + '"' : "";
      b += '<text x="5" y="15" font-family="sans-serif" font-size="12" font-weight="700" fill="' + INK + '"' + letter + ">" + rank + "</text>" +
        '<text x="17" y="36" text-anchor="middle" font-size="19" fill="' + (red ? "#fff" : INK) + '"' + (red ? ' stroke="' + INK + '" stroke-width="1.2"' : "") + ">" + suit + "\uFE0E</text>";
    }
    return '<svg class="howto-svg" viewBox="0 0 34 46" width="34" height="46" aria-hidden="true" focusable="false">' + b + "</svg>";
  }

  function row(pics, line) {
    return '<li class="howto-item"><span class="howto-pics" aria-hidden="true">' + pics + '</span><span class="howto-text">' + line + "</span></li>";
  }

  function listHtml(steps) {
    let h = '<ol class="howto-list">';
    steps.forEach(function (s) { h += row(typeof s.pics === "function" ? s.pics() : s.pics, sentence(s)); });
    return h + "</ol>";
  }

  function init(opts) {
    const container = document.getElementById("board-container");
    if (!container || document.querySelector(".howto-bar")) return;
    const keys = opts.keys || { title: "howto_title", show: "howto_show", hide: "howto_hide" };
    const seenKey = opts.seenKey || "papergames_howto_seen_" + opts.slug;
    const bar = document.createElement("div");
    bar.className = "howto-bar";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "secondary small howto-toggle";
    btn.id = "howto-toggle";
    bar.appendChild(btn);
    const panel = document.createElement("div");
    panel.className = "howto";
    panel.id = "howto";
    panel.howtoSteps = opts.steps; // read by tests/howto-files.js
    if (opts.steps[0] && opts.steps[0].t) panel.classList.add("howto-fit");
    panel.innerHTML = '<h2 class="howto-title"></h2><div class="howto-body"></div>';
    container.insertBefore(panel, container.firstChild);
    // In the line of the hint, at its end; without one, above the board.
    const info = document.getElementById("board-info");
    if (info) {
      const line = document.createElement("div");
      line.className = "hint-line";
      info.parentNode.insertBefore(line, info);
      line.appendChild(info);
      line.appendChild(bar);
    } else container.insertBefore(bar, container.firstChild);

    function seen() {
      try { return !!(window.localStorage && window.localStorage.getItem(seenKey)); } catch (e) { return false; }
    }
    function mark() {
      try { if (window.localStorage) window.localStorage.setItem(seenKey, "1"); } catch (e) { /* it just opens again next time */ }
    }
    function show(on) {
      panel.classList.toggle("hidden", !on);
      if (on) fill(); // a closed panel is not built (start-up time on slow devices)
      btn.setAttribute("data-i18n", on ? keys.hide : keys.show);
      btn.textContent = text(on ? keys.hide : keys.show);
    }
    function fill() {
      panel.querySelector(".howto-title").textContent = text(keys.title);
      panel.querySelector(".howto-body").innerHTML = listHtml(opts.steps);
      // The letters of the game's own cards (German B D K), where the page has them.
      if (typeof CardFaces !== "undefined") panel.querySelectorAll("text[data-rank]").forEach(function (el) {
        const rank = { A: 1, J: 11, Q: 12, K: 13 }[el.getAttribute("data-rank")];
        el.textContent = CardFaces.label({ rank: rank, suit: "S" }).slice(0, -1);
      });
    }
    function render() {
      show(!panel.classList.contains("hidden"));
    }
    btn.addEventListener("click", function () {
      show(panel.classList.contains("hidden"));
    });
    // The first roll (or draw) on this device hides the explanation.
    const handle = { show: show, markSeen: function () { mark(); show(false); }, render: render };
    const done = function () { if (!seen()) handle.markSeen(); };
    (opts.actions || []).forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", done);
    });
    // Without a list of controls, the first tap below the explanation hides it.
    if (!opts.actions) container.addEventListener("click", function (e) {
      if (!bar.contains(e.target) && !panel.contains(e.target) && e.target.closest("button, [id$='-board'] *")) done();
    });
    // The guides of task 280 (sentences in the step, `t`) start closed, so that
    // the board stays on the first screen; the button opens them.
    show(!seen() && !(opts.steps[0] && opts.steps[0].t));
    if (window.I18n && typeof I18n.onChange === "function") I18n.onChange(render);
    return handle;
  }

  // A small framed box around a picture (a card).
  function box(inner) {
    return '<span class="howto-card">' + inner + "</span>";
  }

  // A ladder leading up (an arrow at the top shows the way).
  function ladder() {
    return svg(30, 44, '<path d="M8 42V10M22 42V10M8 36H22M8 28H22M8 20H22" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M9 8L15 2L21 8" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>');
  }

  // A snake leading down: black head at the top, the tail ends in an
  // arrow at the bottom.
  function snake() {
    return svg(30, 44, '<path d="M15 8C25 12 5 18 15 23C25 28 5 32 15 37" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<circle cx="15" cy="7" r="5" fill="' + INK + '"/><path d="M10 37L15 43L20 37" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>');
  }

  // A small board of cells. rows: strings, one character per cell ("." =
  // empty, any other character is written in the cell); lines: lists of
  // [row, col] cells joined by a thick line through their centres.
  // Characters a grid draws as a shape (in a 20 x 20 cell) instead of a letter in a circle.
  const SHAPES = {
    "●": '<circle cx="10" cy="10" r="6" fill="#141413"/>',
    "○": '<circle cx="10" cy="10" r="5" fill="none" stroke="#141413" stroke-width="2"/>',
    "▲": '<path d="M10 3L17 16H3Z" fill="#141413"/>',
    "■": '<rect x="4" y="4" width="12" height="12" fill="#141413"/>',
    "★": '<path d="M10 2l2.4 5.3 5.6.6-4.2 3.9 1.2 5.7-5-3-5 3 1.2-5.7L2 7.9l5.6-.6Z" fill="#141413"/>',
    "█": '<rect width="20" height="20" fill="#141413"/>',
    "▣": '<rect x="3" y="3" width="14" height="14" fill="none" stroke="#141413" stroke-width="2"/><rect x="7" y="7" width="6" height="6" fill="#141413"/>'
  };

  function grid(rows, lines, cellSize) {
    const c = cellSize || 26;
    const h = rows.length, w = rows[0].length;
    let b = "";
    for (let r = 0; r < h; r++) {
      for (let k = 0; k < w; k++) {
        b += '<rect x="' + (k * c + 1.5) + '" y="' + (r * c + 1.5) + '" width="' + c + '" height="' + c + '" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>';
      }
    }
    (lines || []).forEach(function (cells) {
      const pts = cells.map(function (p) { return (p[1] * c + c / 2 + 1.5) + "," + (p[0] * c + c / 2 + 1.5); }).join(" ");
      b += '<polyline points="' + pts + '" fill="none" stroke="' + INK + '" stroke-width="' + Math.round(c / 4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
    });
    for (let r = 0; r < h; r++) {
      for (let k = 0; k < w; k++) {
        const ch = rows[r][k];
        if (ch === ".") continue;
        if ("♔♕♖♗♘♙♚♛♜♝♞♟".indexOf(ch) !== -1) { b += '<text x="' + (k * c + c / 2 + 1.5) + '" y="' + (r * c + c * 0.82 + 1.5) + '" text-anchor="middle" font-size="' + Math.round(c * 0.9) + '" fill="' + INK + '">' + ch + "\uFE0E</text>"; continue; }
        if (SHAPES[ch]) { b += '<g transform="translate(' + (k * c + 1.5) + " " + (r * c + 1.5) + ") scale(" + (c / 20) + ')">' + SHAPES[ch] + "</g>"; continue; }
        b += '<circle cx="' + (k * c + c / 2 + 1.5) + '" cy="' + (r * c + c / 2 + 1.5) + '" r="' + (c * 0.36) + '" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' +
          '<text x="' + (k * c + c / 2 + 1.5) + '" y="' + (r * c + c / 2 + 1.5 + c * 0.2) + '" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="' + Math.round(c * 0.5) + '" fill="' + INK + '">' + ch + "</text>";
      }
    }
    return svg(w * c + 3, h * c + 3, b);
  }

  return { init: init, die: die, arrow: arrow, sign: sign, tile: tile, box: box, ladder: ladder, snake: snake, grid: grid, card: card };
})();
