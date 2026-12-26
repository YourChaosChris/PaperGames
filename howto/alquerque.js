/* howto/alquerque.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "alquerque", steps: [
      // picture: white takes last black piece
      { pics: Howto.grid(["●○."],[],28)+Howto.arrow()+Howto.grid(["..●"],[],28)+Howto.tile("","mark",30), t: {
        en: "Win by taking every enemy piece or blocking all its moves.",
        de: "Gewinn, indem du alle gegnerischen Steine schlägst oder jeden Zug blockierst.",
        fr: "Gagne en prenant tous les pions ennemis ou en bloquant leurs coups.",
        es: "Gana capturando todas las fichas rivales o bloqueando sus movimientos.",
        it: "Vinci catturando tutte le pedine nemiche o bloccando ogni loro mossa.",
        nl: "Win door alle vijandelijke stukken te slaan of hun zetten te blokkeren.",
        pl: "Wygraj, zbijając wszystkie pionki rywala lub blokując jego ruchy.",
        uk: "Переможи, побивши всі фігури суперника або заблокувавши його ходи.",
        ru: "Победи, взяв все фигуры соперника или заблокировав его ходы.",
        ja: "相手の駒を全部取るか、動けなくすれば勝ち。",
        zh: "吃掉所有对手棋子，或堵住对手的所有走法即可获胜。",
        ar: "افز بكل قطع الخصم أو امنع كل حركاته."
      } },
      // picture: tap white at c3, then empty c4
      { pics: Howto.grid(["...", "...", "●.."],[],24)+Howto.arrow()+Howto.grid(["...", ".●.", "..."],[],24), t: {
        en: "Tap one of your pieces, then a legal destination.",
        de: "Tippe einen eigenen Stein und dann ein erlaubtes Zielfeld an.",
        fr: "Touche un de tes pions, puis une destination autorisée.",
        es: "Toca una ficha tuya y luego un destino permitido.",
        it: "Tocca una tua pedina, poi una destinazione valida.",
        nl: "Tik een eigen stuk aan en daarna een toegestane bestemming.",
        pl: "Dotknij swojego pionka, a potem dozwolonego pola.",
        uk: "Торкнися своєї фігури, а тоді дозволеного поля.",
        ru: "Нажми на свою фишку, затем на разрешённое поле.",
        ja: "自分の駒、次に行ける場所をタップ。",
        zh: "点按己方棋子，再点可走的落点。",
        ar: "اضغط على قطعتك ثم على وجهة مسموحة."
      } },
      // picture: white jumps over black; continuation available
      { pics: Howto.grid(["●○..."],[],24)+Howto.arrow()+Howto.grid(["..●.."],[],24), t: {
        en: "Captures are compulsory, and a jumping piece must keep jumping.",
        de: "Schlagen ist Pflicht, und ein springender Stein muss weiterspringen.",
        fr: "La prise est obligatoire et un pion qui saute doit continuer.",
        es: "Capturar es obligatorio y una ficha que salta debe continuar.",
        it: "La cattura è obbligatoria e chi salta deve continuare.",
        nl: "Slaan is verplicht en een springend stuk moet doorgaan.",
        pl: "Bicie jest obowiązkowe, a pionek musi kontynuować skoki.",
        uk: "Бити обов’язково, а фігура має продовжувати стрибки.",
        ru: "Бить обязательно, а прыгающая фишка должна продолжать.",
        ja: "取れるなら必ず取り、続けて跳べるなら続けるよ。",
        zh: "能吃子就必须吃；跳吃后还能跳就要继续。",
        ar: "الأسر إجباري، والقطعة القافزة يجب أن تواصل القفز."
      } }
    ] });
  });
})();
