/* howto/seega.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "seega", steps: [
      // picture: white stones capture all black
      { pics: Howto.grid(["○○.", ".○.", "..."],[],24)+Howto.tile("","mark",30), t: {
        en: "Capture all your opponent’s stones.",
        de: "Schlag alle gegnerischen Steine.",
        fr: "Capture toutes les pierres adverses.",
        es: "Captura todas las piedras rivales.",
        it: "Cattura tutte le pedine avversarie.",
        nl: "Sla alle stenen van je tegenstander.",
        pl: "Zbij wszystkie kamienie rywala.",
        uk: "Захопи всі камені суперника.",
        ru: "Захвати все камни соперника.",
        ja: "相手の石をすべて取ろう。",
        zh: "吃掉对手的所有棋子。",
        ar: "استولِ على كل أحجار خصمك."
      } },
      // picture: tap two empty non-center squares
      { pics: Howto.grid(["...", "...", "..."],[],24)+Howto.arrow()+Howto.grid(["○..", "...", "..○"],[],24), t: {
        en: "Tap an empty square to place two stones per turn; later tap a stone, then its neighbour.",
        de: "Tippe pro Zug zwei freie Felder an; später einen Stein und sein Nachbarfeld.",
        fr: "Touche deux cases vides par tour, puis une pierre et sa case voisine.",
        es: "Toca dos casillas vacías por turno; luego una piedra y su vecina.",
        it: "Tocca due caselle vuote a turno, poi una pedina e la casella vicina.",
        nl: "Tik per beurt twee lege vakken aan; later een steen en het buurvak.",
        pl: "Dotknij dwóch pustych pól na turę, potem kamienia i sąsiedniego pola.",
        uk: "За хід торкнися двох порожніх клітин; потім каменя й сусідньої клітини.",
        ru: "За ход коснись двух пустых клеток, затем камня и соседней клетки.",
        ja: "置く段階では空きマスを2つ、後は石と隣のマスをタップ。",
        zh: "每回合点按两个空格放子；之后点棋子，再点相邻空格。",
        ar: "اضغط على خانتين فارغتين في كل دور، ثم حجرًا وخانته المجاورة."
      } },
      // picture: center empty during placing; first move enters
      { pics: Howto.grid(["...", "●..", "..."],[],24)+Howto.arrow()+Howto.grid(["...", ".●.", "..."],[],24), t: {
        en: "The centre stays empty while placing, then your first move must enter it.",
        de: "Beim Setzen bleibt die Mitte leer; dein erster Zug muss dorthin führen.",
        fr: "Le centre reste vide au placement ; ton premier coup doit y entrer.",
        es: "El centro queda vacío al colocar; tu primer movimiento debe entrar allí.",
        it: "Il centro resta vuoto durante il piazzamento; la prima mossa deve entrarci.",
        nl: "Het midden blijft leeg bij het plaatsen; je eerste zet moet daarheen.",
        pl: "Środek pozostaje pusty przy ustawianiu; pierwszy ruch musi tam wejść.",
        uk: "Під час розстановки центр порожній; перший хід має вести туди.",
        ru: "При расстановке центр пуст; первым ходом нужно войти туда.",
        ja: "配置中は中央を空け、移動の初手でそこに入るよ。",
        zh: "摆子时中央要空着；移动阶段第一步必须进入中央。",
        ar: "يبقى الوسط فارغًا أثناء الوضع، ويجب أن تدخل إليه في أول حركة."
      } }
    ] });
  });
})();
