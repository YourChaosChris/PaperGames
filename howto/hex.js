/* howto/hex.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'hex', steps: [
      // picture: A connected chain links the two opposite board edges.
      { pics: Howto.grid(["●...", ".●..", "..●.", "...●"],[],20)+Howto.tile("","mark",30), t: {
        en: 'Connect your two opposite edges with an unbroken chain.',
        de: 'Verbinde deine beiden gegenüberliegenden Ränder mit einer lückenlosen Kette.',
        fr: 'Relie tes deux bords opposés par une chaîne ininterrompue.',
        es: 'Conecta tus dos bordes opuestos con una cadena continua.',
        it: 'Collega i tuoi due bordi opposti con una catena continua.',
        nl: 'Verbind je twee overstaande randen met een ononderbroken keten.',
        pl: 'Połącz swoje przeciwległe brzegi nieprzerwaną ścieżką.',
        uk: 'З’єднай два протилежні краї безперервним ланцюжком.',
        ru: 'Соедини два противоположных края непрерывной цепочкой.',
        ja: '途切れない石の列で、向かい合う自分の辺をつなごう。',
        zh: '用连续不断的棋链连接己方相对的两条边。',
        ar: 'صل بين الحافتين المتقابلتين بسلسلة متصلة.' } },
      // picture: Tap an empty hex between two of your connected stones.
      { pics: Howto.grid(["●.●"],[],26)+Howto.arrow()+Howto.grid(["●●●"],[],26), t: {
        en: 'Tap an empty hex to place your stone.',
        de: 'Tippe ein freies Sechseck, um deinen Stein zu setzen.',
        fr: 'Touche un hexagone vide pour y poser ta pierre.',
        es: 'Toca un hexágono vacío para colocar tu piedra.',
        it: 'Tocca un esagono vuoto per posarvi la tua pietra.',
        nl: 'Tik op een lege zeshoek om je steen te plaatsen.',
        pl: 'Dotknij pustego heksu, aby postawić kamień.',
        uk: 'Торкнися порожнього шестикутника, щоб поставити камінь.',
        ru: 'Нажми на пустой шестиугольник, чтобы поставить камень.',
        ja: '空いている六角形をタップして石を置く。',
        zh: '点击空六边形放置棋子。',
        ar: 'اضغط على شكل سداسي فارغ لوضع حجرك.' } },
      // picture: Own chain connects edges by adjacent own stones, not diagonals.
      { pics: Howto.grid(["●..", ".●.", "..●"],[],22)+Howto.tile("","shut",30), t: {
        en: 'You connect only through adjacent stones of your own.',
        de: 'Du verbindest deine Ränder nur über benachbarte eigene Steine.',
        fr: 'Tu ne relies les bords qu’avec tes pierres adjacentes.',
        es: 'Solo conectas mediante piedras tuyas adyacentes.',
        it: 'Colleghi i bordi solo tramite pietre tue adiacenti.',
        nl: 'Je verbindt alleen via aangrenzende stenen van jezelf.',
        pl: 'Łączysz brzegi tylko przez sąsiadujące własne kamienie.',
        uk: 'З’єднувати можна лише сусідніми власними каменями.',
        ru: 'Соединять можно только соседними своими камнями.',
        ja: '自分の石同士が隣り合っている経路だけでつなげる。',
        zh: '只能通过相邻的己方棋子连边。',
        ar: 'يكون الاتصال عبر أحجارك المتجاورة فقط.' } }
    ] });
  });
})();
