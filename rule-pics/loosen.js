/* Loosen: the free ring, a turn, taking a ring out (task 289). Positions are checked by tests/rule-pictures.js. */
(function (K) {
  const LOOSEN = {"cells": [[0, 0], [1, 0]], "gaps": [0, 1], "turned": [3, 2]};
  K.LOOSEN = LOOSEN;
  const R = 40, D = R * Math.SQRT2, ANGLE = [-45, 45, 135, 225], P = R + 12;
  function arc(cx, cy, a, b) {
    const x = (d) => (cx + R * Math.cos((d * Math.PI) / 180)).toFixed(1), y = (d) => (cy + R * Math.sin((d * Math.PI) / 180)).toFixed(1);
    return "M" + x(a) + " " + y(a) + "A" + R + " " + R + " 0 " + (b - a > 180 ? 1 : 0) + " 1 " + x(b) + " " + y(b);
  }
  const path = (d, width, color) => '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round"/>';
  // Two hooked rings side by side, drawn like the game's board.
  function rings(gaps, present) {
    let under = "", over = "";
    gaps.forEach((gap, i) => {
      if (!present[i]) return;
      const cx = P + i * D, g = ANGLE[gap];
      under += path(arc(cx, P, g + 28, g + 332), 7, K.INK);
      under += K.text(cx, P + 7, String(i + 1), 20);
      if (!present[1 - i]) return;
      const top = i === 0 ? ANGLE[1] : ANGLE[3];
      if (Math.abs((((top - g) % 360) + 540) % 360 - 180) < 41) return;
      const d = arc(cx, P, top - 13, top + 13);
      over += path(d, 22, "#fff") + path(d, 7, K.INK);
    });
    return K.svg(Math.round(2 * P + D), 2 * P, under + over);
  }
  K.PICTURES["loosen-free"] = () => rings(LOOSEN.gaps, [1, 1]);
  K.PICTURES["loosen-turn"] = () => K.stack(rings(LOOSEN.gaps, [1, 1]), rings(LOOSEN.turned, [1, 1]));
  K.PICTURES["loosen-out"] = () => K.stack(rings(LOOSEN.gaps, [1, 1]), rings(LOOSEN.gaps, [0, 1]));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
