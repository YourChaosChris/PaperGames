// xiangqi-pieces.js
// Symbol-style Xiangqi piece drawings (inline SVG) for xiangqi-app.js.
//
// Own drawings made for PaperGames (task 244, December 2026), under the
// same license as the rest of PaperGames (LICENSE). They replace earlier
// third-party line art, so the app can also be distributed through app
// stores.
//
// One consistent pictorial set for all seven piece types: crown (General),
// official's hat (Advisor), elephant head (Elephant), horse head (Horse),
// cart (Chariot), cannon on a wheel (Cannon), spear and shield (Soldier).
// Every drawing uses currentColor, so the same SVG shows black ink on the
// light Red disc and light ink on the dark Black disc (.xq-piece-red /
// .xq-piece-black set `color`). Thick strokes and solid shapes only: no
// grey, readable on E-Ink at 360 px.

const XQ_SVG_OPEN = '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">';

const XQ_SYMBOL_PARTS = {
  // Crown: three points, a band and a jewel.
  G: '<path d="M18 70 L13 30 L34 48 L50 18 L66 48 L87 30 L82 70 Z"/><path d="M18 84 H82"/><circle cx="50" cy="58" r="5" fill="currentColor" stroke="none"/>',
  // Official's hat: dome, brim with two side wings, knob on top.
  A: '<path d="M28 62 Q28 30 50 30 Q72 30 72 62 Z"/><path d="M12 72 H88"/><path d="M12 72 L8 56 M88 72 L92 56"/><circle cx="50" cy="18" r="6" fill="currentColor" stroke="none"/><path d="M30 84 H70"/>',
  // Elephant head from the front: two ears, head, trunk curling right, tusks.
  E: '<ellipse cx="24" cy="40" rx="13" ry="17"/><ellipse cx="76" cy="40" rx="13" ry="17"/><path d="M36 30 Q50 16 64 30 Q66 46 58 56 L58 74 Q58 86 70 82"/><path d="M36 30 Q34 46 42 56 L42 70"/><path d="M40 60 L30 70 M60 60 L70 70" stroke-width="5"/><circle cx="43" cy="38" r="3.5" fill="currentColor" stroke="none"/><circle cx="57" cy="38" r="3.5" fill="currentColor" stroke="none"/>',
  // Horse head in profile, facing left, with a mane line.
  H: '<path d="M36 86 L40 62 Q30 60 20 54 Q16 50 20 44 L34 30 L38 16 L46 26 Q66 26 74 46 Q80 64 74 86 Z"/><path d="M50 30 Q64 40 66 58" stroke-width="5"/><circle cx="34" cy="38" r="4" fill="currentColor" stroke="none"/>',
  // Cart from the side: box on a platform, two wheels with hubs, shaft.
  R: '<path d="M20 30 H62 V56 H20 Z"/><path d="M12 56 H74 L90 44"/><circle cx="30" cy="72" r="12"/><circle cx="62" cy="72" r="12"/><circle cx="30" cy="72" r="3" fill="currentColor" stroke="none"/><circle cx="62" cy="72" r="3" fill="currentColor" stroke="none"/>',
  // Cannon: thick barrel pointing up-right, muzzle ring, one big wheel.
  C: '<path d="M22 66 L76 30" stroke-width="15"/><circle cx="80" cy="27" r="7"/><circle cx="40" cy="68" r="17"/><circle cx="40" cy="68" r="4" fill="currentColor" stroke="none"/><path d="M14 88 H72"/>',
  // Soldier: spear on the right, shield with a centre line on the left.
  P: '<path d="M76 24 V90"/><path d="M68 28 L76 10 L84 28 Z" fill="currentColor"/><path d="M16 36 H58 V58 Q58 78 37 88 Q16 78 16 58 Z"/><path d="M37 42 V80" stroke-width="5"/>'
};

const XQ_SYMBOL_SVG = { r: {}, b: {} };
Object.keys(XQ_SYMBOL_PARTS).forEach(function (type) {
  const svg = XQ_SVG_OPEN + XQ_SYMBOL_PARTS[type] + "</svg>";
  XQ_SYMBOL_SVG.r[type] = svg;
  XQ_SYMBOL_SVG.b[type] = svg;
});
if (typeof module !== "undefined") module.exports = XQ_SYMBOL_SVG;
