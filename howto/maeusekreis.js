/* howto/maeusekreis.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "maeusekreis", steps: [
      // picture: cat two points from mouse; dashed chord
      { pics: Howto.tile("▲","",32)+Howto.sign("2")+Howto.tile("●","",32)+Howto.tile("","mark",30), t: {
        en: "As the cat, catch the mouse before your steps run out; as the mouse, escape.",
        de: "Fang als Katze die Maus, bevor deine Schritte aufgebraucht sind; als Maus entkomm.",
        fr: "Chat, attrape la souris avant la fin de tes pas ; souris, échappe-toi.",
        es: "Como gato, atrapa al ratón antes de agotar tus pasos; como ratón, escapa.",
        it: "Da gatto, prendi il topo prima di finire i passi; da topo, scappa.",
        nl: "Vang als kat de muis voor je stappen op zijn; ontsnap als muis.",
        pl: "Kotem złap mysz, zanim skończą ci się kroki; jako mysz uciekaj.",
        uk: "Кішкою спіймай мишу до кінця кроків; мишею — втечи.",
        ru: "Кошкой поймай мышь, пока не кончились шаги; мышью — убеги.",
        ja: "猫は歩数が尽きる前にネズミを捕まえ、ネズミは逃げよう。",
        zh: "猫要在步数用完前抓住老鼠；老鼠则要逃脱。",
        ar: "بالقطة، أمسك الفأر قبل نفاد الخطوات؛ وبالفأر، اهرب."
      } },
      // picture: tap marked adjacent point
      { pics: Howto.grid(["●.."],[],28)+Howto.arrow()+Howto.grid([".●."],[],28), t: {
        en: "Tap a marked point next to your figure to move there.",
        de: "Tippe einen markierten Nachbarpunkt deiner Figur an.",
        fr: "Touche un point marqué voisin de ta pièce pour y aller.",
        es: "Toca un punto marcado junto a tu ficha para moverte allí.",
        it: "Tocca un punto segnato vicino alla tua pedina per muoverti lì.",
        nl: "Tik een gemarkeerd buurpunt van je figuur aan.",
        pl: "Dotknij oznaczonego sąsiedniego punktu swojej figury.",
        uk: "Торкнися позначеної сусідньої точки своєї фігури.",
        ru: "Нажми на отмеченную соседнюю точку своей фигуры.",
        ja: "自分の駒の隣にある印付きの点をタップ。",
        zh: "点按自己棋子旁边标出的点来移动。",
        ar: "اضغط على نقطة معلّمة بجوار قطعتك للتحرك إليها."
      } },
      // picture: mouse uses circle only; cat may cross chord
      { pics: Howto.tile("●","",32)+Howto.sign("○")+Howto.sign("|")+Howto.tile("▲","",32)+Howto.sign("⌀"), t: {
        en: "The mouse stays on the circle; only the cat can use the dashed shortcuts.",
        de: "Die Maus bleibt auf dem Kreis; nur die Katze darf gestrichelte Abkürzungen nutzen.",
        fr: "La souris reste sur le cercle ; seule la chatte prend les raccourcis en pointillés.",
        es: "El ratón va por el círculo; solo el gato usa los atajos discontinuos.",
        it: "Il topo resta sul cerchio; solo il gatto usa le scorciatoie tratteggiate.",
        nl: "De muis blijft op de ring; alleen de kat mag de stippellijnen nemen.",
        pl: "Mysz trzyma się okręgu; tylko kot może używać przerywanych skrótów.",
        uk: "Миша рухається лише колом; пунктирними шляхами ходить тільки кішка.",
        ru: "Мышь ходит только по кругу; пунктирные пути доступны лишь кошке.",
        ja: "ネズミは円周だけ、点線の近道を使えるのは猫だけだよ。",
        zh: "老鼠只能沿圆周走；只有猫能走虚线捷径。",
        ar: "يبقى الفأر على الدائرة؛ القطة وحدها تستخدم المسارات المتقطعة."
      } }
    ] });
  });
})();
