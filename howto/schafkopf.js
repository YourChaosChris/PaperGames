/* picture explanation */
(function () {
  // German-suited cards as on the table: C acorns, S grass, H hearts.
  function card(rank, suit) {
    const face = {};
    GermanCards.renderTall(face, { rank: rank, suit: suit });
    return '<span class="pc-card pc-card-small">' + face.innerHTML + "</span>";
  }
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "schafkopf", steps: [
      // picture: team trick piles total 61 card points
      { pics: Howto.tile("61","",32)+Howto.tile("","mark",30), t: { en: "With your side, take at least 61 of the 120 card points.", de: "Hol mit deiner Partei mindestens 61 der 120 Kartenpunkte.", fr: "Avec ton camp, prends au moins 61 des 120 points de cartes.", es: "Con tu bando, consigue al menos 61 de los 120 puntos de cartas.", it: "Con la tua squadra, fai almeno 61 dei 120 punti delle carte.", nl: "Haal met jouw partij minstens 61 van de 120 kaartpunten.", pl: "Zdobądź ze swoją stroną co najmniej 61 ze 120 punktów kart.", uk: "Набери зі своєю стороною щонайменше 61 зі 120 очок карт.", ru: "Набери со своей стороной не менее 61 из 120 очков карт.", ja: "味方と合わせてカード点120点中61点以上を取ろう。", zh: "与你的队伍拿到至少61张牌分（总分120）。", ar: "اجمع مع فريقك 61 نقطة على الأقل من أصل 120。" } },
      // picture: announce Sauspiel or pass; tap a card to play
      { pics: card(14,"S")+card(10,"H")+Howto.arrow()+card(10,"H"), t: { en: "Tap a game to announce it, or pass; during play, tap a card to lead or follow.", de: "Tippe ein Spiel zum Ansagen an oder passe; im Spiel tippst du eine Karte zum Ausspielen an.", fr: "Touche un jeu pour l’annoncer ou passe ; en jeu, touche une carte à jouer.", es: "Toca un juego para anunciarlo o pasa; durante la partida, toca una carta para jugarla.", it: "Tocca un gioco per annunciarlo o passa; durante il gioco tocca una carta.", nl: "Tik een spel aan om het te melden of pas; tik tijdens het spel een kaart aan.", pl: "Wybierz grę do zgłoszenia lub pasuj; potem dotknij karty, by ją zagrać.", uk: "Оголоси гру або пасуй; під час гри натисни карту, щоб зіграти.", ru: "Объяви игру или пасуй; во время игры нажми карту, чтобы сыграть.", ja: "ゲームを宣言するかパス。プレイ中はカードをタップして出します。", zh: "点按宣布一种玩法或过牌；游戏中点按牌来出牌或跟牌。", ar: "اضغط لعبة لإعلانها أو مرّر؛ أثناء اللعب اضغط ورقة للعبها。" } },
      // picture: Ober is trump although its printed suit is clubs
      { pics: card(12,"C")+Howto.sign("&gt;")+card(14,"C"), t: { en: "Obers and Unters are trumps, not their printed suits.", de: "Ober und Unter sind Trumpf und gehören nicht zu ihrer aufgedruckten Farbe.", fr: "Les Ober et Unter sont atouts, pas de leur couleur imprimée.", es: "Ober y Unter son triunfos, no pertenecen a su palo impreso.", it: "Ober e Unter sono briscole, non del seme stampato.", nl: "Ober en Unter zijn troef, niet hun afgedrukte soort.", pl: "Obers i Unters to atuty, nie ich nadrukowane kolory.", uk: "Обери й унтери — козирі, а не їхні надруковані масті.", ru: "Оберы и унтеры — козыри, а не их напечатанные масти.", ja: "OberとUnterは切り札で、印刷されたスートには属しません。", zh: "Ober和Unter是主牌，不属于牌面印的花色。", ar: "الأوبر والأونتر ورقتان رابحتان وليستا من فئتهما المطبوعة。" } }
    ] });
  });
})();
