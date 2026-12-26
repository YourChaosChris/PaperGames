/* howto/viererzug.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "viererzug", steps: [
      // picture: four hearts in 2x2 square
      { pics: Howto.grid(["●●", "●●"],[],30)+Howto.tile("","mark",30), t: {
        en: "Make four in a row or a 2×2 square.",
        de: "Bilde vier in einer Reihe oder ein 2×2-Quadrat.",
        fr: "Aligne quatre pierres ou forme un carré 2×2.",
        es: "Alinea cuatro o forma un cuadrado de 2×2.",
        it: "Allinea quattro pedine o forma un quadrato 2×2.",
        nl: "Maak vier op een rij of een vierkant van 2×2.",
        pl: "Ułóż cztery w rzędzie lub kwadrat 2×2.",
        uk: "Збери чотири в ряд або квадрат 2×2.",
        ru: "Собери четыре в ряд или квадрат 2×2.",
        ja: "4つ並べるか、2×2の四角を作ろう。",
        zh: "连成四子一线或组成2×2方块即可获胜。",
        ar: "اصطف بأربعة أو كوّن مربعًا 2×2."
      } },
      // picture: tap field to place; later own stone then neighbor
      { pics: Howto.grid(["...", "...", "..."],[],24)+Howto.arrow()+Howto.grid(["...", ".●.", "..."],[],24), t: {
        en: "Tap an empty field to place; later tap your stone, then a free neighbour.",
        de: "Tippe zum Setzen ein freies Feld an; später Stein und freies Nachbarfeld.",
        fr: "Touche une case vide pour poser ; ensuite ton pion puis une case voisine libre.",
        es: "Toca un campo vacío para colocar; luego tu ficha y una vecina libre.",
        it: "Tocca un campo vuoto per piazzare; poi la pedina e una vicina libera.",
        nl: "Tik een leeg veld om te plaatsen; later je steen en een vrije buur.",
        pl: "Dotknij pustego pola, by postawić pionek; potem pionek i wolne sąsiednie pole.",
        uk: "Торкнися порожнього поля, щоб поставити камінь; потім каменя й сусіднє поле.",
        ru: "Нажми на пустое поле, чтобы поставить камень; затем камень и свободное соседнее.",
        ja: "空き場所に置き、次からは自分の石と空いた隣をタップ。",
        zh: "点按空格放子；之后点自己的棋子，再点空邻格。",
        ar: "اضغط خانة فارغة لوضع حجر؛ لاحقًا حجرَك ثم خانة مجاورة فارغة."
      } },
      // picture: diagonal step; no captures
      { pics: Howto.grid(["...", "...", "●.."],[],24)+Howto.arrow()+Howto.grid(["...", ".●.", "..."],[],24), t: {
        en: "Diagonal neighbouring moves are allowed, and stones are never captured.",
        de: "Diagonale Nachbarzüge sind erlaubt, Steine werden nie geschlagen.",
        fr: "Les déplacements diagonaux sont permis et les pions ne sont jamais pris.",
        es: "Se permite mover en diagonal y nunca se capturan fichas.",
        it: "Sono ammessi movimenti diagonali e le pedine non si catturano.",
        nl: "Diagonaal bewegen mag en stenen worden nooit geslagen.",
        pl: "Ruch po skosie jest dozwolony, a pionki nie są zbijane.",
        uk: "Діагональні ходи дозволені, камені не вибивають.",
        ru: "Ходить по диагонали можно, камни не снимаются.",
        ja: "斜めにも動けるよ。石は取られない。",
        zh: "可以斜着移动，棋子不会被吃掉。",
        ar: "الحركة قطريًا مسموحة ولا تُؤسر الأحجار."
      } }
    ] });
  });
})();
