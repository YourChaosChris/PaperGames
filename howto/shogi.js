/* howto/shogi.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'shogi', steps: [
      // picture: King has no safe escape, block, or capture.
      { pics: Howto.grid(["♚..", ".♕.", ".♔."],[],28)+Howto.tile("","mark",30), t: {
        en: 'Checkmate the opposing King.',
        de: 'Setz den gegnerischen König matt.',
        fr: 'Fais échec et mat au roi adverse.',
        es: 'Da jaque mate al rey rival.',
        it: 'Dai scacco matto al re avversario.',
        nl: 'Zet de koning van je tegenstander schaakmat.',
        pl: 'Daj mata królowi przeciwnika.',
        uk: 'Постав мат королю суперника.',
        ru: 'Поставь мат королю соперника.',
        ja: '相手の王を詰ませよう。',
        zh: '将死对方的王。',
        ar: 'اكشف ملك الخصم.' } },
      // picture: Tap a pawn then a legal square; alternatively tap a pawn in hand then an empty square.
      { pics: Howto.grid(["...", "...", ".▲."],[],24)+Howto.arrow()+Howto.grid(["...", ".▲.", "..."],[],24), t: {
        en: 'Tap a board piece and an empty square, or a piece in hand and an empty square.',
        de: 'Tippe einen Brettstein und ein leeres Feld oder einen Stein in der Hand und ein leeres Feld.',
        fr: 'Touche une pièce du plateau puis une case vide, ou une pièce en main puis une case vide.',
        es: 'Toca una pieza del tablero y una casilla vacía, o una pieza en mano y una casilla vacía.',
        it: 'Tocca un pezzo sulla tavola e una casella vuota, oppure un pezzo in mano e una casella vuota.',
        nl: 'Tik op een stuk op het bord en een leeg veld, of op een stuk in je hand en een leeg veld.',
        pl: 'Dotknij bierki na planszy i pustego pola albo bierki w ręce i pustego pola.',
        uk: 'Торкнися фігури на дошці й порожньої клітинки або фігури в руці й порожньої клітинки.',
        ru: 'Нажми на фигуру на доске и пустую клетку или на фигуру в руке и пустую клетку.',
        ja: '盤上の駒と空きマス、または持ち駒と空きマスをタップ。',
        zh: '点击棋盘上的棋子和空格，或点击手中的棋子和空格。',
        ar: 'اضغط على قطعة على اللوح ومربع فارغ، أو قطعة في اليد ومربع فارغ.' } },
      // picture: Captured pawn changes side, enters hand, then drops on an empty square.
      { pics: Howto.grid(["○"],[],28)+Howto.arrow()+Howto.grid(["▲"],[],28)+Howto.arrow()+Howto.grid(["...", ".▲.", "..."],[],22), t: {
        en: 'Captured pieces switch sides and can later be dropped onto an empty square.',
        de: 'Geschlagene Steine wechseln die Seite und können später auf ein leeres Feld gesetzt werden.',
        fr: 'Les pièces capturées changent de camp et peuvent ensuite être posées sur une case vide.',
        es: 'Las piezas capturadas cambian de bando y luego pueden colocarse en una casilla vacía.',
        it: 'I pezzi catturati cambiano schieramento e poi possono essere messi su una casella vuota.',
        nl: 'Geslagen stukken wisselen van kant en mogen later op een leeg veld worden gezet.',
        pl: 'Zbite bierki zmieniają stronę i można je później postawić na pustym polu.',
        uk: 'Побиті фігури переходять на твій бік і згодом можуть бути виставлені на порожню клітинку.',
        ru: 'Взятые фигуры переходят на твою сторону и позже могут быть выставлены на пустую клетку.',
        ja: '取った駒は自分の持ち駒になり、あとで空きマスに打てる。',
        zh: '吃掉的棋子会转为己方棋子，之后可放到空格上。',
        ar: 'تنتقل القطع الملتقطة إلى جانبك ويمكن إسقاطها لاحقًا في مربع فارغ.' } }
    ] });
  });
})();
