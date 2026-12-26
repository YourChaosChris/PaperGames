/* howto/tablut.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'tablut', steps: [
      // picture: King reaches corner; attackers win by capturing king.
      { pics: Howto.grid(["..♔"],[],26)+Howto.arrow()+Howto.grid(["♔.."],[],26)+Howto.tile("","mark",30), t: {
        en: 'The king wins at a corner; attackers win by capturing him.',
        de: 'Der König gewinnt in einer Ecke; die Angreifer gewinnen, wenn sie ihn schlagen.',
        fr: 'Le roi gagne en atteignant un coin ; les assaillants gagnent en le capturant.',
        es: 'El rey gana al llegar a una esquina; los atacantes, al capturarlo.',
        it: 'Il re vince raggiungendo un angolo; gli attaccanti catturandolo.',
        nl: 'De koning wint door een hoek te bereiken; aanvallers door hem te slaan.',
        pl: 'Król wygrywa, docierając do narożnika; napastnicy, gdy go zbiją.',
        uk: 'Король перемагає, діставшись кута; нападники — побивши його.',
        ru: 'Король побеждает, достигнув угла; нападающие — взяв его.',
        ja: '王は隅に着けば勝ち、攻め手は王を取れば勝ち。',
        zh: '国王到达角落即获胜；进攻方吃掉国王即获胜。',
        ar: 'يفوز الملك ببلوغ زاوية، ويفوز المهاجمون بالتقاطه.' } },
      // picture: Slide piece along clear row or column to an empty square.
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
      // picture: Regular defender between two attackers is captured by the just-moved attacker.
      { pics: Howto.grid(["■○.■"],[],26)+Howto.arrow()+Howto.grid(["■.■."],[],26), t: {
        en: 'A regular piece is captured between enemies; only the piece just moved triggers it.',
        de: 'Eine normale Figur wird zwischen Gegnern gefangen; nur die gerade gezogene Figur löst es aus.',
        fr: 'Une pièce ordinaire est capturée entre des ennemis ; seule la pièce déplacée déclenche la capture.',
        es: 'Una pieza normal queda capturada entre rivales; solo la pieza recién movida lo activa.',
        it: 'Un pezzo normale viene catturato tra nemici; la cattura scatta solo col pezzo appena mosso.',
        nl: 'Een gewoon stuk wordt tussen vijanden geslagen; alleen het zojuist verplaatste stuk lokt dat uit.',
        pl: 'Zwykła bierka zostaje zbita między wrogami; wywołuje to tylko właśnie ruszona bierka.',
        uk: 'Звичайну фігуру б’ють між ворогами; це запускає лише щойно пересунута фігура.',
        ru: 'Обычную фигуру берут между врагами; это запускает только что передвинутая фигура.',
        ja: '通常の駒は敵に挟まれると取られる。直前に動かした駒で挟んだ場合だけ取れる。',
        zh: '普通棋子被敌子夹住就会被吃；只有刚移动的棋子能触发吃子。',
        ar: 'تُلتقط القطعة العادية بين قطعتين؛ ولا يفعّل ذلك إلا آخر قطعة تحركت.' } }
    ] });
  });
})();
