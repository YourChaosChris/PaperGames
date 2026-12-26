/* howto/wallmaze.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'wallmaze', steps: [
      // picture: Pawn reaches a square in its goal row.
      { pics: Howto.grid(["...", ".●.", "..."],[],24)+Howto.arrow()+Howto.grid([".●.", "...", "..."],[],24)+Howto.tile("","mark",30), t: {
        en: 'Reach any square in your goal row.',
        de: 'Erreich ein beliebiges Feld deiner Zielreihe.',
        fr: 'Atteins n’importe quelle case de ta rangée d’arrivée.',
        es: 'Llega a cualquier casilla de tu fila objetivo.',
        it: 'Raggiungi una casella qualsiasi della tua fila obiettivo.',
        nl: 'Bereik een veld in je doelrij.',
        pl: 'Dojdź na dowolne pole swojego rzędu celu.',
        uk: 'Дістанься будь-якої клітинки свого цільового ряду.',
        ru: 'Дойди до любой клетки своего целевого ряда.',
        ja: '目標の列にあるマスならどこでも到達すれば勝ち。',
        zh: '到达目标行中的任意一格即可获胜。',
        ar: 'بلغ أي مربع في صف هدفك.' } },
      // picture: Tap neighboring square to move; in wall mode tap wall location and confirm.
      { pics: Howto.grid(["...", "...", ".●."],[],24)+Howto.arrow()+Howto.grid(["...", ".●.", "..."],[],24)+Howto.sign("|")+Howto.grid(["...", "■■.", ".●."],[],24), t: {
        en: 'Tap a neighboring square to move, or choose wall mode and place a wall.',
        de: 'Tippe zum Ziehen ein Nachbarfeld oder wähle den Mauer-Modus und setze eine Mauer.',
        fr: 'Touche une case voisine pour avancer, ou choisis le mode mur pour en poser un.',
        es: 'Toca una casilla vecina para moverte o elige el modo muro para colocar uno.',
        it: 'Tocca una casella vicina per muoverti oppure scegli la modalità muro e posane uno.',
        nl: 'Tik op een buurveld om te zetten, of kies de muurstand en plaats een muur.',
        pl: 'Dotknij sąsiedniego pola, by się ruszyć, albo wybierz tryb muru i postaw mur.',
        uk: 'Торкнися сусідньої клітинки для ходу або вибери режим стіни й постав її.',
        ru: 'Нажми на соседнюю клетку, чтобы пойти, или выбери режим стены и поставь стену.',
        ja: '隣のマスをタップして移動するか、壁モードを選んで壁を置こう。',
        zh: '点击相邻格移动，或选择墙模式放置一堵墙。',
        ar: 'اضغط على مربع مجاور للتحرك، أو اختر وضع الجدار وضع جدارًا.' } },
      // picture: Wall placement leaves a route to both goal rows.
      { pics: Howto.grid([".●.", "■■.", ".○."],[],24)+Howto.tile("","mark",30), t: {
        en: 'A wall cannot block the last remaining path to either goal row.',
        de: 'Eine Mauer darf den letzten Weg zu keiner Zielreihe versperren.',
        fr: 'Un mur ne peut pas bloquer le dernier chemin vers l’une ou l’autre rangée d’arrivée.',
        es: 'Un muro no puede bloquear el último camino a ninguna de las filas objetivo.',
        it: 'Un muro non può bloccare l’ultimo percorso verso nessuna delle due file obiettivo.',
        nl: 'Een muur mag het laatste pad naar geen van beide doelrijen blokkeren.',
        pl: 'Mur nie może zablokować ostatniej drogi do żadnego z rzędów celu.',
        uk: 'Стіна не може перекрити останній шлях до жодного цільового ряду.',
        ru: 'Стена не должна перекрывать последний путь к любому целевому ряду.',
        ja: 'どちらの目標列へも、最後に残った道を壁で塞ぐことはできない。',
        zh: '墙不能堵住通往任一目标行的最后一条路。',
        ar: 'لا يجوز للجدار سدّ آخر طريق إلى أي من صفّي الهدف.' } }
    ] });
  });
})();
