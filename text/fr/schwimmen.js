// text/fr/schwimmen.js
// Rules and history texts of schwimmen (fr). Loaded by schwimmen-rules.html and schwimmen-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.fr, {
    sudoku_rules_basics_title: "L'idée de base",
    schwimmen_rules_title: "Règles du Trente-et-un",
    schwimmen_rules_intro: "Comment PaperGames joue au Trente-et-un, appelé Schwimmen ou Schnauz dans les pays germanophones.",
    schwimmen_term_setup: "Cartes et joueurs",
    schwimmen_rules_setup: "Un jeu de 32 cartes (du Sept à l'As dans quatre couleurs), 2 à 6 joueurs. Chacun reçoit trois cartes, et trois autres sont posées face visible au milieu.",
    schwimmen_term_values: "Compter une main",
    schwimmen_rules_values: "Du Sept au Dix, les cartes valent leurs points, le Valet, la Dame et le Roi 10 chacun, l'As 11. Une main ne compte que les cartes d'UNE couleur - la meilleure que vous ayez. Le maximum est 31 : un As et deux cartes à dix points de la même couleur. Trois cartes de même valeur, par exemple trois Rois, valent 30,5 ; trois As valent 31. Votre propre total est toujours affiché sous vos cartes.",
    schwimmen_term_turn: "Votre tour",
    schwimmen_rules_turn: "Faites exactement une chose : échanger une de vos cartes contre une carte du milieu, échanger vos trois cartes contre le milieu, passer ou frapper. Si tous les joueurs passent à la suite, les cartes du milieu sont mises de côté et remplacées par trois nouvelles de la pioche.",
    schwimmen_term_knock: "Frapper",
    schwimmen_rules_knock: "Frappez quand vous estimez votre main assez bonne. Chacun des autres joueurs joue alors encore exactement une fois, puis toutes les mains sont montrées. On ne peut frapper qu'une fois par manche.",
    schwimmen_term_31: "Trente-et-un",
    schwimmen_rules_31: "Celui qui atteint exactement 31 - même avec les cartes distribuées - abat aussitôt, et tous les autres perdent une vie.",
    schwimmen_term_lives: "Vies et nage",
    schwimmen_rules_lives: "Chacun commence avec trois vies, représentées par des cercles pleins. Après l'abattage, le total le plus faible perd une vie ; en cas d'égalité, tous les concernés en perdent une. Un joueur sans vie « nage » et continue de jouer ; s'il perd encore une fois, il est éliminé. Le dernier joueur restant gagne. Si les derniers sont éliminés ensemble, la partie est nulle.",
    schwimmen_term_variant: "La version jouée ici",
    schwimmen_rules_variant: "Le Trente-et-un se joue avec beaucoup de règles maison. Ici on peut frapper dès le premier tour, et si le milieu doit être remplacé alors qu'il reste moins de trois cartes dans la pioche, la manche se termine aussitôt par l'abattage.",
    schwimmen_history_title: "L'histoire du Trente-et-un",
    schwimmen_history_origins_title: "Un vieux nombre cible",
    schwimmen_history_origins_p1: "Des jeux de cartes où l'on vise un total de 31 sont connus en Europe depuis des siècles, et ce nombre apparaît dans plusieurs jeux sans lien entre eux. Le jeu à trois cartes joué ici appartient aux jeux dits de commerce, où l'on améliore sa main en échangeant des cartes avec une réserve commune au milieu.",
    schwimmen_history_origins_p2: "Personne ne sait qui l'a joué le premier sous sa forme actuelle. Comme la plupart des jeux de cartes populaires, il s'est répandu en se jouant plutôt qu'en s'écrivant, et ses règles sont passées de table en table avec de petites différences locales.",
    schwimmen_history_names_title: "Nager, frapper, Scat",
    schwimmen_history_names_p1: "Dans les pays germanophones, le jeu s'appelle Schwimmen, Schnauz, Knack ou simplement 31 ; dans les pays anglophones, Thirty-One ou Scat. Le nom allemand vient du joueur qui a perdu toutes ses vies et « nage » pendant une dernière manche.",
    schwimmen_history_names_p2: "Autrefois, on comptait les vies avec des pièces ou des allumettes devant chaque joueur. PaperGames les montre sous forme de cercles pleins et vides, pour que l'état du jeu reste clair sur un écran noir et blanc.",
  schwimmen_sum_goal: "Réunis la main qui vaut le plus de points, au mieux 31.",
  schwimmen_sum_step1: "Seules les cartes d'une même couleur comptent : l'as vaut 11, le valet, la dame et le roi valent 10.",
  schwimmen_sum_step2: "À ton tour, échange une carte ou les trois avec le milieu.",
  schwimmen_sum_step3: "Ou bien tu passes, ou tu frappes : les autres jouent alors encore un tour.",
  schwimmen_pic_score: "Trois piques : 31 points.",
  schwimmen_pic_swap: "En haut : le milieu. Puis ta main avant et après avoir pris le 10.",
  schwimmen_sum_end: "La main la plus faible perd une vie. Le dernier en jeu gagne."
});
I18n.markTextLoaded("fr");
