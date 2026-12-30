// text/fr/linienwaechter.js
// Rules and history texts of linienwaechter (fr). Loaded by linienwaechter-rules.html and linienwaechter-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.fr, {
    sudoku_rules_basics_title: "L'idée de base",
    sudoku_term_goal: "L'objectif",
    sudoku_term_input: "Saisir les chiffres",
    sudoku_rules_end_title: "Terminer une grille",
    sudoku_term_win: "Résolue",
    sudoku_term_difficulty: "Difficulté",
    linienwaechter_rules_title: "Règles de Gardes de lignes",
    linienwaechter_rules_intro: "Un rappel rapide de la façon dont PaperGames joue à Gardes de lignes – utile si tu es rouillé ou que tu apprends.",
    linienwaechter_term_board: "Le plateau",
    linienwaechter_rules_board: "Les lignes épaisses divisent le plateau carré en autant de zones que le plateau a de lignes.",
    linienwaechter_rules_goal: "Place exactement un gardien dans chaque zone. Chaque puzzle généré par PaperGames a exactement une solution.",
    linienwaechter_term_lines: "La règle des lignes",
    linienwaechter_rules_lines: "Un gardien surveille toute sa ligne, toute sa colonne et ses deux diagonales, quelle que soit la distance. Deux gardiens ne peuvent pas se tenir sur une ligne que l'un d'eux surveille – il y a donc aussi exactement un gardien dans chaque ligne et chaque colonne.",
    linienwaechter_rules_input: "Appuie sur une case pour y placer un gardien et appuie à nouveau pour l'enlever. Deux gardiens qui se surveillent mutuellement, ou deux dans une même zone, sont affichés en blanc sur noir.",
    linienwaechter_rules_difficulty: "Facile utilise un plateau 6x6, Moyen 8x8 et Difficile 10x10.",
    linienwaechter_rules_hint: "Le bouton « Indice » marque d'abord un gardien qui ne fait pas partie de la solution. Si tous tes gardiens sont corrects, il place le prochain manquant. Les indices sont illimités ; un puzzle résolu avec des indices compte toujours comme une victoire.",
    linienwaechter_rules_win: "Le puzzle est résolu dès que chaque zone contient un gardien et que deux gardiens ne se surveillent pas.",
    linienwaechter_history_title: "L'histoire de Gardes de lignes",
    linienwaechter_history_origins_title: "Depuis l'échiquier",
    linienwaechter_history_origins_p1: "L'idée derrière Gardes de lignes est le problème des huit dames. Le compositeur d'échecs Max Bezzel l'a posé en 1848 : placer huit dames sur un échiquier de manière qu'aucune ne puisse en capturer une autre. Il y a 92 façons de le faire, et des mathématiciens comme Carl Friedrich Gauss s'y sont intéressés.",
    linienwaechter_history_origins_p2: "Une dame se déplace le long des lignes, colonnes et diagonales – exactement les lignes qu'un gardien surveille ici. Les gardiens de ce puzzle ne bougent jamais ; ils doivent seulement être placés.",
    linienwaechter_history_names_title: "Zones",
    linienwaechter_history_names_p1: "Gardes de lignes ajoute des zones au vieux puzzle : parmi les nombreuses façons de placer les gardiens, une seule met un gardien dans chaque zone. Les zones t'indiquent où commencer.",
    linienwaechter_history_names_p2: "Chaque puzzle est créé à neuf sur ton appareil : un placement valide est choisi, des zones grandissent autour, et le puzzle n'est conservé que si un solveur intégré trouve exactement une solution.",
  linienwaechter_sum_goal: "Mets exactement un garde dans chaque zone.",
  linienwaechter_sum_step1: "Touche une case pour placer un garde, touche encore pour le retirer.",
  linienwaechter_sum_step2: "Un garde surveille sa ligne, sa colonne et les deux diagonales.",
  linienwaechter_sum_step3: "Aucun garde ne doit se tenir sur une ligne surveillée.",
  linienwaechter_pic_watch: "Les croix montrent chaque case que ce garde surveille.",
  linienwaechter_sum_end: "Résolu quand chaque zone a un garde et qu'aucun n'en voit un autre.",
  linienwaechter_pic_solved: "Un plateau résolu : un garde par zone."
});
I18n.markTextLoaded("fr");
