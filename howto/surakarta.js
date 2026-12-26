/* howto/surakarta.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'surakarta', steps: [
      // picture: Opponent has no stones or no legal move.
      { pics: Howto.grid(["●..", "...", "..."],[],24)+Howto.arrow()+Howto.tile("","mark",30), t: {
        en: 'Capture all opposing stones or leave the opponent no legal move.',
        de: 'Schlag alle gegnerischen Steine oder lass dem Gegner keinen legalen Zug.',
        fr: 'Capture toutes les pierres adverses ou empêche l’adversaire de jouer.',
        es: 'Captura todas las piedras rivales o deja al rival sin movimientos legales.',
        it: 'Cattura tutte le pietre avversarie o lascia l’avversario senza mosse legali.',
        nl: 'Sla alle stenen van de tegenstander of laat die geen geldige zet.',
        pl: 'Zbij wszystkie kamienie przeciwnika albo pozbaw go legalnego ruchu.',
        uk: 'Побий усі камені суперника або залиш його без дозволеного ходу.',
        ru: 'Возьми все камни соперника или оставь его без допустимого хода.',
        ja: '相手の石をすべて取るか、相手の合法な手をなくそう。',
        zh: '吃掉对手所有棋子，或让对手无棋可走。',
        ar: 'التقط كل أحجار الخصم أو اتركه بلا نقلة قانونية.' } },
      // picture: Stone steps to adjacent empty point; this does not capture.
      { pics: Howto.grid(["...", "●..", "..."],[],24)+Howto.arrow()+Howto.grid(["...", ".●.", "..."],[],24), t: {
        en: 'Tap a stone, then an adjacent empty point for a quiet move.',
        de: 'Tippe einen Stein und dann einen freien Nachbarpunkt für einen stillen Zug.',
        fr: 'Touche une pierre, puis un point voisin vide pour un déplacement sans capture.',
        es: 'Toca una piedra y un punto vacío adyacente para mover sin capturar.',
        it: 'Tocca una pietra, poi un punto vuoto vicino per una mossa senza cattura.',
        nl: 'Tik op een steen en daarna op een leeg buurpunt voor een gewone zet.',
        pl: 'Dotknij kamienia, a potem pustego sąsiedniego punktu, by wykonać zwykły ruch.',
        uk: 'Торкнися каменя, а потім порожньої сусідньої точки для звичайного ходу.',
        ru: 'Нажми на камень, затем на пустую соседнюю точку для обычного хода.',
        ja: '石と、通常移動する隣の空点をタップ。',
        zh: '点击一枚棋子，再点击相邻空点进行普通移动。',
        ar: 'اضغط على حجر ثم نقطة مجاورة فارغة لنقلة عادية.' } },
      // picture: Slider follows corner loop then captures first enemy it reaches; adjacent enemy stays.
      { pics: Howto.grid(["●..○"],[],26)+Howto.arrow()+Howto.grid(["...●"],[],26), t: {
        en: 'Capture only by sliding around a loop; adjacent enemies are not captured.',
        de: 'Geschlagen wird nur nach einer Schleife; benachbarte Gegner werden nicht geschlagen.',
        fr: 'Tu ne captures qu’en glissant le long d’une boucle ; les ennemis voisins ne sont pas capturés.',
        es: 'Solo capturas deslizándote por un circuito; las piezas rivales vecinas no se capturan.',
        it: 'Catturi solo scorrendo lungo un circuito; i nemici adiacenti non vengono catturati.',
        nl: 'Slaan kan alleen door via een lus te schuiven; aangrenzende vijanden worden niet geslagen.',
        pl: 'Zbijasz tylko, sunąc po pętli; sąsiednie wrogie kamienie nie są zbijane.',
        uk: 'Бити можна лише ковзаючи петлею; сусідні вороги не б’ються.',
        ru: 'Брать можно только скользя по петле; соседние враги не берутся.',
        ja: '取れるのはループに沿って滑るときだけ。隣接した相手の石は取れない。',
        zh: '只能沿环形轨道滑行吃子；相邻敌子不会被吃。',
        ar: 'لا يتم الالتقاط إلا بالانزلاق حول مسار دائري؛ لا تُلتقط القطع المجاورة.' } }
    ] });
  });
})();
