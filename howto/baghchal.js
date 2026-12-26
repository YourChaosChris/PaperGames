/* howto/baghchal.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'baghchal', steps: [
      // picture: Goats block every tiger; alternatively tigers capture enough goats to immobilize them.
      { pics: Howto.grid(["▲●.", "●●.", "..."],[],24)+Howto.tile("","mark",30), t: {
        en: 'Tigers win by trapping goats; goats win by blocking every tiger.',
        de: 'Tiger gewinnen, indem sie Ziegen fangen; Ziegen gewinnen, wenn sie alle Tiger blockieren.',
        fr: 'Les tigres gagnent en piégeant les chèvres ; les chèvres gagnent en bloquant tous les tigres.',
        es: 'Los tigres ganan atrapando cabras; las cabras ganan bloqueando a todos los tigres.',
        it: 'Le tigri vincono intrappolando le capre; le capre bloccando tutte le tigri.',
        nl: 'Tijgers winnen door geiten te vangen; geiten winnen door alle tijgers te blokkeren.',
        pl: 'Tygrysy wygrywają, chwytając kozy; kozy, blokując wszystkie tygrysy.',
        uk: 'Тигри перемагають, ловлячи кіз; кози — блокуючи всіх тигрів.',
        ru: 'Тигры побеждают, ловя коз; козы — блокируя всех тигров.',
        ja: '虎はヤギを捕まえると勝ち、ヤギはすべての虎を動けなくすると勝ち。',
        zh: '老虎困住山羊即获胜；山羊堵住所有老虎即获胜。',
        ar: 'تفوز النمور بحصار الماعز، ويفوز الماعز بمنع كل النمور من الحركة.' } },
      // picture: Place one goat on empty point, or move a piece one connected step.
      { pics: Howto.grid(["..."],[],26)+Howto.arrow()+Howto.grid([".●."],[],26)+Howto.sign("|")+Howto.grid(["●.."],[],24)+Howto.arrow()+Howto.grid([".●."],[],24), t: {
        en: 'Tap a goat to place it, or tap your piece and an allowed destination.',
        de: 'Tippe zum Setzen eine Ziege oder deinen Stein und ein erlaubtes Zielfeld.',
        fr: 'Touche une chèvre pour la poser, ou ta pièce puis une destination autorisée.',
        es: 'Toca una cabra para colocarla o tu pieza y un destino permitido.',
        it: 'Tocca una capra per posarla, oppure il tuo pezzo e una destinazione consentita.',
        nl: 'Tik op een geit om die te plaatsen, of op je stuk en een toegestane bestemming.',
        pl: 'Dotknij kozy, by ją postawić, albo swojej bierki i dozwolonego pola.',
        uk: 'Торкнися кози, щоб поставити її, або своєї фігури й дозволеного місця.',
        ru: 'Нажми на козу, чтобы поставить её, или на свою фигуру и допустимую цель.',
        ja: 'ヤギを置くならヤギを、移動なら自分の駒と行き先をタップ。',
        zh: '点击山羊放置，或点击己方棋子和允许的落点。',
        ar: 'اضغط على ماعز لوضعه، أو على قطعتك ووجهة مسموحة.' } },
      // picture: Tiger jumps over adjacent goat to empty connected point; goat is removed.
      { pics: Howto.grid(["▲●."],[],28)+Howto.arrow()+Howto.grid(["..▲"],[],28), t: {
        en: 'A tiger may jump a goat to an empty point beyond; capture is optional.',
        de: 'Ein Tiger darf über eine Ziege auf den freien Punkt dahinter springen; Schlagen ist freiwillig.',
        fr: 'Un tigre peut sauter par-dessus une chèvre vers un point vide ; la capture est facultative.',
        es: 'Un tigre puede saltar una cabra hasta un punto vacío; capturar es opcional.',
        it: 'Una tigre può saltare una capra fino a un punto vuoto; catturare è facoltativo.',
        nl: 'Een tijger mag over een geit naar een leeg punt springen; slaan is optioneel.',
        pl: 'Tygrys może przeskoczyć kozę na pusty punkt za nią; zbicie jest opcjonalne.',
        uk: 'Тигр може перестрибнути козу на вільну точку за нею; бити необов’язково.',
        ru: 'Тигр может перепрыгнуть козу на пустую точку за ней; брать необязательно.',
        ja: '虎はヤギを飛び越えて先の空点へ進める。取るかどうかは任意。',
        zh: '老虎可以跳过山羊落到后方空点；吃不吃都可以。',
        ar: 'يمكن للنمر القفز فوق ماعز إلى نقطة فارغة خلفه؛ والالتقاط اختياري.' } }
    ] });
  });
})();
