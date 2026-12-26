/* howto/admiralsgrid.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "admiralsgrid", steps: [
      // picture: own ships: A1–A5; enemy grid unknown
      { pics: Howto.grid(["■■■..", ".....", "..■■."],[],20)+Howto.arrow()+Howto.tile("","mark",30), t: {
        en: "Sink all five enemy ships.",
        de: "Versenk alle fünf gegnerischen Schiffe.",
        fr: "Coule les cinq navires ennemis.",
        es: "Hunde los cinco barcos enemigos.",
        it: "Affonda tutte e cinque le navi nemiche.",
        nl: "Laat alle vijf vijandelijke schepen zinken.",
        pl: "Zatop wszystkie pięć wrogich statków.",
        uk: "Потопи всі п’ять ворожих кораблів.",
        ru: "Потопи все пять вражеских кораблей.",
        ja: "敵の船を5隻すべて沈めよう。",
        zh: "击沉敌方全部五艘船。",
        ar: "أغرق السفن الخمس للخصم كلها."
      } },
      // picture: tap enemy C4 to fire
      { pics: Howto.grid(["...", "...", "..."],[],24)+Howto.arrow()+Howto.grid(["...", "...", "..●"],[],24), t: {
        en: "Feuer auf ein Feld im feindlichen Raster.",
        de: "Schieß auf ein Feld im feindlichen Gitter.",
        fr: "Tire sur une case de la grille adverse.",
        es: "Dispara a una casilla de la cuadrícula enemiga.",
        it: "Spara a una casella della griglia nemica.",
        nl: "Schiet op een vakje van het vijandelijke raster.",
        pl: "Strzel w pole na wrogiej planszy.",
        uk: "Стріляй у клітинку на ворожій сітці.",
        ru: "Стреляй по клетке на вражеской сетке.",
        ja: "敵の盤面のマスをタップして撃とう。",
        zh: "点按敌方网格中的一个格子开火。",
        ar: "أطلق النار على خانة في شبكة الخصم."
      } },
      // picture: C4 hit; next shot still one turn
      { pics: Howto.grid(["..■"],[],28)+Howto.arrow()+Howto.grid(["..▣"],[],28), t: {
        en: "A hit does not give you another shot.",
        de: "Ein Treffer gibt dir keinen Extraschuss.",
        fr: "Un tir réussi ne donne pas de tir bonus.",
        es: "Un acierto no te da otro disparo.",
        it: "Un colpo a segno non ti dà un altro tiro.",
        nl: "Een treffer geeft je geen extra schot.",
        pl: "Trafienie nie daje ci dodatkowego strzału.",
        uk: "Влучання не дає тобі додаткового пострілу.",
        ru: "Попадание не даёт тебе дополнительный выстрел.",
        ja: "命中しても追加で撃てないよ。",
        zh: "命中也不会让你多开一枪。",
        ar: "الإصابة لا تمنحك طلقة إضافية."
      } }
    ] });
  });
})();
