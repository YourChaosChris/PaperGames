/* howto/dreitafeln.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "dreitafeln", steps: [
      // picture: X wins board 1 and board 3
      { pics: Howto.grid(["●●●"],[],18)+Howto.sign("+")+Howto.grid(["●●●"],[],18)+Howto.tile("","mark",30), t: {
        en: "Win two of the three boards.",
        de: "Gewinn zwei der drei Tafeln.",
        fr: "Gagne deux des trois plateaux.",
        es: "Gana dos de los tres tableros.",
        it: "Vinci su due delle tre tavole.",
        nl: "Win twee van de drie borden.",
        pl: "Wygraj dwie z trzech plansz.",
        uk: "Виграй дві з трьох дощок.",
        ru: "Выиграй две из трёх досок.",
        ja: "3つの盤のうち2つを取ろう。",
        zh: "赢下三块棋盘中的两块。",
        ar: "افز بلوحين من الألواح الثلاثة."
      } },
      // picture: tap face-up 4, then free 4 on board
      { pics: Howto.tile("4","",32)+Howto.arrow()+Howto.grid(["...", "●..", "..."],[],22), t: {
        en: "Tap a face-up number card, then its free numbered field on a board.",
        de: "Tippe eine offene Zahlenkarte und dann ihr freies Zahlenfeld auf einer Tafel an.",
        fr: "Touche une carte visible, puis sa case libre numérotée sur un plateau.",
        es: "Toca una carta visible y luego su casilla numerada libre en un tablero.",
        it: "Tocca una carta scoperta, poi la casella libera con quel numero su una tavola.",
        nl: "Tik een open nummerkaart aan en daarna het vrije vak met dat nummer.",
        pl: "Dotknij odkrytej karty z numerem, a potem wolnego pola o tym numerze.",
        uk: "Торкнися відкритої карти з числом, а тоді вільної клітинки з цим числом.",
        ru: "Нажми на открытую карту с числом, затем на свободную клетку с этим числом.",
        ja: "表向きの数字カード、次に盤上の同じ番号の空きマスをタップ。",
        zh: "点按一张明牌，再点某块棋盘上对应编号的空格。",
        ar: "اضغط بطاقة رقم مكشوفة، ثم خانتها الفارغة ذات الرقم نفسه على لوحة."
      } },
      // picture: won board stays playable but next line does not count
      { pics: Howto.grid(["●●●", "...", "●●●"],[],20)+Howto.sign("= 1"), t: {
        en: "Three in a row wins that board permanently, but you may still play there.",
        de: "Drei in einer Reihe sichern die Tafel dauerhaft; du darfst dort weiterziehen.",
        fr: "Trois signes alignés gagnent définitivement le plateau, mais tu peux y jouer encore.",
        es: "Tres en línea ganan ese tablero para siempre, pero aún puedes jugar allí.",
        it: "Tre in fila vincono la tavola per sempre, ma puoi ancora giocare lì.",
        nl: "Drie op een rij winnen dat bord voorgoed, maar je mag er blijven spelen.",
        pl: "Trzy w rzędzie wygrywają planszę na stałe, lecz nadal możesz tam grać.",
        uk: "Три в ряд назавжди виграють дошку, але грати на ній можна далі.",
        ru: "Три в ряд навсегда выигрывают доску, но играть на ней можно дальше.",
        ja: "3つ並ぶとその盤の勝ちは確定。でもそこにも置けるよ。",
        zh: "三个连成一线就永久赢下该棋盘，但仍可在上面落子。",
        ar: "ثلاث علامات متتالية تفوز باللوحة نهائيًا، لكن يمكنك اللعب عليها بعدها."
      } }
    ] });
  });
})();
