// text/fr/matches.js
// Rules and history texts of matches (fr). Loaded by matches-rules.html and matches-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.fr, {
    mt_rules_title: "Énigmes d'allumettes – règles",
    mt_rules_intro: "Déplacez une ou deux allumettes pour rendre un calcul juste ou former des carrés.",
    mt_rules_basics_title: "Les règles",
    mt_term_move: "Déplacer",
    mt_rules_move: "Touchez une allumette : vous la prenez, et un cadre en tirets montre où elle était. Touchez ensuite une place libre (une ligne pointillée) pour l'y poser ; toucher son ancienne place la remet en place. Au-dessus des allumettes, vous voyez combien ne sont plus à leur place de départ.",
    mt_term_sums: "Calculs",
    mt_rules_sums: "Les chiffres sont faits d'allumettes comme sur une horloge numérique. Le signe a deux places : avec les deux allumettes c'est un plus, avec seulement celle qui est couchée un moins. À la fin, chaque chiffre et chaque signe doit avoir une forme valable, et le calcul doit être juste. Les nombres de deux chiffres ou plus ne commencent pas par 0.",
    mt_term_squares: "Carrés",
    mt_rules_squares: "La figure est faite de petits carrés. Formez exactement autant de petits carrés que l'énigme le demande ; chaque allumette doit faire partie d'au moins l'un d'eux : aucune allumette ne doit traîner seule.",
    mt_term_levels: "Niveaux",
    mt_rules_levels: "Facile : calculs à un chiffre avec 1 allumette ; carrés avec 1 ou 2 allumettes. Moyen : calculs avec des nombres à deux chiffres, 1 allumette ; carrés avec 2 allumettes. Difficile : calculs avec 2 allumettes ; carrés avec 2 allumettes et au plus deux solutions. 30 énigmes par niveau ; l'ordinateur a vérifié que chacune se résout avec exactement ce nombre d'allumettes et pas avec moins. Les énigmes résolues reçoivent une coche dans la liste.",
    mt_term_help: "Indice",
    mt_rules_help: "« Indice » marque une allumette et la place où elle doit aller. « Annuler » reprend la dernière étape ; « Recommencer » remet toutes les allumettes en place.",
    mt_rules_example_title: "Exemple",
    mt_rules_example: "Déplacez 1 allumette : 9 + 3 = 6 est faux. Prenez l'allumette en haut à droite du 9, qui devient un 5, et posez-la sur le 6, qui devient un 8 : 5 + 3 = 8.",
    mt_history_title: "Histoire des Énigmes d'allumettes",
    mt_history_matches_title: "De l'allumette à friction à l'allumette de sûreté",
    mt_history_matches_p1: "Les premières allumettes à friction ont été fabriquées en 1826 par le chimiste anglais John Walker, qui ne les a jamais fait breveter. Les premières allumettes à friction restaient dangereuses à l'usage. L'allumette de sûreté, qui ne s'allume que sur le frottoir de sa boîte, est venue de Suède : Gustaf Pasch a proposé en 1844 un frottoir séparé, et Johan Edvard Lundström a breveté l'allumette de sûreté en 1855 et l'a produite en grande quantité à Jönköping.",
    mt_history_puzzles_title: "Les allumettes en énigme",
    mt_history_puzzles_p1: "Bon marché et présentes dans chaque foyer, les allumettes sont vite devenues un matériau d'énigmes. Professor Hoffmann, pseudonyme d'Angelo John Lewis, leur a consacré tout un chapitre, « Puzzles with Lucifer Matches », dans son livre Puzzles Old and New, paru à Londres en 1893. Les calculs dans le style d'une horloge numérique sont une forme plus récente, apparue quand ces affichages se sont répandus. Les 90 énigmes d'ici ont été trouvées par ordinateur pour PaperGames.",
  matches_sum_goal: "Résous le problème en déplaçant des allumettes.",
  matches_sum_step1: "Touche une allumette pour la soulever.",
  matches_sum_step2: "Touche un endroit libre pour la poser.",
  matches_sum_step3: "Déplace seulement autant que l'indique la consigne.",
  matches_pic_wrong: "Cette somme est fausse.",
  matches_sum_end: "Résolu quand la somme ou les carrés sont corrects.",
  matches_pic_right: "Une allumette déplacée : c'est maintenant correct."
});
I18n.markTextLoaded("fr");
