/* howto/dotsandboxes.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'dotsandboxes', steps: [
      // picture: All edges drawn; one player owns more completed boxes.
      { pics: '<svg class="howto-svg" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><circle cx="6" cy="6" r="3" fill="#141413"/><circle cx="6" cy="42" r="3" fill="#141413"/><circle cx="42" cy="6" r="3" fill="#141413"/><circle cx="42" cy="42" r="3" fill="#141413"/><path d="M6 6H42" stroke="#141413" stroke-width="3"/><path d="M6 42H42" stroke="#141413" stroke-width="3"/><path d="M6 6V42" stroke="#141413" stroke-width="3"/><path d="M42 6V42" stroke="#141413" stroke-width="3"/><circle cx="24" cy="24" r="8" fill="#141413"/></svg>'+'<svg class="howto-svg" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><circle cx="6" cy="6" r="3" fill="#141413"/><circle cx="6" cy="42" r="3" fill="#141413"/><circle cx="42" cy="6" r="3" fill="#141413"/><circle cx="42" cy="42" r="3" fill="#141413"/><path d="M6 6H42" stroke="#141413" stroke-width="3"/><path d="M6 42H42" stroke="#141413" stroke-width="3"/><path d="M6 6V42" stroke="#141413" stroke-width="3"/><path d="M42 6V42" stroke="#141413" stroke-width="3"/><circle cx="24" cy="24" r="8" fill="#141413"/></svg>'+'<svg class="howto-svg" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><circle cx="6" cy="6" r="3" fill="#141413"/><circle cx="6" cy="42" r="3" fill="#141413"/><circle cx="42" cy="6" r="3" fill="#141413"/><circle cx="42" cy="42" r="3" fill="#141413"/><path d="M6 6H42" stroke="#141413" stroke-width="3"/><path d="M6 42H42" stroke="#141413" stroke-width="3"/><path d="M6 6V42" stroke="#141413" stroke-width="3"/><path d="M42 6V42" stroke="#141413" stroke-width="3"/></svg>'+Howto.tile("","mark",30), t: {
        en: 'Own more boxes when every line has been drawn.',
        de: 'Besitze mehr Kästchen, wenn alle Linien gezogen sind.',
        fr: 'Possède plus de cases quand toutes les lignes ont été tracées.',
        es: 'Ten más casillas cuando se hayan dibujado todas las líneas.',
        it: 'Possiedi più caselle quando sono state tracciate tutte le linee.',
        nl: 'Heb de meeste vakjes wanneer alle lijnen zijn getekend.',
        pl: 'Zdobądź więcej pól, gdy wszystkie linie zostaną narysowane.',
        uk: 'Забери більше клітинок, коли всі лінії буде накреслено.',
        ru: 'Захвати больше клеток, когда будут проведены все линии.',
        ja: 'すべての線が引かれたとき、より多くのマスを持っていれば勝ち。',
        zh: '所有线都画完后，拥有更多方格的一方获胜。',
        ar: 'امتلك مربعات أكثر عند رسم كل الخطوط.' } },
      // picture: Tap an undrawn horizontal or vertical edge between adjacent dots.
      { pics: '<svg class="howto-svg" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><circle cx="6" cy="6" r="3" fill="#141413"/><circle cx="6" cy="42" r="3" fill="#141413"/><circle cx="42" cy="6" r="3" fill="#141413"/><circle cx="42" cy="42" r="3" fill="#141413"/><path d="M6 6H42" stroke="#141413" stroke-width="3"/><path d="M6 6V42" stroke="#141413" stroke-width="3"/></svg>'+Howto.arrow()+'<svg class="howto-svg" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><circle cx="6" cy="6" r="3" fill="#141413"/><circle cx="6" cy="42" r="3" fill="#141413"/><circle cx="42" cy="6" r="3" fill="#141413"/><circle cx="42" cy="42" r="3" fill="#141413"/><path d="M6 6H42" stroke="#141413" stroke-width="3"/><path d="M6 6V42" stroke="#141413" stroke-width="3"/><path d="M42 6V42" stroke="#141413" stroke-width="3"/></svg>', t: {
        en: 'Tap an undrawn line between neighboring dots.',
        de: 'Tippe eine noch freie Linie zwischen benachbarten Punkten an.',
        fr: 'Touche une ligne non tracée entre deux points voisins.',
        es: 'Toca una línea sin dibujar entre dos puntos vecinos.',
        it: 'Tocca una linea non tracciata tra due punti vicini.',
        nl: 'Tik op een ongetekende lijn tussen twee naburige stippen.',
        pl: 'Dotknij niewykreślonej linii między sąsiednimi kropkami.',
        uk: 'Торкнися ненакресленої лінії між сусідніми крапками.',
        ru: 'Нажми на непроведённую линию между соседними точками.',
        ja: '隣り合う点の間にある、まだ引かれていない線をタップ。',
        zh: '点击相邻两点之间尚未画出的线。',
        ar: 'اضغط على خط غير مرسوم بين نقطتين متجاورتين.' } },
      // picture: Draw the fourth side of a box; claim it and play again.
      { pics: '<svg class="howto-svg" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><circle cx="6" cy="6" r="3" fill="#141413"/><circle cx="6" cy="42" r="3" fill="#141413"/><circle cx="42" cy="6" r="3" fill="#141413"/><circle cx="42" cy="42" r="3" fill="#141413"/><path d="M6 6H42" stroke="#141413" stroke-width="3"/><path d="M6 6V42" stroke="#141413" stroke-width="3"/><path d="M42 6V42" stroke="#141413" stroke-width="3"/></svg>'+Howto.arrow()+'<svg class="howto-svg" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><circle cx="6" cy="6" r="3" fill="#141413"/><circle cx="6" cy="42" r="3" fill="#141413"/><circle cx="42" cy="6" r="3" fill="#141413"/><circle cx="42" cy="42" r="3" fill="#141413"/><path d="M6 6H42" stroke="#141413" stroke-width="3"/><path d="M6 6V42" stroke="#141413" stroke-width="3"/><path d="M42 6V42" stroke="#141413" stroke-width="3"/><path d="M6 42H42" stroke="#141413" stroke-width="3"/><circle cx="24" cy="24" r="8" fill="#141413"/></svg>', t: {
        en: 'Completing a box gives it to you and lets you take another turn.',
        de: 'Schließt du ein Kästchen, gehört es dir und du bist noch einmal dran.',
        fr: 'Compléter une case te la donne et te permet de rejouer.',
        es: 'Al completar una casilla, te la quedas y vuelves a jugar.',
        it: 'Completando una casella la conquisti e giochi ancora.',
        nl: 'Maak je een vakje af, dan is het van jou en mag je nog een keer.',
        pl: 'Zamknięte pole należy do ciebie i możesz wykonać kolejny ruch.',
        uk: 'Замкнувши клітинку, забираєш її собі й ходиш ще раз.',
        ru: 'Замкнув клетку, ты забираешь её и ходишь ещё раз.',
        ja: 'マスを完成させると自分のものになり、もう一度手番が来る。',
        zh: '完成一个方格就归你，并且可以再走一回合。',
        ar: 'إكمال مربع يجعله لك ويمنحك دورًا إضافيًا.' } }
    ] });
  });
})();
