/* howto/matches.js: three-step picture explanation. */
(function () {
  const G = Howto.grid;
  function eq() {
    return '<svg class="howto-svg" viewBox="0 0 174 58" width="174" height="58" aria-hidden="true" focusable="false"><rect x="1" y="1" width="172" height="56" fill="#fff" stroke="#141413" stroke-width="2"/><text x="87" y="23" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700" fill="#141413">9 + 3 = 6</text><path d="M52 31H122M116 26L123 31L116 36" fill="none" stroke="#141413" stroke-width="2"/><text x="87" y="51" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700" fill="#141413">5 + 3 = 8</text></svg>';
  }

  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "matches", steps: [
      { pics: G(["●..",".●.","..●"]), t: { en: 'Make the equation true by moving one or two matches.', de: 'Mach die Rechnung richtig, indem du ein oder zwei Hölzer umlegst.', fr: 'Rends le calcul juste en déplaçant une ou deux allumettes.', es: 'Corrige la operación moviendo una o dos cerillas.', it: 'Rendi giusta l’operazione spostando uno o due fiammiferi.', nl: 'Maak de som juist door één of twee lucifers te verplaatsen.', pl: 'Popraw działanie, przesuwając jedną lub dwie zapałki.', uk: 'Зроби рівність правильною, перемістивши одну або дві сірники.', ru: 'Исправь равенство, передвинув одну или две спички.', ja: 'マッチを1本か2本動かして式を正しくします。', zh: '移动一到两根火柴，让算式成立。', ar: 'صحّح المعادلة بنقل عود أو عودين.' } },
      { pics: G(["●○","○●"]), t: { en: 'Tap a match to pick it up, then tap a free dotted spot.', de: 'Tippe ein Holz an und dann einen freien gepunkteten Platz.', fr: 'Touche une allumette, puis un emplacement libre en pointillés.', es: 'Toca una cerilla y luego un lugar punteado libre.', it: 'Tocca un fiammifero, poi un punto libero tratteggiato.', nl: 'Tik een lucifer aan en daarna een vrije gestippelde plek.', pl: 'Dotknij zapałki, a potem wolnego kropkowanego miejsca.', uk: 'Торкнись сірника, а потім вільного пунктирного місця.', ru: 'Нажми на спичку, затем на свободное пунктирное место.', ja: 'マッチをタップし、空いた点線の場所をタップします。', zh: '点火柴，再点一个空的虚线位置。', ar: 'اضغط عودًا ثم موضعًا منقطًا فارغًا.' } },
      { pics: eq(), t: { en: 'In 9 + 3 = 6, move the 9’s top-right match to the 6: 5 + 3 = 8.', de: 'Bei 9 + 3 = 6 wird die 9 mit einem Holz zur 5 und die 6 zur 8.', fr: 'Dans 9 + 3 = 6, déplace le bâton en haut à droite du 9 vers le 6.', es: 'En 9 + 3 = 6, mueve el palillo superior derecho del 9 al 6.', it: 'In 9 + 3 = 6, sposta il fiammifero in alto a destra del 9 sul 6.', nl: 'Bij 9 + 3 = 6 verplaats je het lucifertje rechtsboven van 9 naar 6.', pl: 'W 9 + 3 = 6 przenieś górną prawą zapałkę z 9 na 6.', uk: 'У 9 + 3 = 6 перенеси верхній правий сірник із 9 до 6.', ru: 'В 9 + 3 = 6 перенеси верхнюю правую спичку из 9 к 6.', ja: '9 + 3 = 6では、9の右上のマッチを6へ移します。', zh: '在9 + 3 = 6中，把9右上方的火柴移到6上。', ar: 'في 9 + 3 = 6 انقل العود العلوي الأيمن من 9 إلى 6.' } }
    ] });
  });
})();
