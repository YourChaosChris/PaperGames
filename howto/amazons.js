/* howto/amazons.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'amazons', steps: [
      // picture: One player has no legal queen move; the other wins.
      { pics: Howto.grid(["▲■.", "■■.", "..."],[],24)+Howto.tile("","mark",30), t: {
        en: 'Win by being the last player who can make a move.',
        de: 'Gewinn, wenn du als Letzter noch ziehen kannst.',
        fr: 'Gagne en étant le dernier joueur à pouvoir jouer.',
        es: 'Gana quien sea el último jugador que pueda mover.',
        it: 'Vinci se sei l’ultimo giocatore che può muovere.',
        nl: 'Win als jij als laatste nog een zet kunt doen.',
        pl: 'Wygrywasz, jeśli jako ostatni możesz wykonać ruch.',
        uk: 'Перемагай, якщо останнім можеш зробити хід.',
        ru: 'Побеждает тот, кто последним может сделать ход.',
        ja: '最後まで手を打てるプレイヤーになれば勝ち。',
        zh: '成为最后一个还能走棋的玩家即可获胜。',
        ar: 'افز إذا كنت آخر لاعب يستطيع التحرك.' } },
      // picture: Tap amazon, empty destination, then empty arrow target.
      { pics: Howto.grid(["...", "...", "●.."],[],24)+Howto.arrow()+Howto.grid(["..●", "...", "..."],[],24), t: {
        en: 'Tap your amazon, tap an empty destination, then tap an empty square to burn.',
        de: 'Tippe deine Amazone, ein freies Zielfeld und dann ein freies Feld zum Verbrennen.',
        fr: 'Touche ton amazone, une destination vide, puis une case vide pour tirer une flèche.',
        es: 'Toca tu amazona, un destino vacío y luego una casilla vacía para disparar.',
        it: 'Tocca la tua amazzone, una destinazione vuota, poi una casella vuota per scoccare.',
        nl: 'Tik op je amazone, een lege bestemming en daarna op een leeg veld om een pijl te schieten.',
        pl: 'Dotknij amazonki, pustego celu, a potem pustego pola, by wystrzelić strzałę.',
        uk: 'Торкнися своєї амазонки, вільного місця призначення, а потім порожньої клітинки для пострілу.',
        ru: 'Нажми на свою амазонку, пустую цель, затем на пустую клетку, чтобы выстрелить.',
        ja: '自分のアマゾン、空きマス、矢を射る空きマスの順にタップ。',
        zh: '依次点击己方亚马逊棋子、空目标格和空格来射箭。',
        ar: 'اضغط على أمازونتك ثم وجهة فارغة ثم مربع فارغ لإطلاق السهم.' } },
      // picture: Arrow is placed from destination and permanently blocks its target cell.
      { pics: Howto.grid(["..●", "...", "..."],[],24)+Howto.arrow()+Howto.grid(["..●", ".■.", "..."],[],24), t: {
        en: 'The arrow is shot from your amazon’s new square and blocks that square forever.',
        de: 'Der Pfeil fliegt vom neuen Feld deiner Amazone und sperrt das Zielfeld dauerhaft.',
        fr: 'La flèche part de la nouvelle case de ton amazone et bloque définitivement la case visée.',
        es: 'La flecha sale de la nueva casilla de tu amazona y bloquea esa casilla para siempre.',
        it: 'La freccia parte dalla nuova casella della tua amazzone e blocca per sempre quella colpita.',
        nl: 'De pijl wordt vanaf het nieuwe veld van je amazone geschoten en blokkeert dat veld voorgoed.',
        pl: 'Strzała leci z nowego pola amazonki i blokuje pole trafienia na zawsze.',
        uk: 'Стріла летить з нового місця амазонки й назавжди блокує цільову клітинку.',
        ru: 'Стрела летит с нового места амазонки и навсегда блокирует клетку попадания.',
        ja: '矢は移動後のアマゾンの位置から放たれ、狙ったマスを永久に塞ぐ。',
        zh: '箭从亚马逊棋子的落点射出，并永久封住目标格。',
        ar: 'ينطلق السهم من موقع أمازونتك الجديد ويسدّ المربع المستهدف إلى الأبد.' } }
    ] });
  });
})();
