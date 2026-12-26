/* howto/sternhalma.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'sternhalma', steps: [
      // picture: All ten marbles occupy the target camp.
      { pics: Howto.grid(["..▲..", ".●.●.", "..●.."],[],22)+Howto.tile("","mark",30), t: {
        en: 'Get all ten marbles to your target point first.',
        de: 'Bring zuerst alle zehn Kugeln zum Zielpunkt.',
        fr: 'Amène les dix billes à ton point cible avant l’adversaire.',
        es: 'Lleva primero tus diez canicas al punto objetivo.',
        it: 'Porta per primo tutte e dieci le biglie al punto obiettivo.',
        nl: 'Breng als eerste alle tien knikkers naar je doelpunt.',
        pl: 'Jako pierwszy doprowadź wszystkie dziesięć kulek do punktu celu.',
        uk: 'Першим переведи всі десять кульок до своєї цільової точки.',
        ru: 'Первым переведи все десять шариков в целевую точку.',
        ja: '先に自分のビー玉10個すべてを目標地点へ運ぼう。',
        zh: '先把己方十颗弹珠全部移到目标点。',
        ar: 'أوصل كراتك العشر كلها إلى نقطة الهدف أولًا.' } },
      // picture: Move to adjacent empty point or hop a marble into an empty landing point.
      { pics: Howto.grid(["●.."],[],24)+Howto.arrow()+Howto.grid([".●."],[],24)+Howto.sign("|")+Howto.grid(["●○."],[],24)+Howto.arrow()+Howto.grid([".○●"],[],24), t: {
        en: 'Tap your marble, then a neighboring empty spot or a legal jump landing.',
        de: 'Tippe deine Kugel und dann einen freien Nachbarpunkt oder ein erlaubtes Sprungziel.',
        fr: 'Touche ta bille, puis un emplacement voisin vide ou une case d’arrivée après un saut autorisé.',
        es: 'Toca tu canica y un espacio vacío vecino o un destino de salto legal.',
        it: 'Tocca la tua biglia, poi uno spazio vuoto vicino o una destinazione di salto legale.',
        nl: 'Tik op je knikker en daarna op een lege buurplek of geldige sprongbestemming.',
        pl: 'Dotknij kulki, a potem pustego sąsiedniego pola lub legalnego miejsca lądowania po skoku.',
        uk: 'Торкнися кульки, а потім порожнього сусіднього місця або дозволеного місця приземлення після стрибка.',
        ru: 'Нажми на шарик, затем на пустое соседнее место или допустимое место приземления после прыжка.',
        ja: '自分のビー玉、次に隣の空き場所か合法なジャンプ先をタップ。',
        zh: '点击己方弹珠，再点击相邻空位或合法跳跃落点。',
        ar: 'اضغط على كرتك ثم مكان مجاور فارغ أو خانة هبوط لقفزة قانونية.' } },
      // picture: Hop over a marble; neither marble is captured.
      { pics: Howto.grid(["●○."],[],28)+Howto.arrow()+Howto.grid([".○●"],[],28)+Howto.tile("","mark",30), t: {
        en: 'A jump may hop over any marble, but never captures it.',
        de: 'Du darfst über jede Kugel springen, aber schlägst sie dabei nie.',
        fr: 'Tu peux sauter par-dessus n’importe quelle bille, sans jamais la capturer.',
        es: 'Puedes saltar sobre cualquier canica, pero nunca capturarla.',
        it: 'Puoi saltare sopra qualsiasi biglia, ma non catturarla mai.',
        nl: 'Je mag over elke knikker springen, maar slaat die nooit.',
        pl: 'Możesz przeskakiwać dowolne kulki, ale nigdy ich nie zbijasz.',
        uk: 'Можна перестрибувати будь-яку кульку, але не бити її.',
        ru: 'Можно перепрыгивать любые шарики, но нельзя их брать.',
        ja: 'どのビー玉も飛び越せるが、取ることはできない。',
        zh: '可以跳过任何弹珠，但不能吃掉它。',
        ar: 'يمكنك القفز فوق أي كرة، لكن لا تلتقطها أبدًا.' } }
    ] });
  });
})();
