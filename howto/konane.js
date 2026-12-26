/* howto/konane.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "konane", steps: [
      // picture: black at corner; white beside; empty beyond
      { pics: Howto.grid(["●○."],[],28)+Howto.arrow()+Howto.grid(["..●"],[],28)+Howto.tile("","mark",30), t: {
        en: "Leave your opponent with no legal jump.",
        de: "Lass deinem Gegner keinen möglichen Sprung.",
        fr: "Ne laisse aucun saut possible à l’adversaire.",
        es: "Deja a tu rival sin ningún salto legal.",
        it: "Lascia l’avversario senza salti legali.",
        nl: "Zorg dat je tegenstander niet meer kan springen.",
        pl: "Pozostaw przeciwnika bez legalnego skoku.",
        uk: "Залиш суперника без можливості стрибка.",
        ru: "Оставь соперника без возможного прыжка.",
        ja: "相手が跳べなくなるようにしよう。",
        zh: "让对手无路可跳。",
        ar: "اجعل خصمك بلا قفزة قانونية."
      } },
      // picture: black stone at b2 jumps to b4
      { pics: Howto.grid(["●○.."],[],26)+Howto.arrow()+Howto.grid(["..●."],[],26), t: {
        en: "Tap your stone, then its empty landing square.",
        de: "Tippe deinen Stein und dann das leere Landefeld an.",
        fr: "Touche ton pion, puis la case vide d’arrivée.",
        es: "Toca tu ficha y luego la casilla vacía de destino.",
        it: "Tocca la tua pedina, poi la casella vuota d’arrivo.",
        nl: "Tik je steen aan en daarna het lege landingsvak.",
        pl: "Dotknij swojego pionka, a potem pustego pola lądowania.",
        uk: "Торкнися свого каменя, а тоді порожнього поля приземлення.",
        ru: "Нажми на свой камень, затем на пустую клетку приземления.",
        ja: "自分の石、次に空いている着地点をタップ。",
        zh: "点按己方棋子，再点空的落点。",
        ar: "اضغط على حجرك ثم على خانة الهبوط الفارغة."
      } },
      // picture: black b2, white b3, empty b4; jump required
      { pics: Howto.grid(["●○."],[],28)+Howto.arrow()+Howto.grid(["..●"],[],28)+Howto.tile("","mark",30), t: {
        en: "If you can jump, you must; the same stone may jump again.",
        de: "Wenn du springen kannst, musst du; derselbe Stein darf weiter springen.",
        fr: "Si tu peux sauter, tu dois le faire ; le même pion peut continuer.",
        es: "Si puedes saltar, debes hacerlo; la misma ficha puede seguir saltando.",
        it: "Se puoi saltare, devi farlo; la stessa pedina può continuare.",
        nl: "Kun je springen, dan moet dat; dezelfde steen mag doorgaan.",
        pl: "Jeśli możesz skoczyć, musisz; ten sam pionek może skakać dalej.",
        uk: "Якщо можеш стрибнути, мусиш; той самий камінь може стрибати далі.",
        ru: "Если можешь прыгнуть, ты обязан; тот же камень может прыгать дальше.",
        ja: "跳べるなら必ず跳び、同じ石で続けてもいいよ。",
        zh: "能跳就必须跳；同一棋子还可以继续跳。",
        ar: "إذا استطعت القفز فعليك ذلك، ويمكن للحجر نفسه مواصلة القفز."
      } }
    ] });
  });
})();
