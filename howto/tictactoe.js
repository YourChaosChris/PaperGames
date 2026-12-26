/* howto/tictactoe.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "tictactoe", steps: [
      // picture: X X X across top row
      { pics: Howto.grid(["●●●", "○○.", "..."],[],24)+Howto.tile("","mark",30), t: {
        en: "Get three of your marks in a row.",
        de: "Bring drei deiner Zeichen in eine Reihe.",
        fr: "Aligne trois de tes signes.",
        es: "Alinea tres de tus marcas.",
        it: "Metti tre dei tuoi segni in fila.",
        nl: "Krijg drie van je tekens op een rij.",
        pl: "Ustaw trzy swoje znaki w jednej linii.",
        uk: "Постав три свої знаки в ряд.",
        ru: "Поставь три своих знака в ряд.",
        ja: "自分の印を3つ並べよう。",
        zh: "让自己的三个标记连成一线。",
        ar: "اصطف بثلاث علامات من علاماتك."
      } },
      // picture: tap empty center; X appears
      { pics: Howto.grid(["...", "...", "..."],[],24)+Howto.arrow()+Howto.grid(["...", ".●.", "..."],[],24), t: {
        en: "Tap an empty square to place your mark.",
        de: "Tippe ein leeres Feld an, um dein Zeichen zu setzen.",
        fr: "Touche une case vide pour y placer ton signe.",
        es: "Toca una casilla vacía para poner tu marca.",
        it: "Tocca una casella vuota per inserire il tuo segno.",
        nl: "Tik op een leeg vak om je teken te plaatsen.",
        pl: "Dotknij pustego pola, by wstawić swój znak.",
        uk: "Торкнися порожньої клітинки, щоб поставити знак.",
        ru: "Нажми на пустую клетку, чтобы поставить знак.",
        ja: "空いたマスをタップして印を置こう。",
        zh: "点按空格放下你的标记。",
        ar: "اضغط على خانة فارغة لوضع علامتك."
      } },
      // picture: X at top-left, center, bottom-right
      { pics: Howto.grid(["●.○", ".●.", "○.●"],[],24)+Howto.tile("","mark",30), t: {
        en: "A row can go across, down, or diagonally.",
        de: "Die Reihe darf waagerecht, senkrecht oder diagonal sein.",
        fr: "La ligne peut être horizontale, verticale ou diagonale.",
        es: "La línea puede ser horizontal, vertical o diagonal.",
        it: "La fila può essere orizzontale, verticale o diagonale.",
        nl: "De rij mag horizontaal, verticaal of diagonaal lopen.",
        pl: "Linia może biec w poprzek, w dół lub po skosie.",
        uk: "Ряд може бути горизонтальним, вертикальним або діагональним.",
        ru: "Ряд может быть горизонтальным, вертикальным или диагональным.",
        ja: "横・縦・斜めのどれでもいいよ。",
        zh: "横、竖、斜着连成一线都可以。",
        ar: "يمكن أن يكون الصف أفقيًا أو عموديًا أو قطريًا."
      } }
    ] });
  });
})();
