/* rule-pictures.js: small black-and-white example pictures on the rules
   pages (task 289). Each <div data-rule-pic="name"> gets inline SVG; the
   sentence under it comes from i18n, the pictures hold no words. Boards,
   cards and houses are told apart by shape, never by colour alone. */
const RulePictures = (function () {
  const INK = "#141413";

  function svg(w, h, body) {
    return '<svg class="rule-pic" viewBox="0 0 ' + w + " " + h + '" width="' + w + '" height="' + h + '" aria-hidden="true" focusable="false" direction="ltr">' + body + "</svg>";
  }
  function line(x1, y1, x2, y2, width, extra) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + INK + '" stroke-width="' + width + '" stroke-linecap="round"' + (extra || "") + "/>";
  }
  function text(x, y, value, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="' + size + '" fill="' + INK + '">' + value + "</text>";
  }
  const next = svg(28, 20, '<path d="M2 10H22M16 3L24 10L16 17" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>');
  function mark(ok) {
    return svg(26, 26, ok ? '<path d="M4 14L10 21L22 5" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
      : line(5, 5, 21, 21, 4) + line(21, 5, 5, 21, 4));
  }
  function pair(a, b) { return '<span class="rule-pic-pair">' + a + next + b + "</span>"; }
  function group(inner) { return '<span class="rule-pic-pair">' + inner + "</span>"; }

  // ---- Tafl board cut-out, drawn like the Tablut board -------------------
  // rows: "A" attacker (filled disc), "D" defender (ring), "K" king,
  // "." empty, "#" empty corner or throne (hatched).
  // move: [[row, col], [row, col]] as an arrow; gone: [row, col] crossed out.
  const CELL = 28;
  function board(rows, move, gone) {
    const h = rows.length, w = rows[0].length, mid = (i) => i * CELL + CELL / 2 + 2;
    let b = "";
    rows.forEach(function (row, r) {
      for (let c = 0; c < w; c++) {
        const x = c * CELL + 2, y = r * CELL + 2, ch = row[c];
        b += '<rect x="' + x + '" y="' + y + '" width="' + CELL + '" height="' + CELL + '" fill="#fff" stroke="' + INK + '" stroke-width="1"/>';
        if (ch === "#") for (let k = 7; k < CELL * 2; k += 7) b += line(x + Math.max(0, k - CELL), y + Math.min(k, CELL), x + Math.min(k, CELL), y + Math.max(0, k - CELL), 1);
        if (ch === "A") b += '<circle cx="' + mid(c) + '" cy="' + mid(r) + '" r="10" fill="' + INK + '"/>';
        if (ch === "D" || ch === "K") b += '<circle cx="' + mid(c) + '" cy="' + mid(r) + '" r="10" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>';
        if (ch === "K") b += '<path transform="translate(' + (mid(c) - 7) + " " + (mid(r) - 6) + ')" d="M0 11V3L3.5 6L7 0L10.5 6L14 3V11Z" fill="' + INK + '"/>';
      }
    });
    if (move) {
      const from = move[0], to = move[1];
      const x1 = mid(from[1]), y1 = mid(from[0]), x2 = mid(to[1]), y2 = mid(to[0]);
      const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
      const ex = x2 - ux * 3, ey = y2 - uy * 3;
      b += line(x1 + ux * 12, y1 + uy * 12, ex, ey, 3, ' stroke-dasharray="5 4"');
      b += '<path d="M' + ex + " " + ey + "L" + (ex - ux * 8 - uy * 6) + " " + (ey - uy * 8 + ux * 6) + "L" + (ex - ux * 8 + uy * 6) + " " + (ey - uy * 8 - ux * 6) + 'Z" fill="' + INK + '"/>';
    }
    if (gone) {
      const x = mid(gone[1]), y = mid(gone[0]);
      b += line(x - 9, y - 9, x + 9, y + 9, 3.5) + line(x + 9, y - 9, x - 9, y + 9, 3.5);
    }
    return svg(w * CELL + 4, h * CELL + 4, b);
  }

  // A square grid for any board: draw(ch, x, y, c, r, col) fills a cell.
  // opts: size, thick(r, c) -> area id for thick area borders, dashed.
  function grid(rows, draw, opts) {
    const o = opts || {}, c = o.size || CELL, h = rows.length, w = rows[0].length;
    let b = "";
    for (let r = 0; r < h; r++) for (let k = 0; k < w; k++) {
      const x = k * c + 3, y = r * c + 3;
      b += '<rect x="' + x + '" y="' + y + '" width="' + c + '" height="' + c + '" fill="#fff" stroke="' + INK + '" stroke-width="1"/>';
      b += draw(rows[r][k], x, y, c, r, k);
    }
    if (o.areas) {
      const id = (r, k) => (r < 0 || k < 0 || r >= h || k >= w) ? null : o.areas[r][k];
      const extra = o.dashed ? ' stroke-dasharray="4 3"' : "", width = o.dashed ? 2 : 3.5;
      for (let r = 0; r <= h; r++) for (let k = 0; k < w; k++) if (id(r - 1, k) !== id(r, k)) b += line(k * c + 3, r * c + 3, (k + 1) * c + 3, r * c + 3, width, extra);
      for (let r = 0; r < h; r++) for (let k = 0; k <= w; k++) if (id(r, k - 1) !== id(r, k)) b += line(k * c + 3, r * c + 3, k * c + 3, (r + 1) * c + 3, width, extra);
    }
    return svg(w * c + 6, h * c + 6, b);
  }
  // A board of points on lines. rows: "w" ring, "b" disc, "T" tiger
  // (triangle), "g" goat (ring), "x" a point the piece can reach, "." empty.
  // o: at = [row, col] of the cut-out (diagonals run through even points),
  // diag (the board has diagonals), arrow = [[r, c], [r, c]], gone = [[r, c]].
  function points(rows, o) {
    const p = o || {}, C = 34, h = rows.length, w = rows[0].length, at = p.at || [0, 0];
    const mid = (i) => i * C + 16;
    let b = "";
    for (let r = 0; r < h; r++) b += line(mid(0), mid(r), mid(w - 1), mid(r), 1.2);
    for (let c = 0; c < w; c++) b += line(mid(c), mid(0), mid(c), mid(h - 1), 1.2);
    if (p.diag) for (let r = 0; r < h - 1; r++) for (let c = 0; c < w - 1; c++) {
      if ((r + c + at[0] + at[1]) % 2 === 0) b += line(mid(c), mid(r), mid(c + 1), mid(r + 1), 1.2);
      else b += line(mid(c + 1), mid(r), mid(c), mid(r + 1), 1.2);
    }
    rows.forEach((row, r) => row.split("").forEach((ch, c) => {
      const x = mid(c), y = mid(r);
      if (ch === "x") b += disc(x, y, 4, true);
      if (ch === "w" || ch === "g" || ch === "b") b += disc(x, y, 11, ch === "b");
      if (ch === "T") b += '<path d="M' + x + " " + (y - 13) + "L" + (x + 13) + " " + (y + 10) + "H" + (x - 13) + 'Z" fill="' + INK + '"/>';
    }));
    if (p.arrow) {
      const [a, z] = p.arrow, x1 = mid(a[1]), y1 = mid(a[0]), x2 = mid(z[1]), y2 = mid(z[0]), len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
      b += arrow(x1 + ux * 13, y1 + uy * 13, x2, y2);
    }
    (p.gone || []).forEach((g) => { b += cross(mid(g[1]), mid(g[0]), 6); });
    return svg((w - 1) * C + 32, (h - 1) * C + 32, b);
  }
  // Puts a finished <svg ...> drawing (a game's own piece) into a cell.
  function nest(markup, x, y, size) { return markup.replace(/<svg[^>]*?viewBox="([^"]*)"/, (m, box) => m.replace("<svg", '<svg x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '"')); }
  function disc(x, y, r, black, width) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (black ? INK : "#fff") + '" stroke="' + INK + '" stroke-width="' + (width || 2.5) + '"/>'; }
  function cross(x, y, r) { return line(x - r, y - r, x + r, y + r, 3) + line(x + r, y - r, x - r, y + r, 3); }
  function arrow(x1, y1, x2, y2) {
    const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
    return line(x1, y1, x2, y2, 3) + '<path d="M' + x2 + " " + y2 + "L" + (x2 - ux * 8 - uy * 6) + " " + (y2 - uy * 8 + ux * 6) + "L" + (x2 - ux * 8 + uy * 6) + " " + (y2 - uy * 8 - ux * 6) + 'Z" fill="' + INK + '"/>';
  }
  const times = (t) => '<span class="rule-pic-times">' + t + "</span>";
  // The positions, also checked against TablutCore by tests/rule-pictures.js.
  // at: where the cut-out sits on the 9 x 9 board.
  const TABLUT = {
    capture: { at: [1, 2], before: ["...A.", ".AD..", "....."], move: [[0, 3], [1, 3]], player: "attacker", after: [".....", ".A.A.", "....."], gone: [1, 2] },
    safe: { at: [1, 2], before: ["..D..", ".A.A.", "....."], move: [[0, 2], [1, 2]], player: "defender", after: [".....", ".ADA.", "....."] },
    escape: { at: [0, 0], before: ["#..K", "....", "...."], move: [[0, 3], [0, 0]], player: "defender", after: ["K...", "....", "...."] },
    surround: { at: [1, 1], before: [".A..", "AK.A", ".A.."], move: [[1, 3], [1, 2]], player: "attacker", after: [".A..", "AKA.", ".A.."] }
  };
  function taflStep(p) {
    return pair(board(p.before, p.move), board(p.after, null, p.gone));
  }

  // ---- Rommé: cards ------------------------------------------------------
  const ROMME = {
    set: ["7♠", "7♥", "7♦"], run: ["5♥", "6♥", "7♥", "8♥"], twice: ["7♠", "7♠", "7♥"],
    first: [["J♠", "Q♠", "K♠"], ["4♦", "4♣", "4♥"]], short: [["J♠", "Q♠", "K♠"]],
    all: [["9♣", "9♦", "9♥"], ["4♠", "5♠", "6♠"]], last: "K♦"
  };
  // Rummy cards look exactly as on the game's table: the same markup, classes
  // and letters (German B D K) from card-faces.js.
  function tile(name) {
    const face = {};
    CardFaces.renderTall(face, { rank: { A: 1, J: 11, Q: 12, K: 13 }[name.slice(0, -1)] || Number(name.slice(0, -1)), suit: { "♠": "S", "♥": "H", "♦": "D", "♣": "C" }[name.slice(-1)] });
    return '<span class="pc-card pc-card-small">' + face.innerHTML + "</span>";
  }
  // Above and below, without an arrow: the caption says what is where.
  const stack = (...parts) => '<span class="rule-pic-stack">' + parts.flat().join("") + "</span>";
  const cards = (names) => names.map(tile).join("");
  // A French card name ("J♠") as the games' card object.
  function french(name) {
    return { rank: { A: 14, J: 11, Q: 12, K: 13 }[name.slice(0, -1)] || Number(name.slice(0, -1)), suit: { "♠": "S", "♥": "H", "♦": "D", "♣": "C" }[name.slice(-1)] };
  }
  // A German-suited card, as on the Schafkopf table: [rank, suit].
  function gtile(c) {
    const face = {};
    GermanCards.renderTall(face, { rank: c[0], suit: c[1] });
    return '<span class="pc-card pc-card-small">' + face.innerHTML + "</span>";
  }
  // A group lying on the table, framed as in the game.
  const laid = (names) => '<span class="concan-meld romme-meld">' + cards(names) + "</span>";
  const hand = (names) => '<span class="rule-pic-hand">' + cards(names) + "</span>";
  const discard = (name) => '<span class="rule-pic-discard">' + tile(name) +
    '<span data-i18n="rule_sum_discard">' + (typeof I18n !== "undefined" ? I18n.t("rule_sum_discard") : "Discard pile") + "</span></span>";

  // ---- Skyscrapers: houses seen from the side ----------------------------
  const ROW = [3, 1, 4, 2];
  const SOLVED = [[3, 1, 4, 2], [1, 4, 2, 3], [4, 2, 3, 1], [2, 3, 1, 4]];
  function visible(line_) { let top = 0; return line_.map(function (v) { const seen = v > top; top = Math.max(top, v); return seen; }); }
  // Visible houses are black, hidden ones only a dashed outline.
  function houses(row) {
    const seen = visible(row);
    let b = text(14, 92, String(seen.filter(Boolean).length), 22) + '<path d="M28 84H44M38 78L45 84L38 90" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    row.forEach(function (v, i) {
      const x = 56 + i * 40, height = v * 18;
      b += '<rect x="' + x + '" y="' + (98 - height) + '" width="30" height="' + height + '" fill="' + (seen[i] ? INK : "#fff") + '" stroke="' + INK + '" stroke-width="2"' + (seen[i] ? "" : ' stroke-dasharray="4 3"') + "/>";
      b += text(x + 15, 118, String(v), 16);
    });
    b += line(50, 99, 214, 99, 2);
    return svg(218, 124, b);
  }
  // A grid with numbers around it. clues: { top, bottom, left, right }.
  function city(grid, clues, size) {
    const n = grid[0].length, rows = grid.length, c = size || 30, o = 26;
    const top = clues.top ? o : 2, right = clues.right ? o : 4, bottom = clues.bottom ? o : 2;
    let b = "";
    grid.forEach(function (row, r) {
      row.forEach(function (v, k) {
        b += '<rect x="' + (o + k * c) + '" y="' + (top + r * c) + '" width="' + c + '" height="' + c + '" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>';
        if (v) b += text(o + k * c + c / 2, top + r * c + c * 0.68, String(v), Math.round(c * 0.55));
      });
    });
    const mid = (i) => o + i * c + c / 2, down = (i) => top + i * c + c / 2;
    (clues.top || []).forEach((v, i) => { if (v) b += text(mid(i), 18, String(v), 15); });
    (clues.bottom || []).forEach((v, i) => { if (v) b += text(mid(i), top + rows * c + 18, String(v), 15); });
    (clues.left || []).forEach((v, i) => { if (v) b += text(12, down(i) + 5, String(v), 15); });
    (clues.right || []).forEach((v, i) => { if (v) b += text(o + n * c + 14, down(i) + 5, String(v), 15); });
    return svg(o + n * c + right, top + rows * c + bottom, b);
  }
  function cluesOf(grid) {
    const n = grid.length, count = (l) => visible(l).filter(Boolean).length;
    const cols = grid[0].map((_, c) => grid.map((r) => r[c]));
    return {
      top: cols.map(count), bottom: cols.map((l) => count(l.slice().reverse())),
      left: grid.map(count), right: grid.map((l) => count(l.slice().reverse()))
    };
  }

  const PICTURES = {
    "tablut-capture": () => taflStep(TABLUT.capture),
    "tablut-safe": () => group(taflStep(TABLUT.safe) + mark(true)),
    "tablut-escape": () => taflStep(TABLUT.escape),
    "tablut-surround": () => taflStep(TABLUT.surround),
    "romme-melds": () => group(laid(ROMME.set) + mark(true)) + group(laid(ROMME.run) + mark(true)) + group(laid(ROMME.twice) + mark(false)),
    "romme-first": () => group(ROMME.first.map(laid).join("") + text_("42", true)) + group(ROMME.short.map(laid).join("") + text_("30", false)),
    // Above: the hand. Below: the groups on the table and the last card discarded.
    "romme-all": () => stack(hand([ROMME.all[1][1], ROMME.all[0][0], ROMME.last, ROMME.all[1][0], ROMME.all[0][2], ROMME.all[1][2], ROMME.all[0][1]]),
      group(ROMME.all.map(laid).join("") + discard(ROMME.last) + '<span class="rule-pic-times">×2</span>')),
    "skyscrapers-view": () => houses(ROW),
    "skyscrapers-solved": () => city(SOLVED, cluesOf(SOLVED)),
    "skyscrapers-step": () => pair(city([[0, 0, 0, 0]], { left: [1] }), city([[4, 0, 0, 0]], { left: [1] })) +
      pair(city([[0, 0, 0, 0]], { left: [4] }), city([[1, 2, 3, 4]], { left: [4] }))
  };
  function text_(points, ok) { return '<span class="rule-pic-points"><span class="rule-pic-times">' + points + "</span>" + mark(ok) + "</span>"; }

  function fill() {
    document.querySelectorAll("[data-rule-pic]").forEach(function (el) {
      const make = PICTURES[el.getAttribute("data-rule-pic")];
      if (make) el.innerHTML = make();
    });
  }
  if (typeof document !== "undefined") document.addEventListener("DOMContentLoaded", fill);

  // The kit for the games in rule-pics/<slug>.js.
  return { TABLUT: TABLUT, ROMME: ROMME, ROW: ROW, SOLVED: SOLVED, PICTURES: PICTURES,
    INK: INK, points: points, svg: svg, grid: grid, nest: nest, disc: disc, cross: cross, arrow: arrow, times: times, gtile: gtile, french: french, stack: stack, line: line, text: text, pair: pair, group: group, mark: mark, board: board, tile: tile, cards: cards, next: next };
})();
if (typeof module !== "undefined") module.exports = RulePictures;
