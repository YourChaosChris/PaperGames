/* howto/nim.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "nim", steps: [
      // picture: heap 4: take last 2 marked stones
      { pics: Howto.grid(["●●●●"],[],24)+Howto.arrow()+Howto.grid(["●●.."],[],24), t: {
        en: "Take the last stone to win, or avoid it in Misère.",
        de: "Nimm den letzten Stein zum Sieg; bei Misère musst du ihn vermeiden.",
        fr: "Prends la dernière pierre pour gagner, ou évite-la en misère.",
        es: "Toma la última piedra para ganar, o evítala en Misère.",
        it: "Prendi l’ultima pietra per vincere, o evitala a Misère.",
        nl: "Neem de laatste steen om te winnen, of vermijd hem bij Misère.",
        pl: "Weź ostatni kamień, by wygrać, lub uniknij go w Misère.",
        uk: "Візьми останній камінь, щоб виграти, а в мізері — уникай його.",
        ru: "Возьми последний камень, чтобы выиграть, а в мизере — избегай его.",
        ja: "最後の石を取れば勝ち。Misèreでは最後を避けよう。",
        zh: "拿走最后一颗石子即可获胜；Misère 规则下要避免拿最后一颗。",
        ar: "خذ الحجر الأخير لتفز، أو تجنبه في قاعدة Misère."
      } },
      // picture: tap target stone, then Take stones
      { pics: Howto.grid(["●●●"],[],28)+Howto.arrow()+Howto.grid(["●.."],[],28), t: {
        en: "Tap the last stone you want to take in one heap, then tap Take stones.",
        de: "Tippe den letzten Stein eines Haufens an, den du nehmen willst, dann „Steine nehmen“.",
        fr: "Touche la dernière pierre à prendre dans un tas, puis Prendre les pierres.",
        es: "Toca la última piedra que tomarás de un montón y pulsa Tomar piedras.",
        it: "Tocca l’ultima pietra da prendere in un mucchio, poi Prendi pietre.",
        nl: "Tik de laatste steen aan die je uit één hoop neemt en kies Neem stenen.",
        pl: "Dotknij ostatniego zabieranego kamienia z jednego stosu, potem wybierz Zabierz.",
        uk: "Торкнися останнього каменя в купці, який береш, потім натисни «Взяти».",
        ru: "Нажми на последний камень в кучке, который берёшь, затем «Взять».",
        ja: "取る山の最後の石をタップして「石を取る」を押そう。",
        zh: "点按一堆中最后一颗要拿的石子，再点“拿取石子”。",
        ar: "اضغط على آخر حجر تريد أخذه من كومة، ثم اضغط «خذ الحجارة»."
      } },
      // picture: remove 1+ stones from one heap only
      { pics: Howto.grid(["●●●", "●●."],[],24)+Howto.arrow()+Howto.grid(["●..", "●●."],[],24)+Howto.tile("","mark",30), t: {
        en: "You may take any number, but only from one heap per turn.",
        de: "Du darfst beliebig viele nehmen, aber pro Zug nur aus einem Haufen.",
        fr: "Tu peux en prendre autant que tu veux, mais dans un seul tas par tour.",
        es: "Puedes tomar las que quieras, pero solo de un montón por turno.",
        it: "Puoi prenderne quante vuoi, ma da un solo mucchio per turno.",
        nl: "Je mag er zoveel nemen als je wilt, maar per beurt uit één hoop.",
        pl: "Możesz wziąć dowolną liczbę, ale tylko z jednego stosu na turę.",
        uk: "Можна взяти скільки завгодно, але лише з однієї купки за хід.",
        ru: "Можно взять сколько угодно, но только из одной кучки за ход.",
        ja: "何個でも取れるけど、1ターンに取れるのは1つの山からだけ。",
        zh: "数量不限，但每回合只能从一堆中拿。",
        ar: "يمكنك أخذ أي عدد، لكن من كومة واحدة فقط في كل دور."
      } }
    ] });
  });
})();
