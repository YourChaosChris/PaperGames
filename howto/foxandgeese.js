/* howto/foxandgeese.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "foxandgeese", steps: [
      // picture: fox surrounded by geese
      { pics: Howto.grid([".●.", "●▲●", ".●."],[],28)+Howto.tile("","mark",30), t: {
        en: "As the fox, trap the geese or reduce them to two; as geese, trap the fox.",
        de: "Als Fuchs sperr die Gänse ein oder reduziere sie auf zwei; als Gänse sperr den Fuchs ein.",
        fr: "Renard, bloque les oies ou réduis-les à deux ; oies, bloque le renard.",
        es: "Como zorro, bloquea a las ocas o déjalas en dos; como oca, bloquea al zorro.",
        it: "Da volpe, blocca le oche o riducile a due; da oca, blocca la volpe.",
        nl: "Speel als vos: blokkeer de ganzen of breng ze tot twee; als gans: blokkeer de vos.",
        pl: "Jako lis zablokuj gęsi lub zostaw tylko dwie; jako gęsi zablokuj lisa.",
        uk: "Лисом заблокуй гусей або залиш лише двох; гусьми заблокуй лиса.",
        ru: "Лисой заблокируй гусей или оставь только двух; гусями заблокируй лиса.",
        ja: "キツネはガチョウを動けなくするか2羽まで減らし、ガチョウはキツネを囲もう。",
        zh: "狐狸要困住鹅或把鹅减到两只；鹅要困住狐狸。",
        ar: "بصفتك الثعلب، حاصر الإوز أو قلّله إلى اثنتين؛ وبصفتك الإوز، حاصر الثعلب."
      } },
      // picture: tap goose at d5, then empty d4
      { pics: Howto.grid(["...", ".●.", "..."],[],24)+Howto.arrow()+Howto.grid(["...", "...", ".●."],[],24), t: {
        en: "Tap a piece, then an empty point along a line.",
        de: "Tippe eine Figur und dann einen freien Punkt auf einer Linie an.",
        fr: "Touche une pièce, puis un point libre relié par une ligne.",
        es: "Toca una ficha y luego un punto vacío conectado.",
        it: "Tocca una pedina, poi un punto libero collegato da una linea.",
        nl: "Tik een stuk aan en daarna een leeg verbonden punt.",
        pl: "Dotknij pionka, a potem pustego połączonego punktu.",
        uk: "Торкнися фігури, а потім вільної точки на лінії.",
        ru: "Нажми на фигуру, затем на свободную точку по линии.",
        ja: "駒、次に線でつながった空き点をタップ。",
        zh: "点按棋子，再点线相连的空点。",
        ar: "اضغط على قطعة ثم نقطة فارغة متصلة بخط."
      } },
      // picture: goose at d5 may go d4, not d6
      { pics: Howto.grid(["●..", "...", "..."],[],24)+Howto.arrow()+Howto.grid(["...", "●..", "..."],[],24)+Howto.sign("|")+Howto.grid(["●..", "...", "..."],[],24)+Howto.arrow()+Howto.grid(["...", ".●.", "..."],[],24)+Howto.tile("","shut",30), t: {
        en: "Geese never move backward; the fox need not capture.",
        de: "Gänse ziehen nie zurück; der Fuchs muss nicht schlagen.",
        fr: "Les oies ne reculent jamais ; le renard n’est pas obligé de prendre.",
        es: "Las ocas nunca retroceden; el zorro no está obligado a capturar.",
        it: "Le oche non arretrano mai; la volpe non deve per forza catturare.",
        nl: "Ganzen gaan nooit achteruit; de vos hoeft niet te slaan.",
        pl: "Gęsi nigdy nie cofają się; lis nie musi zbijać.",
        uk: "Гуси не ходять назад; лис не зобов’язаний бити.",
        ru: "Гуси не ходят назад; лис не обязан брать.",
        ja: "ガチョウは後ろに進めず、キツネは取らなくてもいいよ。",
        zh: "鹅不能后退；狐狸不必吃子。",
        ar: "لا يتراجع الإوز، ولا يلزم الثعلب بالأسر."
      } }
    ] });
  });
})();
