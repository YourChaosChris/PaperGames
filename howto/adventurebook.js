/* howto/adventurebook.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "adventurebook", steps: [
      // picture: hero carries treasure back to entrance
      { pics: Howto.tile("◆","",32)+Howto.arrow()+Howto.tile("⇤","",32)+Howto.tile("","mark",30), t: {
        en: "Find the treasure and bring it back to the entrance.",
        de: "Finde den Schatz und bring ihn zum Eingang zurück.",
        fr: "Trouve le trésor et rapporte-le à l’entrée.",
        es: "Encuentra el tesoro y llévalo de vuelta a la entrada.",
        it: "Trova il tesoro e riportalo all’ingresso.",
        nl: "Vind de schat en breng hem terug naar de ingang.",
        pl: "Znajdź skarb i zanieś go z powrotem do wejścia.",
        uk: "Знайди скарб і принеси його назад до входу.",
        ru: "Найди сокровище и верни его ко входу.",
        ja: "宝を見つけて入口まで持ち帰ろう。",
        zh: "找到宝藏并把它带回入口。",
        ar: "اعثر على الكنز وأعده إلى المدخل."
      } },
      // picture: tap room direction button or fight action
      { pics: Howto.tile("↑","",32)+Howto.tile("→","",32)+Howto.sign("|")+Howto.die(5,30), t: {
        en: "Choose a room button to move, or a fight action when an enemy appears.",
        de: "Wähle eine Zimmer-Schaltfläche zum Gehen oder eine Kampfaktion beim Gegner.",
        fr: "Choisis un bouton de salle pour avancer, ou une action de combat face à un ennemi.",
        es: "Elige un botón de sala para moverte o una acción de combate ante un enemigo.",
        it: "Scegli un pulsante della stanza per muoverti o un’azione di lotta contro un nemico.",
        nl: "Kies een kamerknop om te gaan of een gevechtsactie bij een vijand.",
        pl: "Wybierz przycisk pokoju, by przejść, lub akcję walki przy wrogu.",
        uk: "Обери кнопку кімнати для переходу або дію бою, коли з’явиться ворог.",
        ru: "Выбери кнопку комнаты для перехода или действие боя при встрече с врагом.",
        ja: "部屋のボタンで移動し、敵が出たら戦闘行動を選ぼう。",
        zh: "点房间按钮移动；遇到敌人时选择战斗行动。",
        ar: "اختر زر الغرفة للتحرك، أو فعل القتال عند ظهور عدو."
      } },
      // picture: treasure in hand; hero must return to start
      { pics: Howto.tile("◆","",32)+Howto.tile("","shut",30)+Howto.sign("|")+Howto.tile("◆","",32)+Howto.arrow()+Howto.tile("⇤","",32)+Howto.tile("","mark",30), t: {
        en: "You win only after returning to the entrance with the treasure.",
        de: "Du gewinnst erst, wenn du mit dem Schatz zum Eingang zurückkehrst.",
        fr: "Tu gagnes seulement après être revenu à l’entrée avec le trésor.",
        es: "Solo ganas al volver a la entrada con el tesoro.",
        it: "Vinci solo tornando all’ingresso con il tesoro.",
        nl: "Je wint pas als je met de schat terug bent bij de ingang.",
        pl: "Wygrywasz dopiero po powrocie do wejścia ze skarbem.",
        uk: "Ти переможеш, лише повернувшись до входу зі скарбом.",
        ru: "Ты победишь, только вернувшись ко входу с сокровищем.",
        ja: "宝を持って入口に戻って初めて勝ちだよ。",
        zh: "带着宝藏回到入口才算获胜。",
        ar: "لا تفز إلا بعد العودة إلى المدخل ومعك الكنز."
      } }
    ] });
  });
})();
