// animalchess-icons.js
// The eight animals of Animal Chess: simple line drawings made for
// PaperGames, black on white for White's pieces and white on black for
// Black's. Each animal is told apart by its outline; lion and elephant are
// the drawings of "Zoo Toss" (zoowurf-icons.js).
// viewBox 0 0 60 60. Needs ZooIcons.

const AnimalChessIcons = (function () {
  const K = "#141413";
  const Zoo = typeof ZooIcons !== "undefined" ? ZooIcons : require("./zoowurf-icons.js");
  const S = 'stroke="' + K + '" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"';
  const W = 'fill="#fff" ' + S;
  const B = 'fill="' + K + '" ' + S;
  const L = 'fill="none" ' + S;
  const dot = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + K + '"/>';

  const PICS = {
    // Rat: seen from the side, pointed snout, round ear, very long tail.
    rat:
      '<g transform="translate(1 -7)">' +
      '<path d="M20 44C6 49 1 36 8 26C11 21 17 23 14 27" ' + L + ' stroke-width="3.4"/>' +
      '<path d="M16 46C14 30 26 22 37 27C43 29 50 34 56 40C52 45 46 46 40 46Z" ' + W + '/>' +
      '<circle cx="35" cy="23" r="8" ' + W + '/><circle cx="35" cy="23" r="3.2" fill="' + K + '"/>' +
      dot(45, 35, 2.6) + dot(55, 40, 2.8) +
      '<path d="M22 46L20 53H27M37 46L37 53H44" ' + L + '/></g>',
    // Cat: two high pointed ears, long whiskers.
    cat:
      '<path d="M13 30L11 6L25 17C28 16 32 16 35 17L49 6L47 30C49 45 40 53 30 53C20 53 11 45 13 30Z" ' + W + '/>' +
      '<path d="M16 13L21 18M44 13L39 18" ' + L + '/>' +
      '<ellipse cx="22" cy="30" rx="3" ry="4.5" fill="' + K + '"/><ellipse cx="38" cy="30" rx="3" ry="4.5" fill="' + K + '"/>' +
      '<path d="M27 38H33L30 41.5Z" ' + B + ' stroke-width="1.6"/>' +
      '<path d="M30 41.5C30 45 26 46 24 44M30 41.5C30 45 34 46 36 44" ' + L + ' stroke-width="2"/>' +
      '<path d="M18 38L2 35M18 42L3 45M42 38L58 35M42 42L57 45" ' + L + ' stroke-width="2"/>',
    // Dog: long black ears hanging down at both sides, big nose, tongue.
    dog:
      '<path d="M18 14C20 8 40 8 42 14C47 22 46 36 41 44C38 49 22 49 19 44C14 36 13 22 18 14Z" ' + W + '/>' +
      '<path d="M18 12C6 10 2 26 5 40C8 47 15 44 17 34Z M42 12C54 10 58 26 55 40C52 47 45 44 43 34Z" ' + B + '/>' +
      dot(24, 24, 2.6) + dot(36, 24, 2.6) +
      '<ellipse cx="30" cy="34" rx="6" ry="4.5" ' + B + '/>' +
      '<path d="M30 38V42M24 42C27 44 33 44 36 42" ' + L + ' stroke-width="2"/>' +
      '<path d="M27 46C27 56 33 56 33 46" ' + W + ' stroke-width="2.2"/>',
    // Wolf: tall pointed ears, shaggy cheeks, a long narrow muzzle and a
    // black forehead.
    wolf:
      '<path d="M9 3L23 17H37L51 3L48 24L57 34L47 36L52 44L40 45L35 57H25L20 45L8 44L13 36L3 34L12 24Z" ' + W + '/>' +
      '<path d="M22 17H38L34 26L32 38H28L26 26Z" ' + B + ' stroke-width="1.4"/>' +
      '<path d="M17 27L25 31M43 27L35 31" ' + L + ' stroke-width="4.2"/>' +
      '<path d="M24 50H36L30 57Z" ' + B + '/>',
    // Leopard: small round ears, a head full of spots.
    leopard:
      '<circle cx="14" cy="15" r="8" ' + W + '/><circle cx="46" cy="15" r="8" ' + W + '/>' +
      '<circle cx="30" cy="32" r="22" ' + W + '/>' +
      dot(22, 28, 3) + dot(38, 28, 3) +
      '<path d="M26 37H34L30 41Z" ' + B + ' stroke-width="1.6"/>' +
      '<path d="M30 41C30 45 26 46 24 44M30 41C30 45 34 46 36 44" ' + L + ' stroke-width="2"/>' +
      dot(30, 15, 3) + dot(21, 18, 2.4) + dot(39, 18, 2.4) + dot(14, 29, 2.8) + dot(46, 29, 2.8) +
      dot(15, 40, 2.4) + dot(45, 40, 2.4) + dot(22, 49, 2.6) + dot(38, 49, 2.6) + dot(30, 51, 1.8) + dot(30, 22, 1.8),
    // Tiger: round ears, broad black stripes.
    tiger:
      '<circle cx="14" cy="14" r="8" ' + B + '/><circle cx="46" cy="14" r="8" ' + B + '/>' +
      '<path d="M30 8C46 8 53 20 53 31C53 45 43 55 30 55C17 55 7 45 7 31C7 20 14 8 30 8Z" ' + W + '/>' +
      '<path d="M25 9L30 21L35 9Z M15 14L22 23L20 11Z M45 14L38 23L40 11Z" ' + B + ' stroke-width="1.2"/>' +
      '<path d="M7 28L19 33L7 36Z M53 28L41 33L53 36Z M10 43L20 43L14 49Z M50 43L40 43L46 49Z" ' + B + ' stroke-width="1.2"/>' +
      dot(23, 30, 2.8) + dot(37, 30, 2.8) +
      '<path d="M26 39H34L30 43Z" ' + B + ' stroke-width="1.6"/>' +
      '<path d="M30 43C30 48 26 49 24 46M30 43C30 48 34 49 36 46" ' + L + ' stroke-width="2"/>',
    lion: Zoo.inner("lion"),
    elephant: Zoo.inner("elephant")
  };

  // The drawing's markup in the 60 x 60 box; dark = white lines on black.
  function inner(name, dark) {
    const pic = PICS[name] || "";
    return dark ? pic.split(K).join("#000001").split("#fff").join(K).split("#000001").join("#fff") : pic;
  }

  function svg(name, dark, size) {
    const px = size ? ' width="' + size + '" height="' + size + '"' : "";
    return '<svg viewBox="0 0 60 60"' + px + ' aria-hidden="true" focusable="false">' + inner(name, dark) + "</svg>";
  }

  // A whole piece: the disc, the drawing and the rank in a small circle.
  function piece(name, rank, dark, size) {
    const px = size ? ' width="' + size + '" height="' + size + '"' : "";
    const fill = dark ? K : "#fff", ink = dark ? "#fff" : K;
    return '<svg class="ac-svg" viewBox="0 0 100 100"' + px + ' aria-hidden="true" focusable="false">' +
      '<circle cx="50" cy="50" r="47" fill="' + fill + '" stroke="' + K + '" stroke-width="4"/>' +
      '<g transform="translate(12.8 8.8) scale(1.24)">' + inner(name, dark) + "</g>" +
      '<circle cx="82" cy="80" r="17" fill="' + ink + '" stroke="' + fill + '" stroke-width="4"/>' +
      '<text x="82" y="89" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="26" fill="' + fill + '">' + rank + "</text></svg>";
  }

  return { inner, svg, piece };
})();

if (typeof module !== "undefined" && module.exports) module.exports = AnimalChessIcons;
if (typeof window !== "undefined") window.AnimalChessIcons = AnimalChessIcons;
