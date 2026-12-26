/* howto/sternjagd.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "sternjagd", steps: [
      // picture: player has 1 star; rival has 2
      { pics: Howto.tile("★","",32)+Howto.sign("&lt;")+Howto.tile("★★","",32)+Howto.tile("","mark",30), t: {
        en: "Be the last player with stars.",
        de: "Bleib als Letzter mit Sternen im Spiel.",
        fr: "Sois le dernier avec des étoiles.",
        es: "Sé la última persona con estrellas.",
        it: "Resta l’ultimo con stelle.",
        nl: "Blijf als laatste met sterren over.",
        pl: "Pozostań ostatnim graczem z gwiazdkami.",
        uk: "Залишся останнім гравцем із зірками.",
        ru: "Останься последним игроком со звёздами.",
        ja: "星が残る最後のプレイヤーになろう。",
        zh: "成为最后一个还有星星的玩家。",
        ar: "كن آخر لاعب تبقى لديه نجوم."
      } },
      // picture: roll 3, tap a ringed landing field
      { pics: Howto.die(3,30)+Howto.grid(["●...."],[],22)+Howto.arrow()+Howto.grid(["...●."],[],22), t: {
        en: "Roll the die, then tap a shown landing field.",
        de: "Würfle und tippe dann ein angezeigtes Zielfeld an.",
        fr: "Lance le dé, puis touche une case d’arrivée affichée.",
        es: "Tira el dado y toca un destino mostrado.",
        it: "Lancia il dado e tocca una destinazione mostrata.",
        nl: "Gooi de dobbelsteen en tik een getoond eindveld aan.",
        pl: "Rzuć kostką i dotknij wskazanego pola docelowego.",
        uk: "Кинь кубик і торкнися показаного поля приземлення.",
        ru: "Брось кубик и нажми на показанное поле назначения.",
        ja: "サイコロを振り、表示された着地点をタップ。",
        zh: "掷骰子后点按显示的落点。",
        ar: "ارمِ النرد ثم اضغط على خانة وصول معروضة."
      } },
      // picture: route passes rival; landing elsewhere means no catch
      { pics: Howto.grid(["●.○.."],[],22)+Howto.arrow()+Howto.grid(["...●."],[],22)+Howto.tile("","shut",30), t: {
        en: "You catch a rival only by ending on their field; passing over does nothing.",
        de: "Du fängst andere nur, wenn du auf ihrem Feld endest; Vorbeiziehen zählt nicht.",
        fr: "Tu attrapes un rival en finissant sur sa case ; passer dessus ne fait rien.",
        es: "Solo capturas al acabar en su casilla; pasar por encima no cuenta.",
        it: "Catturi un rivale solo fermandoti sulla sua casella; passarci sopra non vale.",
        nl: "Je vangt iemand alleen door op diens veld te eindigen; eroverheen gaan telt niet.",
        pl: "Łapiesz rywala tylko, kończąc na jego polu; samo przejście nic nie daje.",
        uk: "Ти ловиш суперника, лише завершивши хід на його полі.",
        ru: "Ты ловишь соперника, только закончив ход на его поле.",
        ja: "相手のマスで止まった時だけ捕まえられるよ。通過では何も起きない。",
        zh: "只有停在对手所在格才能抓到；路过不会发生什么。",
        ar: "تقبض على الخصم فقط إذا انتهيت في خانته؛ المرور فوقها لا يفعل شيئًا."
      } }
    ] });
  });
})();
