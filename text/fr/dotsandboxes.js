// text/fr/dotsandboxes.js
// Rules and history texts of dotsandboxes (fr). Loaded by dotsandboxes-rules.html and dotsandboxes-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.fr, {
    dotsandboxes_rules_title: "Règles de Points et Carrés",
    dotsandboxes_rules_intro: "Un rappel rapide de la façon dont PaperGames joue à Points et Carrés - utile si vous êtes rouillé ou si vous apprenez.",
    dotsandboxes_rules_basics_title: "L'idée de base",
    dotsandboxes_term_board: "Le plateau et le tracé des lignes",
    dotsandboxes_rules_board: "Avant la partie, vous choisissez le plateau : 4x4, 5x5, 6x6 ou 8x8 carrés (soit 5x5, 6x6, 7x7 ou 9x9 points) ; 6x6 est présélectionné. À votre tour, tracez une ligne - horizontale ou verticale - reliant deux points directement voisins. Les lignes du joueur 1 sont pleines, celles du joueur 2 en pointillés. Le joueur 1 commence toujours.",
    dotsandboxes_term_completing: "Compléter un carré",
    dotsandboxes_rules_completing: "Si la ligne que vous tracez est le quatrième et dernier côté d'un carré, ce carré est à vous : il est marqué de votre symbole (une croix pour le joueur 1, un cercle pour le joueur 2) et ajouté à votre score. Une seule ligne peut compléter deux carrés à la fois si c'est le dernier côté manquant pour les deux.",
    dotsandboxes_term_extra_turn: "Le tour supplémentaire",
    dotsandboxes_rules_extra_turn: "Compléter au moins un carré vous fait immédiatement rejouer. Cela peut s'enchaîner : si votre ligne suivante complète un autre carré, vous rejouez encore, et ainsi de suite tant que vous complétez des carrés. Le tour ne passe à votre adversaire que lorsque vous tracez une ligne qui ne complète rien.",
    dotsandboxes_rules_end_title: "Comment une partie se termine",
    dotsandboxes_term_win: "Gagner",
    dotsandboxes_rules_win: "La partie se termine une fois que toutes les lignes du plateau ont été tracées (tous les carrés appartiennent alors à quelqu'un : 16, 25, 36 ou 64). Celui qui possède le plus de carrés gagne.",
    dotsandboxes_term_draw: "Match nul",
    dotsandboxes_rules_draw: "Si les deux joueurs possèdent le même nombre de carrés, la partie est nulle. Sur le plateau 5x5 (25 carrés, un nombre impair), il ne peut pas y avoir de partie nulle.",
    dotsandboxes_term_resignation: "Abandon",
    dotsandboxes_rules_resignation: "Un joueur peut abandonner à tout moment, ce qui termine la partie immédiatement en faveur de l'adversaire.",
    dotsandboxes_history_title: "L'histoire de Points et Carrés",
    dotsandboxes_history_origins_title: "Un jeu français du XIXe siècle",
    dotsandboxes_history_origins_p1: "Points et Carrés a été décrit pour la première fois par écrit dans les années 1880 par le mathématicien français Édouard Lucas, aujourd'hui surtout connu pour ses travaux en théorie des nombres (dont les nombres de Lucas) et pour avoir inventé le casse-tête des Tours de Hanoï. Lucas a écrit sur ce jeu sous le nom français « la pipopipette ».",
    dotsandboxes_history_origins_p2: "Ne nécessitant qu'un crayon et une grille de points, le jeu s'est répandu comme la plupart des jeux de papier et crayon : de façon informelle, dans les salles de classe et les cahiers, bien avant que quiconque ne songe à le déposer comme marque ou à le fabriquer.",
    dotsandboxes_history_spread_title: "Devenir « Points et Carrés »",
    dotsandboxes_history_spread_p1: "Dans les pays anglophones, le jeu est devenu simplement connu sous le nom de « Dots and Boxes », le nom que la plupart des joueurs reconnaîtraient aujourd'hui, même si son histoire documentée remonte à la description française de Lucas au XIXe siècle.",
    dotsandboxes_history_modern_title: "Un sujet sérieux en théorie des jeux",
    dotsandboxes_history_modern_p1: "Malgré sa simplicité, Points et Carrés s'est révélé étonnamment riche en stratégie et est devenu un cas d'étude apprécié en théorie combinatoire des jeux. Le mathématicien Elwyn Berlekamp - avec John Conway et Richard Guy dans leur ouvrage de référence « Winning Ways for Your Mathematical Plays » - a formellement analysé la fin de partie du jeu, y compris la « stratégie du double croisement » (double-cross) et la « règle des longues chaînes » : l'idée qu'un joueur expérimenté sacrifie délibérément quelques carrés à la fin d'une chaîne pour garder le contrôle de qui sera forcé d'ouvrir la suivante.",
    dotsandboxes_history_modern_p2: "Berlekamp a ensuite consacré un livre entier au jeu, « The Dots and Boxes Game: Sophisticated Child's Play », détaillant à quel point une telle profondeur stratégique se cache derrière un jeu assez simple pour qu'un enfant l'apprenne en une minute.",
    dotsandboxes_term_preset: "Lignes de départ (en option)",
    dotsandboxes_rules_preset: "Sous « Lignes de départ », tu peux commencer avec quelques lignes ou beaucoup de lignes déjà tracées, à un endroit différent à chaque partie. Elles sont plus épaisses avec un point blanc, n'appartiennent à personne et comptent comme lignes tracées. Aucune case ne commence avec plus de deux côtés. Avec « Aucune », c'est le jeu normal.",
});
I18n.markTextLoaded("fr");
