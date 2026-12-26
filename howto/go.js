/* howto/go.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'go', steps: [
      // picture: Both players pass in sequence; show territory around living groups.
      { pics: Howto.grid(["●●●○○", "●.●○.", "●●●○○"],[],20)+Howto.tile("","mark",30), t: {
        en: 'Have more territory when both players pass in a row.',
        de: 'Hab mehr Gebiet, wenn beide nacheinander passen.',
        fr: 'Aie plus de territoire quand les deux joueurs passent à la suite.',
        es: 'Ten más territorio cuando ambos jugadores pasen seguidos.',
        it: 'Abbi più territorio quando entrambi i giocatori passano di seguito.',
        nl: 'Heb meer gebied wanneer beide spelers na elkaar passen.',
        pl: 'Miej więcej terytorium, gdy obaj gracze spasują kolejno.',
        uk: 'Май більше території, коли обидва гравці поспіль пропустять хід.',
        ru: 'Имей больше территории, когда оба игрока пасуют подряд.',
        ja: '両者が続けてパスしたとき、より多くの陣地を持っていれば勝ち。',
        zh: '双方连续停着不走时，领地较多的一方获胜。',
        ar: 'امتلك مساحة أكبر عندما يمرّ كلا اللاعبين تباعًا.' } },
      // picture: Black taps an empty intersection to place a stone.
      { pics: Howto.grid(["...", "...", "..."],[],24)+Howto.arrow()+Howto.grid(["...", ".●.", "..."],[],24), t: {
        en: 'Tap an empty intersection to place a stone.',
        de: 'Tippe einen freien Schnittpunkt, um einen Stein zu setzen.',
        fr: 'Touche une intersection vide pour y poser une pierre.',
        es: 'Toca una intersección vacía para colocar una piedra.',
        it: 'Tocca un’intersezione vuota per posarvi una pietra.',
        nl: 'Tik op een leeg kruispunt om een steen te plaatsen.',
        pl: 'Dotknij pustego skrzyżowania, aby postawić kamień.',
        uk: 'Торкнися порожнього перетину, щоб поставити камінь.',
        ru: 'Нажми на пустое пересечение, чтобы поставить камень.',
        ja: '空いている交点をタップして石を置く。',
        zh: '点击空交叉点放置棋子。',
        ar: 'اضغط على تقاطع فارغ لوضع حجر.' } },
      // picture: A surrounded group with zero liberties is removed after the move.
      { pics: Howto.grid([".●.", "●○.", ".●."],[],24)+Howto.arrow()+Howto.grid([".●.", "●.●", ".●."],[],24), t: {
        en: 'A group with no liberties is removed after your move.',
        de: 'Eine Gruppe ohne Freiheiten wird nach deinem Zug vom Brett genommen.',
        fr: 'Un groupe sans liberté est retiré après ton coup.',
        es: 'Un grupo sin libertades se retira tras tu jugada.',
        it: 'Un gruppo senza libertà viene rimosso dopo la tua mossa.',
        nl: 'Een groep zonder vrijheden wordt na je zet verwijderd.',
        pl: 'Grupa bez oddechów zostaje zdjęta po twoim ruchu.',
        uk: 'Групу без свобод знімають з дошки після твого ходу.',
        ru: 'Группу без свобод снимают с доски после твоего хода.',
        ja: '呼吸点のないグループは、手を打ったあと盤から取り除かれる。',
        zh: '没有气的棋串会在你落子后被移除。',
        ar: 'تُزال المجموعة التي لا تملك أنفاسًا بعد نقلتك.' } }
    ] });
  });
})();
