/* howto/oddone.js: three-step picture explanation. */
(function () {
  const G = Howto.grid;
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "oddone", steps: [
      { pics: G(["○○","○▲"]), t: { en: 'Find the card that differs from the others.', de: 'Finde die Karte, die anders ist als die anderen.', fr: 'Trouve la carte différente des autres.', es: 'Encuentra la carta distinta de las demás.', it: 'Trova la carta diversa dalle altre.', nl: 'Zoek de kaart die anders is dan de rest.', pl: 'Znajdź kartę różniącą się od pozostałych.', uk: 'Знайди картку, що відрізняється від інших.', ru: 'Найди карту, отличающуюся от остальных.', ja: 'ほかと違うカードを見つけます。', zh: '找出与其他卡片不同的一张。', ar: 'اعثر على البطاقة المختلفة عن البقية.' } },
      { pics: G(["○○○","○▲○"]), t: { en: 'Tap the odd card, then tap Next.', de: 'Tippe die andere Karte und dann Weiter an.', fr: 'Touche la carte différente, puis Suivant.', es: 'Toca la carta distinta y luego Siguiente.', it: 'Tocca la carta diversa, poi Avanti.', nl: 'Tik de afwijkende kaart en daarna Volgende.', pl: 'Dotknij innej karty, potem Dalej.', uk: 'Торкнись іншої картки, потім Далі.', ru: 'Нажми на отличающуюся карту, затем Далее.', ja: '違うカードをタップし、次へ進みます。', zh: '点选不同的卡片，再点下一题。', ar: 'اضغط البطاقة المختلفة ثم التالي.' } },
      { pics: G(["○○○","○○▲"]), t: { en: 'The shared trait can be group, shape, fill or number of shapes.', de: 'Gemeinsam sein können Gruppe, Form, Füllung oder Formenanzahl.', fr: 'Le point commun peut être le groupe, la forme, le remplissage ou le nombre.', es: 'Lo común puede ser grupo, forma, relleno o cantidad de figuras.', it: 'La cosa in comune può essere gruppo, forma, riempimento o numero.', nl: 'De overeenkomst kan groep, vorm, vulling of aantal vormen zijn.', pl: 'Wspólna cecha to grupa, kształt, wypełnienie lub liczba figur.', uk: 'Спільною ознакою може бути група, форма, заливка чи кількість.', ru: 'Общим может быть группа, форма, заливка или число фигур.', ja: '共通点は分類、形、塗り、図形の数の場合があります。', zh: '共同点可能是类别、形状、填充或图形数量。', ar: 'قد يكون وجه الشبه المجموعة أو الشكل أو التعبئة أو العدد.' } }
    ] });
  });
})();
