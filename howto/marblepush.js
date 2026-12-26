/* howto/marblepush.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'marblepush', steps: [
      // picture: Six enemy marbles have been pushed beyond board edge.
      { pics: Howto.grid(["●●●○."],[],22)+Howto.arrow()+Howto.grid([".●●●"],[],22)+Howto.sign("○ 6"), t: {
        en: 'Push six opposing marbles off the board to win.',
        de: 'Schieb sechs gegnerische Kugeln vom Brett, um zu gewinnen.',
        fr: 'Pousse six billes adverses hors du plateau pour gagner.',
        es: 'Empuja seis canicas rivales fuera del tablero para ganar.',
        it: 'Spingi fuori dal tavoliere sei biglie avversarie per vincere.',
        nl: 'Duw zes knikkers van de tegenstander van het bord om te winnen.',
        pl: 'Wypchnij z planszy sześć kulek przeciwnika, aby wygrać.',
        uk: 'Виштовхни з дошки шість кульок суперника, щоб перемогти.',
        ru: 'Вытолкни с доски шесть шариков соперника, чтобы победить.',
        ja: '相手のビー玉を6個盤外へ押し出せば勝ち。',
        zh: '把对手六颗弹珠推出棋盘即可获胜。',
        ar: 'ادفع ست كرات للخصم خارج اللوح لتفوز.' } },
      // picture: Select one marble or straight group of two/three and tap a legal destination.
      { pics: Howto.grid(["●●.."],[],24)+Howto.arrow()+Howto.grid([".●●."],[],24), t: {
        en: 'Tap one marble or a straight line of two or three, then its destination.',
        de: 'Tippe eine Kugel oder eine gerade Reihe aus zwei oder drei an und dann das Zielfeld.',
        fr: 'Touche une bille ou une ligne droite de deux ou trois billes, puis sa destination.',
        es: 'Toca una canica o una fila recta de dos o tres y luego su destino.',
        it: 'Tocca una biglia o una fila dritta di due o tre, poi la destinazione.',
        nl: 'Tik op één knikker of een rechte rij van twee of drie en daarna op de bestemming.',
        pl: 'Dotknij kulki lub prostej linii dwóch albo trzech, a potem pola docelowego.',
        uk: 'Торкнися однієї кульки або прямого ряду з двох чи трьох, а потім місця призначення.',
        ru: 'Нажми на один шарик или прямой ряд из двух-трёх, затем на место назначения.',
        ja: 'ビー玉1個か2〜3個の一直線を選び、移動先をタップ。',
        zh: '点击一颗弹珠或两三颗排成的直线，再点击目的地。',
        ar: 'اضغط على كرة أو صف مستقيم من كرتين أو ثلاث، ثم وجهته.' } },
      // picture: Three own marbles push one enemy marble into an empty cell.
      { pics: Howto.grid(["●●●○."],[],22)+Howto.arrow()+Howto.grid([".●●●○"],[],22), t: {
        en: 'You can push only with a longer line; one marble cannot push.',
        de: 'Nur eine längere Reihe darf schieben; eine einzelne Kugel kann nicht schieben.',
        fr: 'Tu ne peux pousser qu’avec une ligne plus longue ; une bille seule ne pousse pas.',
        es: 'Solo puedes empujar con una fila más larga; una canica sola no puede.',
        it: 'Puoi spingere solo con una fila più lunga; una biglia da sola non spinge.',
        nl: 'Je kunt alleen duwen met een langere rij; één knikker kan niet duwen.',
        pl: 'Pchać możesz tylko dłuższą linią; pojedyncza kulka nie może pchać.',
        uk: 'Штовхати можна лише довшим рядом; одна кулька не може штовхати.',
        ru: 'Толкать можно только более длинным рядом; один шарик толкать не может.',
        ja: '押せるのは相手より長い列だけ。ビー玉1個では押せない。',
        zh: '只有己方队列更长时才能推；单颗弹珠不能推。',
        ar: 'لا يمكنك الدفع إلا بصف أطول؛ فالكرة الواحدة لا تدفع.' } }
    ] });
  });
})();
