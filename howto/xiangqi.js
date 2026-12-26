/* howto/xiangqi.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'xiangqi', steps: [
      // picture: Red General trapped with no safe point, or opponent has no legal point.
      { pics: Howto.grid(["♚..", "..♖", "♖.."],[],26)+Howto.tile("","mark",30), t: {
        en: 'Checkmate the General or leave the opponent with no legal move.',
        de: 'Schachmatt den General oder lass dem Gegner keinen legalen Zug.',
        fr: 'Fais échec et mat au général ou bloque tous les coups adverses.',
        es: 'Da jaque mate al general o deja al rival sin movimientos legales.',
        it: 'Dai scacco matto al generale o lascia l’avversario senza mosse legali.',
        nl: 'Zet de Generaal schaakmat of laat de tegenstander geen geldige zet.',
        pl: 'Daj mata Generałowi albo pozbaw przeciwnika legalnych ruchów.',
        uk: 'Постав генералю мат або залиш суперника без дозволених ходів.',
        ru: 'Поставь генералу мат или оставь соперника без допустимых ходов.',
        ja: '相手に合法な手がなくなるか、帥を詰ませよう。',
        zh: '将死将军，或让对手无棋可走。',
        ar: 'اكشف جنرال الخصم أو اتركه بلا نقلة قانونية.' } },
      // picture: Cannon at (2,1) jumps one piece at (2,2) to capture at (2,3).
      { pics: Howto.grid(["♖○●"],[],28)+Howto.arrow()+Howto.grid(["..♖"],[],28), t: {
        en: 'Tap your piece, then a legal point; pieces move by their own rules.',
        de: 'Tippe deine Figur und dann einen legalen Punkt; jede Figur zieht anders.',
        fr: 'Touche ta pièce, puis une case autorisée ; chaque pièce suit ses règles.',
        es: 'Toca tu pieza y luego un punto legal; cada pieza se mueve según sus reglas.',
        it: 'Tocca il tuo pezzo, poi un punto consentito; ogni pezzo segue le proprie regole.',
        nl: 'Tik op je stuk en daarna op een toegestane plek; elk stuk beweegt volgens eigen regels.',
        pl: 'Dotknij swojej bierki, a potem dozwolonego punktu; każda bierka porusza się według własnych zasad.',
        uk: 'Торкнися своєї фігури, а потім дозволеної точки; кожна фігура ходить за своїми правилами.',
        ru: 'Нажми на свою фигуру, затем на допустимую точку; каждая фигура ходит по-своему.',
        ja: '自分の駒、次に移動先をタップ。駒ごとのルールに従って動かそう。',
        zh: '点击己方棋子，再点击合法位置；每种棋子都有自己的走法。',
        ar: 'اضغط على قطعتك ثم نقطة مسموحة؛ لكل قطعة قواعد حركة خاصة بها.' } },
      // picture: Cannon at (2,1), screen at (2,2), enemy at (2,3); no screen means no capture.
      { pics: Howto.grid(["♖○●"],[],26)+Howto.arrow()+Howto.grid(["..♖"],[],26)+Howto.sign("|")+Howto.grid(["♖.●"],[],26)+Howto.tile("","shut",30), t: {
        en: 'The cannon captures only by jumping exactly one piece.',
        de: 'Die Kanone schlägt nur, wenn sie genau eine Figur überspringt.',
        fr: 'Le canon capture en sautant exactement une pièce.',
        es: 'El cañón captura saltando exactamente una pieza.',
        it: 'Il cannone cattura saltando esattamente un pezzo.',
        nl: 'Het kanon slaat alleen door precies één stuk te springen.',
        pl: 'Armata zbija tylko przez przeskoczenie dokładnie jednej bierki.',
        uk: 'Гармата б’є, лише перестрибнувши рівно одну фігуру.',
        ru: 'Пушка бьёт, только перепрыгнув ровно одну фигуру.',
        ja: '砲は駒をちょうど1つ飛び越えて取る。',
        zh: '炮只能隔着恰好一枚棋子吃子。',
        ar: 'لا يلتقط المدفع إلا بالقفز فوق قطعة واحدة بالضبط.' } }
    ] });
  });
})();
