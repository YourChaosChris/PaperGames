/* howto/romme.js: picture explanation. */
(function () {
  // Letters as on the table (German B D K); built when the guide is shown, so
  // that a language switch changes them too.
  const face = (rank) => Howto.card(CardFaces.label({ rank: rank, suit: "S" }));
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "romme", steps: [
      // picture: fewest hand cards; run 5♥ 6♥ 7♥
      { pics: Howto.card("5♥")+Howto.card("6♥")+Howto.card("7♥")+Howto.arrow()+Howto.tile("","mark",30), t: {
        en: "Get rid of your cards, then leave the fewest penalty points over the rounds.",
        de: "Werde deine Karten los und sammle über die Runden die wenigsten Minuspunkte.",
        fr: "Débarrasse-toi de tes cartes et cumule le moins de points de pénalité.",
        es: "Quédate sin cartas y suma menos puntos de penalización en las rondas.",
        it: "Sbarazzati delle carte e totalizza meno punti di penalità nei turni.",
        nl: "Raak je kaarten kwijt en houd over de rondes de minste strafpunten.",
        pl: "Pozbądź się kart i zbierz najmniej punktów karnych w rundach.",
        uk: "Позбудься карт і набери найменше штрафних очок за раунди.",
        ru: "Избавься от карт и набери меньше всех штрафных очков за раунды.",
        ja: "手札をなくし、ラウンド合計の失点を最少にしよう。",
        zh: "尽量打光手牌，并让各轮罚分总和最低。",
        ar: "تخلّص من أوراقك واجمع أقل نقاط جزاء عبر الجولات."
      } },
      // picture: tap stock, meld button, then discard
      { pics: Howto.card("")+Howto.arrow()+Howto.card("5♥")+Howto.card("6♥")+Howto.card("7♥")+Howto.arrow()+Howto.card("2♣"), t: {
        en: "Draw from the stock or discard pile, lay melds, then discard a card.",
        de: "Zieh vom Stapel oder Ablagestapel, leg Kombinationen aus und wirf eine Karte ab.",
        fr: "Pioche, pose des combinaisons, puis défausse une carte.",
        es: "Roba, baja combinaciones y luego descarta una carta.",
        it: "Pesca, cala combinazioni e poi scarta una carta.",
        nl: "Trek een kaart, leg combinaties neer en gooi daarna een kaart af.",
        pl: "Dobierz kartę, wykładaj układy, a potem odrzuć kartę.",
        uk: "Візьми карту, викладай комбінації, а потім скинь карту.",
        ru: "Возьми карту, выкладывай сочетания, затем сбрось карту.",
        ja: "山札か捨て札から引き、組を出してから1枚捨てよう。",
        zh: "从牌堆或弃牌堆摸牌，组成牌组后弃一张牌。",
        ar: "اسحب من الرزمة أو المهملات، كوّن مجموعات ثم ارمِ ورقة."
      } },
      // picture: first meld totals at least 40 in one turn
      { pics: () => face(11)+face(12)+face(13)+Howto.sign("+")+Howto.card("4♦")+Howto.card("4♣")+Howto.card("4♥")+Howto.sign("≥ 40")+Howto.tile("","mark",30), t: {
        en: "Your first meld must reach the points minimum in one turn.",
        de: "Deine erste Auslage muss in einem Zug den Punktwert erreichen.",
        fr: "Ta première pose doit atteindre le minimum en un seul tour.",
        es: "Tu primera combinación debe alcanzar el mínimo en un turno.",
        it: "La prima calata deve raggiungere il minimo in un solo turno.",
        nl: "Je eerste meld moet in één beurt de minimumwaarde halen.",
        pl: "Pierwszy układ musi osiągnąć minimum w jednej turze.",
        uk: "Перша комбінація має досягти мінімуму за один хід.",
        ru: "Первая выкладка должна набрать минимум за один ход.",
        ja: "最初の組は1ターンで最低点に達する必要があるよ。",
        zh: "首次亮牌必须在一回合内达到最低点数。",
        ar: "يجب أن تبلغ مجموعتك الأولى الحد الأدنى في دور واحد."
      } }
    ] });
  });
})();
