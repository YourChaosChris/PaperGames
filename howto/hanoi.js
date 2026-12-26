/* howto/hanoi.js: picture explanation (task 280), loaded on hanoi.html. */
(function () {
  const T = Howto.tile, A = Howto.arrow;
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "hanoi", steps: [
      { pics: T("3", "", 36) + T("2", "", 30) + T("1", "", 24) + A(), t: {
        en: "Move the whole tower to another peg.", de: "Bring den ganzen Turm auf einen anderen Stab.",
        fr: "Déplace toute la tour sur une autre tige.", es: "Lleva toda la torre a otra varilla.",
        it: "Sposta tutta la torre su un altro piolo.", nl: "Verplaats de hele toren naar een andere staaf.",
        pl: "Przenieś całą wieżę na inny pręt.", uk: "Перенеси всю вежу на інший стрижень.",
        ru: "Перенеси всю башню на другой стержень.", ja: "塔全体を別の棒に移します。",
        zh: "把整座塔移到另一根柱子上。", ar: "انقل البرج كله إلى عمود آخر." } },
      { pics: T("1", "", 24) + A() + T("", "", 36), t: {
        en: "Move one disc at a time, always the top one.", de: "Setz immer nur eine Scheibe um, immer die oberste.",
        fr: "Déplace un seul disque à la fois, toujours celui du dessus.", es: "Mueve un disco cada vez, siempre el de arriba.",
        it: "Sposta un disco alla volta, sempre quello in cima.", nl: "Verplaats één schijf per keer, altijd de bovenste.",
        pl: "Przekładaj po jednym krążku, zawsze górny.", uk: "Переміщуй по одному диску, завжди верхній.",
        ru: "Переноси по одному диску, всегда верхний.", ja: "一度に動かせるのは、いちばん上の円盤1枚です。",
        zh: "每次只移动最上面的一个圆盘。", ar: "انقل قرصًا واحدًا في كل مرة، وهو القرص العلوي دائمًا." } },
      { pics: T("3", "", 36) + A() + T("1", "shut", 24), t: {
        en: "A larger disc never goes on a smaller one.", de: "Eine größere Scheibe darf nie auf eine kleinere.",
        fr: "Un grand disque ne se pose jamais sur un plus petit.", es: "Un disco grande nunca va sobre uno más pequeño.",
        it: "Un disco grande non va mai su uno più piccolo.", nl: "Een grotere schijf mag nooit op een kleinere.",
        pl: "Większy krążek nigdy nie może leżeć na mniejszym.", uk: "Більший диск не можна класти на менший.",
        ru: "Больший диск нельзя класть на меньший.", ja: "大きい円盤を小さい円盤の上には置けません。",
        zh: "大圆盘不能放在小圆盘上面。", ar: "لا يوضع قرص أكبر فوق قرص أصغر أبدًا." } }
    ] });
  });
})();
