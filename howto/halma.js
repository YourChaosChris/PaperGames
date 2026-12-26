/* howto/halma.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'halma', steps: [
      // picture: All ten pieces occupy the opposite camp.
      { pics: Howto.grid(["..●●", "...●", "....", "...."],[],20)+Howto.tile("","mark",30), t: {
        en: 'Get all ten of your pieces into the opposite camp first.',
        de: 'Bring zuerst alle zehn eigenen Steine ins gegenüberliegende Lager.',
        fr: 'Amène les dix pièces dans le camp opposé avant l’adversaire.',
        es: 'Lleva primero tus diez piezas al campamento opuesto.',
        it: 'Porta per primo tutti e dieci i pezzi nel campo opposto.',
        nl: 'Breng als eerste alle tien stukken naar het kamp aan de overkant.',
        pl: 'Jako pierwszy umieść wszystkie dziesięć bierek w przeciwległym obozie.',
        uk: 'Першим переведи всі десять фігур у протилежний табір.',
        ru: 'Первым переведи все десять фигур в противоположный лагерь.',
        ja: '先に自分の駒10個すべてを相手の陣地へ入れよう。',
        zh: '先把己方十枚棋子全部移入对面的营地。',
        ar: 'أدخل قطعك العشر كلها إلى المعسكر المقابل أولًا.' } },
      // picture: Move to adjacent empty square or hop a piece into an empty landing square.
      { pics: Howto.grid(["●.."],[],24)+Howto.arrow()+Howto.grid([".●."],[],24)+Howto.sign("|")+Howto.grid(["●○."],[],24)+Howto.arrow()+Howto.grid([".○●"],[],24), t: {
        en: 'Tap your piece, then a neighboring empty square or a legal jump landing.',
        de: 'Tippe deinen Stein und dann ein freies Nachbarfeld oder ein erlaubtes Sprungziel.',
        fr: 'Touche ta pièce, puis une case voisine vide ou une case d’arrivée après un saut autorisé.',
        es: 'Toca tu pieza y una casilla vacía vecina o un destino de salto legal.',
        it: 'Tocca il tuo pezzo, poi una casella vuota vicina o una destinazione di salto legale.',
        nl: 'Tik op je stuk en daarna op een leeg buurveld of een geldige sprongbestemming.',
        pl: 'Dotknij swojej bierki, a potem pustego sąsiedniego pola lub legalnego pola lądowania po skoku.',
        uk: 'Торкнися своєї фігури, а потім порожньої сусідньої клітинки або дозволеного місця приземлення після стрибка.',
        ru: 'Нажми на свою фигуру, затем на пустую соседнюю клетку или допустимое место приземления после прыжка.',
        ja: '自分の駒、次に隣の空きマスか合法なジャンプ先をタップ。',
        zh: '点击己方棋子，再点击相邻空格或合法跳跃落点。',
        ar: 'اضغط على قطعتك ثم مربع مجاور فارغ أو خانة هبوط لقفزة قانونية.' } },
      // picture: Hop over an occupied square; both pieces remain on board.
      { pics: Howto.grid(["●○."],[],28)+Howto.arrow()+Howto.grid([".○●"],[],28)+Howto.tile("","mark",30), t: {
        en: 'A jump may hop over any piece, but you cannot capture it.',
        de: 'Beim Sprung darfst du über jeden Stein springen, aber du schlägst ihn nicht.',
        fr: 'Tu peux sauter par-dessus n’importe quelle pièce, mais pas la capturer.',
        es: 'Puedes saltar sobre cualquier pieza, pero no capturarla.',
        it: 'Puoi saltare sopra qualsiasi pezzo, ma non catturarlo.',
        nl: 'Je mag over elk stuk springen, maar het niet slaan.',
        pl: 'Możesz przeskakiwać dowolne bierki, ale nie możesz ich zbijać.',
        uk: 'Можна перестрибувати будь-яку фігуру, але не бити її.',
        ru: 'Можно перепрыгивать любые фигуры, но нельзя их брать.',
        ja: 'どの駒も飛び越せるが、取ることはできない。',
        zh: '可以跳过任何棋子，但不能吃掉它。',
        ar: 'يمكنك القفز فوق أي قطعة، لكن لا يمكنك التقاطها.' } }
    ] });
  });
})();
