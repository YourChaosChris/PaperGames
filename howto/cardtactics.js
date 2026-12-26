/* howto/cardtactics.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: 'cardtactics', steps: [
      // picture: Two stones have crossed home; the opponent has fewer than two total.
      { pics: Howto.grid(["●●.", "...", "..."],[],24)+Howto.arrow()+Howto.tile("","mark",30), t: {
        en: 'Bring two of your stones home first, or leave the opponent with fewer than two total.',
        de: 'Bring zuerst zwei deiner Steine nach Hause oder lass dem Gegner weniger als zwei insgesamt.',
        fr: 'Ramène deux de tes pierres chez toi avant l’adversaire, ou réduis-le à moins de deux pierres.',
        es: 'Lleva primero dos piedras tuyas a casa o deja al rival con menos de dos en total.',
        it: 'Porta a casa per primo due pietre o lascia l’avversario con meno di due in tutto.',
        nl: 'Breng als eerste twee stenen thuis of laat de tegenstander minder dan twee stenen overhouden.',
        pl: 'Jako pierwszy sprowadź do domu dwa kamienie albo zostaw przeciwnikowi mniej niż dwa.',
        uk: 'Першим поверни додому два свої камені або залиш супернику менше двох загалом.',
        ru: 'Первым верни домой два своих камня или оставь сопернику меньше двух всего.',
        ja: '先に自分の石を2個ゴールさせるか、相手の石を合計2個未満にしよう。',
        zh: '先让两枚己方棋子回家，或让对手剩下不到两枚棋子。',
        ar: 'أعد حجرين من أحجارك إلى البيت أولًا، أو اترك للخصم أقل من حجرين إجمالًا.' } },
      // picture: Tap a stone, then a legal empty adjacent cell.
      { pics: Howto.grid(["...", "...", ".●."],[],24)+Howto.arrow()+Howto.grid(["...", ".●.", "..."],[],24), t: {
        en: 'Tap your stone, then a legal neighboring square.',
        de: 'Tippe deinen Stein und dann ein erlaubtes Nachbarfeld.',
        fr: 'Touche ta pierre puis une case voisine autorisée.',
        es: 'Toca tu piedra y luego una casilla vecina legal.',
        it: 'Tocca la tua pietra, poi una casella vicina consentita.',
        nl: 'Tik op je steen en daarna op een toegestane buurplek.',
        pl: 'Dotknij swojego kamienia, a potem dozwolonego sąsiedniego pola.',
        uk: 'Торкнися свого каменя, а потім дозволеної сусідньої клітинки.',
        ru: 'Нажми на свой камень, затем на допустимую соседнюю клетку.',
        ja: '自分の石、次に移動可能な隣のマスをタップ。',
        zh: '点击己方棋子，再点击合法的相邻格。',
        ar: 'اضغط على حجرك ثم مربع مجاور مسموح.' } },
      // picture: Stone reaches far row and leaves board; enemy stone there is removed.
      { pics: Howto.grid(["...", ".●.", "..."],[],24)+Howto.arrow()+Howto.grid(["...", "...", "..."],[],24)+Howto.sign("+1"), t: {
        en: 'Reach the far row to go home; an enemy there is captured.',
        de: 'Erreichst du die gegnerische Grundreihe, kommt dein Stein heim und schlägt dort einen Gegner.',
        fr: 'Atteins la rangée opposée pour rentrer chez toi ; une pierre ennemie qui s’y trouve est capturée.',
        es: 'Llega a la fila opuesta para volver a casa; allí capturas cualquier piedra rival.',
        it: 'Raggiungi la fila opposta per tornare a casa; lì catturi un’eventuale pietra nemica.',
        nl: 'Bereik de overkant om thuis te komen; een vijand daar wordt geslagen.',
        pl: 'Dojdź do przeciwległego rzędu, by wrócić do domu; stojący tam wróg zostaje zbity.',
        uk: 'Дійди до протилежного ряду, щоб повернутися додому; ворожий камінь там буде побито.',
        ru: 'Дойди до противоположного ряда, чтобы вернуться домой; стоящий там враг будет взят.',
        ja: '相手側の端まで進めばゴール。そこにいる相手の石も取れる。',
        zh: '到达对面底线即可回家；底线上的敌子会被吃掉。',
        ar: 'بلوغ الصف البعيد يعيدك إلى البيت؛ والتقط أي حجر للخصم هناك.' } }
    ] });
  });
})();
