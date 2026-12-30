/* Card Duel: a card's numbers and a fight between two creatures (task 289). Checked by tests/rule-pictures.js. */
(function (K) {
  // A creature as cost, attack, life; no names, so no language is needed.
  const CARDDUEL = {
    example: { cost: 2, atk: 2, hp: 3 },
    fight: { before: [{ atk: 3, hp: 3 }, { atk: 2, hp: 4 }], after: [{ atk: 3, hp: 1 }, { atk: 2, hp: 1 }] }
  };
  function card(m) {
    let b = '<rect x="2" y="2" width="56" height="76" rx="6" fill="#fff" stroke="' + K.INK + '" stroke-width="2.5"/>';
    if (m.cost) b += '<circle cx="16" cy="17" r="11" fill="#fff" stroke="' + K.INK + '" stroke-width="2"/>' + K.text(16, 22, String(m.cost), 15);
    b += K.text(30, 62, m.atk + " / " + m.hp, 17);
    return K.svg(60, 80, b);
  }
  K.CARDDUEL = CARDDUEL;
  K.PICTURES["cardduel-card"] = () => card(CARDDUEL.example);
  K.PICTURES["cardduel-fight"] = () => K.pair(card(CARDDUEL.fight.before[0]) + card(CARDDUEL.fight.before[1]), card(CARDDUEL.fight.after[0]) + card(CARDDUEL.fight.after[1]));
})(typeof RulePictures !== "undefined" ? RulePictures : require("../rule-pictures.js"));
