/* howto/forestvillage.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "forestvillage", steps: [
      // picture: village cards across habitats; 16 turns
      { pics: Howto.tile("⌂","",32)+Howto.tile("⌂","",32)+Howto.tile("⌂","",32)+Howto.sign("16"), t: {
        en: "Build a village worth the most points after 16 turns each.",
        de: "Bau bis nach je 16 Zügen das Dorf mit den meisten Punkten.",
        fr: "Construis le village qui rapporte le plus après 16 tours chacun.",
        es: "Construye la aldea con más puntos tras 16 turnos cada uno.",
        it: "Costruisci il villaggio con più punti dopo 16 turni a testa.",
        nl: "Bouw na elk 16 beurten het dorp met de meeste punten.",
        pl: "Zbuduj wioskę z największą liczbą punktów po 16 turach każdego gracza.",
        uk: "Збудуй село з найбільшою кількістю очок за 16 ходів кожного.",
        ru: "Построй деревню с наибольшим числом очков за 16 ходов каждого.",
        ja: "各自16ターン後に最も得点の高い村を作ろう。",
        zh: "各走16回合后，建造得分最高的村庄。",
        ar: "ابنِ القرية الأعلى نقاطًا بعد 16 دورًا لكل لاعب."
      } },
      // picture: tap a field, then a card and Build
      { pics: Howto.tile("▢","",32)+Howto.arrow()+Howto.tile("⌂","",32), t: {
        en: "Tap a reachable field to move and gather, then build one card or end your turn.",
        de: "Tippe ein erreichbares Feld an, sammle dort und bau eine Karte oder beende den Zug.",
        fr: "Touche un lieu accessible pour récolter, puis bâtis une carte ou termine ton tour.",
        es: "Toca un campo accesible para recoger y luego construye una carta o termina.",
        it: "Tocca un campo raggiungibile per raccogliere, poi costruisci una carta o termina.",
        nl: "Tik een bereikbaar veld aan om te verzamelen; bouw dan één kaart of stop.",
        pl: "Dotknij dostępnego pola, zbierz zasoby, a potem zbuduj kartę lub zakończ turę.",
        uk: "Торкнися доступного поля, збери ресурси, потім збудуй карту або заверши хід.",
        ru: "Нажми на доступное поле, собери ресурсы, затем построй карту или закончи ход.",
        ja: "行ける場所をタップして資源を集め、カードを建てるかターンを終えよう。",
        zh: "点按可到达的地块收集资源，再建一张牌或结束回合。",
        ar: "اضغط على حقل يمكن الوصول إليه لجمع الموارد، ثم ابنِ بطاقة أو أنهِ دورك."
      } },
      // picture: production card income starts every second turn
      { pics: Howto.sign("1")+Howto.tile("","shut",30)+Howto.sign("2")+Howto.tile("","mark",30), t: {
        en: "Production cards pay only at the start of every second turn, not when built.",
        de: "Produktionskarten zahlen erst zu Beginn jedes zweiten Zugs, nicht beim Bau.",
        fr: "Les cartes de production rapportent au début d’un tour sur deux, pas à la pose.",
        es: "Las cartas de producción pagan al inicio de cada dos turnos, no al construir.",
        it: "Le carte produzione danno risorse ogni due turni, non quando le costruisci.",
        nl: "Productiekaarten leveren pas aan het begin van elke tweede beurt op.",
        pl: "Karty produkcji dają zasoby co drugą turę, nie przy budowie.",
        uk: "Карти виробництва дають ресурси на початку кожного другого ходу.",
        ru: "Карты производства дают ресурсы в начале каждого второго хода, не при постройке.",
        ja: "生産カードの収入は建設時でなく、自分の2ターンごとに入るよ。",
        zh: "生产牌每隔一个自己的回合开始时才产出，不是建造时。",
        ar: "بطاقات الإنتاج تعطي الموارد في بداية كل دور ثانٍ، لا عند بنائها."
      } }
    ] });
  });
})();
