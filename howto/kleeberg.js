/* howto/kleeberg.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "kleeberg", steps: [
      // picture: hearts forming three adjacent diagonal
      { pics: Howto.grid(["●..", ".●.", "..●"],[],26)+Howto.tile("","mark",30), t: {
        en: "Make a straight line of three of your symbols.",
        de: "Bilde eine gerade Reihe aus drei eigenen Zeichen.",
        fr: "Aligne trois de tes symboles.",
        es: "Forma una línea recta con tres símbolos tuyos.",
        it: "Allinea tre simboli tuoi.",
        nl: "Maak een rechte lijn van drie eigen symbolen.",
        pl: "Ułóż trzy swoje symbole w jednej prostej linii.",
        uk: "Постав три свої символи в одну пряму лінію.",
        ru: "Составь прямую линию из трёх своих символов.",
        ja: "自分の印を3つ一直線に並べよう。",
        zh: "让自己的三个标记排成直线。",
        ar: "اصطف بثلاثة رموز من رموزك."
      } },
      // picture: tap open field, place heart
      { pics: Howto.grid(["...", "...", "..."],[],24)+Howto.arrow()+Howto.grid(["...", "...", ".●."],[],24), t: {
        en: "Tap an open field to place your symbol.",
        de: "Tippe ein offenes Feld an, um dein Zeichen zu setzen.",
        fr: "Touche une case ouverte pour y poser ton symbole.",
        es: "Toca un campo abierto para colocar tu símbolo.",
        it: "Tocca un campo aperto per posare il tuo simbolo.",
        nl: "Tik een open veld aan om je symbool te plaatsen.",
        pl: "Dotknij otwartego pola, by umieścić symbol.",
        uk: "Торкнися відкритого поля, щоб поставити символ.",
        ru: "Нажми на открытое поле, чтобы поставить символ.",
        ja: "置ける場所をタップして印を置こう。",
        zh: "点按开放格放下你的标记。",
        ar: "اضغط على خانة مفتوحة لوضع رمزك."
      } },
      // picture: upper field opens only when both supports filled
      { pics: Howto.grid(["...", "●●."],[],26)+Howto.arrow()+Howto.grid([".●.", "●●."],[],26), t: {
        en: "A field above the bottom row opens only when both fields below are filled.",
        de: "Ein Feld über der Grundreihe wird erst frei, wenn beide Felder darunter belegt sind.",
        fr: "Une case au-dessus du bas s’ouvre quand les deux cases dessous sont remplies.",
        es: "Una casilla se abre si las dos casillas de abajo están ocupadas.",
        it: "Un campo sopra la base si apre solo con entrambi i campi sotto occupati.",
        nl: "Een veld gaat pas open als de twee velden eronder gevuld zijn.",
        pl: "Pole wyżej otwiera się, gdy oba pola pod nim są zajęte.",
        uk: "Поле відкриється, коли обидва поля під ним будуть зайняті.",
        ru: "Поле выше открывается, когда оба поля под ним заняты.",
        ja: "下の2マスが埋まると、その上のマスに置けるよ。",
        zh: "下面两格都填上后，上方的格子才开放。",
        ar: "لا تُفتح الخانة العليا إلا بعد ملء الخانتين تحتها."
      } }
    ] });
  });
})();
