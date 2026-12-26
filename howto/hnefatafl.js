/* howto/hnefatafl.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'hnefatafl', steps: [
      // picture: King on corner; alternatively attackers surround king on all four sides.
      { pics: Howto.grid(["..♔"],[],26)+Howto.arrow()+Howto.grid(["♔.."],[],26)+Howto.tile("","mark",30), t: {
        en: 'The king wins at a corner; attackers win by trapping him.',
        de: 'Der König gewinnt in einer Ecke; die Angreifer gewinnen, wenn sie ihn einkesseln.',
        fr: 'Le roi gagne en atteignant un coin ; les assaillants gagnent en l’encerclant.',
        es: 'El rey gana al llegar a una esquina; los atacantes, al atraparlo.',
        it: 'Il re vince raggiungendo un angolo; gli attaccanti vincendo se lo intrappolano.',
        nl: 'De koning wint door een hoek te bereiken; aanvallers winnen door hem in te sluiten.',
        pl: 'Król wygrywa, docierając do narożnika; napastnicy, gdy go uwiężą.',
        uk: 'Король перемагає, діставшись кута; нападники — спіймавши його в пастку.',
        ru: 'Король побеждает, достигнув угла; нападающие — поймав его в ловушку.',
        ja: '王は隅に着けば勝ち、攻め手は王を囲めば勝ち。',
        zh: '国王到达角落即获胜；进攻方困住国王即获胜。',
        ar: 'يفوز الملك ببلوغ زاوية، ويفوز المهاجمون بحصاره.' } },
      // picture: A rook-like piece slides along a clear row to an empty square.
      { pics: Howto.grid(["■..."],[],26)+Howto.arrow()+Howto.grid(["...■"],[],26), t: {
        en: 'Tap your piece, then an empty square in the same row or column.',
        de: 'Tippe deine Figur und dann ein leeres Feld derselben Reihe oder Spalte.',
        fr: 'Touche ta pièce, puis une case vide sur la même rangée ou colonne.',
        es: 'Toca tu pieza y luego una casilla vacía de la misma fila o columna.',
        it: 'Tocca il tuo pezzo, poi una casella vuota sulla stessa riga o colonna.',
        nl: 'Tik op je stuk en daarna op een leeg veld in dezelfde rij of kolom.',
        pl: 'Dotknij swojej bierki, a potem pustego pola w tym samym rzędzie lub kolumnie.',
        uk: 'Торкнися своєї фігури, а потім порожньої клітинки в тому самому рядку чи стовпці.',
        ru: 'Нажми на свою фигуру, затем на пустую клетку в том же ряду или столбце.',
        ja: '自分の駒、次に同じ行か列の空きマスをタップ。',
        zh: '点击己方棋子，再点击同行或同列的空格。',
        ar: 'اضغط على قطعتك ثم مربع فارغ في الصف أو العمود نفسه.' } },
      // picture: Enemy piece trapped between two opponents after a move is removed.
      { pics: Howto.grid(["■○.■"],[],26)+Howto.arrow()+Howto.grid(["■.■."],[],26), t: {
        en: 'Trap a regular piece between enemies; only your moved piece triggers capture.',
        de: 'Eine normale Figur wird zwischen Gegnern gefangen; nur dein Zug löst das Schlagen aus.',
        fr: 'Coince une pièce ordinaire entre des ennemis ; seule ta pièce déplacée déclenche la capture.',
        es: 'Atrapa una pieza normal entre rivales; solo tu pieza movida provoca la captura.',
        it: 'Intrappola un pezzo normale tra nemici; la cattura scatta solo con il pezzo che hai mosso.',
        nl: 'Klem een gewoon stuk tussen vijanden; alleen je verplaatste stuk veroorzaakt de slag.',
        pl: 'Uwięź zwykłą bierkę między wrogami; zbicie wywołuje tylko ruszona przez ciebie bierka.',
        uk: 'Затисни звичайну фігуру між ворогами; побиття запускає лише твоя пересунута фігура.',
        ru: 'Зажми обычную фигуру между врагами; взятие запускает только твоя передвинутая фигура.',
        ja: '通常の駒を敵に挟んで取ろう。取れるのは自分が動かした駒で挟んだときだけ。',
        zh: '把普通棋子夹在敌子之间即可吃掉；只有刚移动的棋子能触发吃子。',
        ar: 'حاصر قطعة عادية بين قطع الخصم؛ لا يبدأ الالتقاط إلا بقطعتك التي حرّكتها.' } }
    ] });
  });
})();
