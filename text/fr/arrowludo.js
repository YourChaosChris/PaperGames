// text/fr/arrowludo.js
// Rules and history texts of arrowludo (fr). Loaded by arrowludo-rules.html and arrowludo-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.fr, {
    arrowludo_rules_title: "Règles du Ludo à flèches",
    arrowludo_rules_intro: "Un Ludo avec un raccourci : le plateau a des flèches au milieu. Amenez vos quatre pions autour du parcours jusqu'à l'arrivée avant les autres.",
    arrowludo_rules_basics_title: "Les règles",
    arrowludo_term_ludo: "Comme le Ludo",
    arrowludo_rules_ludo: "Chaque joueur a 4 pions. Lancez le dé et avancez un pion du chiffre obtenu. Un pion n'entre en jeu que sur un 6, et un 6 donne un autre lancer (trois 6 de suite font perdre le tour). Arriver sur le pion d'un adversaire le renvoie à sa maison, sauf sur les cases sûres marquées. Deux pions d'une couleur sur une case forment un barrage que les adversaires ne peuvent ni occuper ni franchir. Pour l'arrivée, il faut un lancer exact.",
    arrowludo_term_arrow: "Les cases flèche",
    arrowludo_rules_arrow: "Chaque couleur a une case flèche : la 4e case après son départ, au bout intérieur de son bras, juste à côté du milieu. Les quatre cases flèche sont marquées d'une flèche qui pointe vers le milieu, et deux lignes avec des pointes de flèche traversent le plateau et relient les cases opposées.",
    arrowludo_term_flight: "Le vol",
    arrowludo_rules_flight: "Chaque fois qu'un pion termine son coup sur une case flèche – la sienne ou celle d'une autre couleur, au premier tour ou plus tard –, il vole aussitôt en diagonale par le milieu jusqu'à la case flèche opposée, à 26 cases. Dans la première moitié de son chemin (sa propre case flèche et la suivante), cela le fait avancer de 26 cases ; dans la seconde moitié, la case opposée est derrière lui : il vole en arrière et doit refaire ce morceau. Le vol s'arrête sur cette case et n'en déclenche pas un second. Un pion adverse sur la case flèche ou sur la case d'arrivée est renvoyé à la maison ; si deux pions adverses bloquent la case d'arrivée, vous ne pouvez pas faire ce coup. Un vol ne quitte jamais le parcours commun, donc aucun pion ne saute son chemin vers l'arrivée. Passer sur une case flèche sans s'y arrêter ne fait rien. Après un vol, la case flèche de départ, la case d'arrivée et la ligne entre elles restent marquées jusqu'au coup suivant.",
    arrowludo_term_players: "Joueurs",
    arrowludo_rules_players: "2 à 4 joueurs sur le plateau classique. Vous jouez une couleur, l'ordinateur joue les autres (Facile, Moyen ou Difficile), ou tout le monde joue sur un seul appareil. Le bouton Indice montre un bon coup pour votre lancer. Chaque couleur a sa propre forme, pour pouvoir jouer sans les couleurs : rouge un rond plein, vert un rond ouvert, jaune un triangle, bleu un carré ouvert.",
    arrowludo_history_title: "L'histoire du Ludo à flèches",
    arrowludo_history_origins_title: "Du Pachisi au Ludo",
    arrowludo_history_origins_p1: "Le Ludo est la forme moderne et simple du Pachisi, un jeu de course venu d'Inde, joué depuis de nombreux siècles. Les joueurs déplacent des pions sur un plateau en forme de croix, se renvoient les pions à la maison et courent vers le centre. Avec le temps, des familles et des joueurs du monde entier ont inventé des règles maison, dont des raccourcis par le milieu.",
    arrowludo_history_modern_title: "Le Ludo à flèches sur PaperGames",
    arrowludo_history_modern_p1: "Le Ludo à flèches est la version de PaperGames d'une vieille règle de famille : des cases flèche près du milieu envoient un pion à travers le plateau, tantôt en avant, tantôt en arrière. Le dessin du plateau et les textes sont les nôtres. Le Ludo ordinaire reste un jeu à part.",
  arrowludo_sum_goal: "Ramène tes quatre pions à la maison en premier.",
  arrowludo_sum_step1: "Lance le dé et déplace un pion.",
  arrowludo_sum_step2: "Un pion ne sort qu'avec un 6.",
  arrowludo_sum_step3: "Tu tombes sur un adversaire : il retourne au départ.",
  arrowludo_pic_enter: "Avec un 6, le pion sort.",
  arrowludo_pic_fly: "Tombe sur une case fléchée et vole vers celle d'en face.",
  arrowludo_sum_end: "Le premier qui a tous ses pions à la maison gagne."
});
I18n.markTextLoaded("fr");
