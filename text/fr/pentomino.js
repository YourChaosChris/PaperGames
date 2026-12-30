// text/fr/pentomino.js
// Rules and history texts of pentomino (fr). Loaded by pentomino-rules.html and pentomino-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.fr, {
    pt_rules_title: "Puzzle pentomino – règles",
    pt_rules_intro: "Remplissez un rectangle avec des pièces de cinq carrés.",
    pt_rules_basics_title: "Les règles",
    pt_term_pieces: "Les pièces",
    pt_rules_pieces: "Il existe exactement douze façons d'assembler cinq carrés bord à bord, si l'on compte comme identiques les formes tournées ou retournées. Chaque pièce porte sa lettre habituelle (F, I, L, N, P, T, U, V, W, X, Y, Z) et son propre motif noir et blanc.",
    pt_term_lay: "Poser",
    pt_rules_lay: "Choisissez une pièce sous le plateau. Tourner ↻ et Retourner ⇋ changent son orientation ; son point marque une case. Touchez la case où doit aller le point : si la pièce rentre, elle est posée. Touchez une pièce posée pour la reprendre. Pas besoin de glisser. S'il ne rentre pas avec le point à cet endroit, les autres cases de la pièce sont essayées sur cette case, dans un ordre fixe.",
    pt_term_free: "Placement libre",
    pt_rules_free: "Posez les pièces jusqu'à remplir le rectangle : tout remplissage compte. Facile : 5 pièces en 5 × 5. Moyen : 8 pièces en 5 × 8. Difficile : les 12 en 6 × 10, 5 × 12, 4 × 15 ou 3 × 20.",
    pt_term_fixed: "Pièces de départ imposées",
    pt_rules_fixed: "Sur 6 × 10, certaines pièces sont fixes (cadres intérieurs en pointillés) ; les autres s'y emboîtent d'une seule façon. Facile : 3 pièces à poser, Moyen : 5, Difficile : 7.",
    pt_term_pattern: "Remplir la forme",
    pt_rules_pattern: "Une forme au hasard apparaît, composée de 3 pièces (Facile), 4 (Moyen) ou 5 (Difficile) jointes côté à côté. Les cases noires sont bloquées. Posez exactement les pièces affichées sous le plateau pour remplir la forme. Chaque forme a une solution, et il n'y a pas de limite de temps.",
    pt_term_blocks: "Cases bloquées",
    pt_rules_blocks: "Un plateau de 7 × 7 avec neuf cases noires bloquées et un jeu de dix pièces : une pièce de 1, de 2, de 3 et de 4 cases et six pièces de cinq cases (L, N, P, T, U, Y). Ensemble, elles couvrent exactement les 40 cases libres. Chaque puzzle porte un numéro de 1 à 99999 : le même numéro donne toujours le même puzzle, vous pouvez donc le transmettre. Laissez le champ vide pour un numéro au hasard. Chaque puzzle a une solution, et il n’y a pas de limite de temps.",
    pt_term_help: "Indice",
    pt_rules_help: "L'indice marque où va la pièce suivante. Si une pièce posée bloque toute solution, il la nomme.",
    pt_rules_example_title: "Exemple",
    pt_rules_example: "Un plateau Facile résolu : cinq pièces remplissent le carré 5 × 5.",
    pt_history_title: "Histoire du puzzle pentomino",
    pt_history_early_title: "Dudeney et Golomb",
    pt_history_early_p1: "La plus ancienne énigme connue avec les douze pièces se trouve dans le livre de Henry Dudeney The Canterbury Puzzles, paru en 1907. Le nom « pentomino » vient du mathématicien Solomon Golomb, qui a commencé à décrire ces formes en 1953 ; la rubrique de jeux de Martin Gardner dans Scientific American les a fait connaître.",
    pt_history_count_title: "Les solutions comptées",
    pt_history_count_p1: "Combien de façons y a-t-il de remplir 6 × 10 ? C. B. et Jenifer Haselgrove l'ont calculé par ordinateur en 1960 : 2339, sans compter les copies tournées ou retournées d'une solution entière. Pour 5 × 12, il y en a 1010, pour 4 × 15, 368, et pour 3 × 20, seulement 2.",
    pt_history_blocks_title: "Cases bloquées",
    pt_history_blocks_p1: "Les puzzles où quelques cases d’un plateau sont bloquées et le reste est rempli de pièces faites de carrés remontent aux problèmes de pentominos du XXe siècle : en 1958, Dana Scott fit chercher par un ordinateur toutes les façons de remplir un plateau de 8 × 8 avec les douze pentominos autour d’un trou de 2 × 2 au centre. La variante proposée ici a son propre plateau de 7 × 7, son propre jeu de dix pièces et un numéro de puzzle qui décide quelles sont les neuf cases bloquées.",
  pentomino_sum_goal: "Remplis la forme avec les pièces.",
  pentomino_sum_step1: "Choisis une pièce sous le plateau.",
  pentomino_sum_step2: "Tourne-la ou retourne-la jusqu'à ce qu'elle tienne.",
  pentomino_sum_step3: "Touche le plateau pour la poser. Touche une pièce posée pour la reprendre.",
  pentomino_pic_turn: "La même pièce, tournée.",
  pentomino_sum_end: "Résolu quand rien n'est vide.",
  pentomino_pic_full: "Cinq pièces remplissent le carré."
});
I18n.markTextLoaded("fr");
