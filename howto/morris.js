/* howto/morris.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'morris', steps: [
      // picture: Opponent has only two pieces left.
      { pics: Howto.grid(["○○.", "...", "●●●"],[],24)+Howto.tile("","mark",30), t: {
        en: 'Reduce the opponent to two pieces or leave them no legal move.',
        de: 'Reduziere den Gegner auf zwei Steine oder lass ihm keinen legalen Zug.',
        fr: 'Réduis l’adversaire à deux pièces ou empêche-le de jouer.',
        es: 'Deja al rival con dos piezas o sin movimientos legales.',
        it: 'Riduci l’avversario a due pezzi o lascialo senza mosse legali.',
        nl: 'Breng de tegenstander terug tot twee stukken of geef die geen geldige zet.',
        pl: 'Zbij przeciwnikowi bierki do dwóch albo pozbaw go legalnego ruchu.',
        uk: 'Залиш супернику два камені або не дай йому зробити дозволений хід.',
        ru: 'Оставь сопернику две фигуры или лиши его допустимых ходов.',
        ja: '相手の駒を2つに減らすか、合法な手をなくそう。',
        zh: '让对手只剩两枚棋子，或使其无棋可走。',
        ar: 'قلّل قطع الخصم إلى قطعتين أو امنعه من أي نقلة قانونية.' } },
      // picture: Place onto empty point; later slide from a point to a connected empty point.
      { pics: Howto.grid(["...", "...", "●.."],[],24)+Howto.arrow()+Howto.grid(["...", "...", ".●."],[],24), t: {
        en: 'Tap an empty point to place; later tap your piece, then an adjacent empty point.',
        de: 'Tippe zum Setzen einen freien Punkt; später deinen Stein und ein freies Nachbarfeld.',
        fr: 'Touche un point vide pour poser ; ensuite, touche ta pièce puis un point voisin vide.',
        es: 'Toca un punto vacío para colocar; luego toca tu pieza y un punto vacío adyacente.',
        it: 'Tocca un punto vuoto per posare; poi il tuo pezzo e un punto vuoto adiacente.',
        nl: 'Tik op een leeg punt om te plaatsen; tik later op je stuk en een leeg buurpunt.',
        pl: 'Dotknij pustego punktu, by postawić; później swojej bierki i pustego sąsiedniego punktu.',
        uk: 'Торкнися порожньої точки, щоб поставити камінь; згодом торкнися своєї фігури й вільної сусідньої точки.',
        ru: 'Нажми на пустую точку, чтобы поставить; позже нажми на свою фигуру и пустую соседнюю точку.',
        ja: '空点をタップして置く。次は自分の駒と隣の空点をタップ。',
        zh: '点击空点放子；之后点击己方棋子，再点相邻空点。',
        ar: 'اضغط على نقطة فارغة للوضع؛ ثم اضغط على قطعتك ونقطة مجاورة فارغة.' } },
      // picture: Three own pieces along one drawn line form a mill; remove an opponent piece.
      { pics: Howto.grid([".○.", "...", "●●●"],[],24)+Howto.arrow()+Howto.grid(["...", "...", "●●●"],[],24), t: {
        en: 'Three of your pieces in a line make a mill and let you remove an enemy piece.',
        de: 'Drei eigene Steine in einer Linie bilden eine Mühle; dann darfst du einen Gegner entfernen.',
        fr: 'Aligne trois de tes pièces pour former un moulin et retirer une pièce adverse.',
        es: 'Alinea tres piezas para formar un molino y retirar una pieza rival.',
        it: 'Allinea tre pezzi per formare un mulino e rimuovere un pezzo avversario.',
        nl: 'Drie stukken op een rij vormen een molen; daarmee mag je een vijandelijk stuk weghalen.',
        pl: 'Ustaw trzy bierki w rzędzie, by utworzyć młynek i zdjąć bierkę przeciwnika.',
        uk: 'Вишикуй три свої фігури, щоб утворити млин і зняти ворожу фігуру.',
        ru: 'Выстрой три свои фигуры, чтобы образовать мельницу и снять фигуру соперника.',
        ja: '自分の駒を3つ並べてミルを作り、相手の駒を1つ取ろう。',
        zh: '三枚己子连成一线即成磨坊，可移除一枚敌子。',
        ar: 'صفّ ثلاث قطع لتشكّل طاحونة وتزيل قطعة للخصم.' } }
    ] });
  });
})();
