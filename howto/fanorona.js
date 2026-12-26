/* howto/fanorona.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'fanorona', steps: [
      // picture: All enemy stones captured, or opponent has no legal move.
      { pics: Howto.grid(["●●.", "...", "..."],[],24)+Howto.arrow()+Howto.tile("","mark",30), t: {
        en: 'Capture every enemy piece or leave the opponent without a legal move.',
        de: 'Schlag alle gegnerischen Steine oder lass dem Gegner keinen legalen Zug.',
        fr: 'Capture toutes les pièces ennemies ou empêche l’adversaire de jouer.',
        es: 'Captura todas las piezas rivales o deja al rival sin movimientos legales.',
        it: 'Cattura tutti i pezzi nemici o lascia l’avversario senza mosse legali.',
        nl: 'Sla alle vijandelijke stukken of laat de tegenstander geen geldige zet.',
        pl: 'Zbij wszystkie wrogie bierki albo pozbaw przeciwnika legalnego ruchu.',
        uk: 'Побий усі ворожі фігури або залиш суперника без дозволеного ходу.',
        ru: 'Возьми все вражеские фигуры или оставь соперника без допустимого хода.',
        ja: '相手の駒をすべて取るか、相手の合法な手をなくそう。',
        zh: '吃掉所有敌子，或让对手无棋可走。',
        ar: 'التقط كل قطع الخصم أو اتركه بلا نقلة قانونية.' } },
      // picture: Slide to an adjacent empty point connected by a drawn line.
      { pics: Howto.grid(["...","...","●.."],[],26)+Howto.arrow()+Howto.grid(["...",".●.","..."],[],26), t: {
        en: 'Tap your piece and an adjacent empty point along a drawn line.',
        de: 'Tippe deinen Stein und einen freien Nachbarpunkt entlang einer Linie.',
        fr: 'Touche ta pièce puis un point voisin vide relié par une ligne.',
        es: 'Toca tu pieza y un punto vacío adyacente conectado por una línea.',
        it: 'Tocca il tuo pezzo e un punto vuoto adiacente collegato da una linea.',
        nl: 'Tik op je stuk en daarna op een leeg aangrenzend punt langs een lijn.',
        pl: 'Dotknij bierki i pustego sąsiedniego punktu połączonego linią.',
        uk: 'Торкнися своєї фігури й порожньої сусідньої точки, з’єднаної лінією.',
        ru: 'Нажми на свою фигуру и пустую соседнюю точку, соединённую линией.',
        ja: '自分の駒と、線でつながった隣の空点をタップ。',
        zh: '点击己方棋子，再点击沿线相连的相邻空点。',
        ar: 'اضغط على قطعتك ونقطة مجاورة فارغة متصلة بخط.' } },
      // picture: A capture exists elsewhere: choose an approach or withdrawal capture, not a quiet move.
      { pics: Howto.grid(["●.○○"],[],28)+Howto.arrow()+Howto.grid([".●.."],[],28), t: {
        en: 'If any capture is possible, you must capture; choose approach or withdrawal.',
        de: 'Ist ein Schlag möglich, musst du schlagen: durch Annäherung oder Rückzug.',
        fr: 'Si une capture est possible, tu dois capturer : par approche ou par retrait.',
        es: 'Si puedes capturar, debes hacerlo; elige captura por aproximación o retirada.',
        it: 'Se puoi catturare, devi farlo: scegli cattura per avvicinamento o ritirata.',
        nl: 'Als slaan kan, moet je slaan: kies slaan door naderen of terugtrekken.',
        pl: 'Gdy możesz zbić, musisz to zrobić: wybierz zbicie przez podejście lub odwrót.',
        uk: 'Якщо можна бити, ти мусиш це зробити: обери удар наближенням або відступом.',
        ru: 'Если можно взять, ты обязан это сделать: выбери взятие подходом или отступлением.',
        ja: '取れるときは必ず取る。接近取りか離脱取りを選ぼう。',
        zh: '只要能吃子就必须吃；选择靠近吃或后退吃。',
        ar: 'إذا أمكن الالتقاط، فعليك الالتقاط؛ اختر الأخذ بالتقدم أو بالتراجع.' } }
    ] });
  });
})();
