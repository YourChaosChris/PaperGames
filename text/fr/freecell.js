// text/fr/freecell.js
// Rules and history texts of freecell (fr). Loaded by freecell-rules.html and freecell-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.fr, {
    freecell_rules_title: "Règles du jeu Patience aux quatre cases",
    freecell_rules_intro: "Un aide-mémoire rapide sur la façon dont PaperGames joue au jeu Patience aux quatre cases - utile si vous êtes rouillé, ou si vous apprenez.",
    freecell_rules_basics_title: "L'idée de base",
    freecell_term_layout: "La disposition",
    freecell_rules_layout: "Les 52 cartes sont distribuées face visible dans 8 colonnes de tableau dès le départ - quatre cartes de moins qu'un 7 complet dans les quatre dernières colonnes. Quatre cellules libres au-dessus des colonnes peuvent chacune contenir exactement une carte, et quatre fondations (une par couleur) se construisent de l'As au Roi.",
    freecell_term_tableau: "Déplacer les cartes",
    freecell_rules_tableau: "Une carte ne peut se poser sur une colonne du tableau que sur une carte exactement une valeur au-dessus et de la couleur opposée, ou sur n'importe quelle colonne vide. Une série de plusieurs cartes déjà empilées dans ce même ordre décroissant et alterné peut être déplacée d'un bloc comme un « supermouvement », jusqu'à une limite fixée par le nombre de cellules libres et de colonnes vides disponibles pour les relayer.",
    freecell_term_foundation: "Fondations",
    freecell_rules_foundation: "Une fondation n'accepte que sa propre couleur, en commençant par l'As et en montant d'une valeur à la fois. Une fois qu'une carte est sur une fondation, elle y reste - les fondations ne font que recevoir des cartes, elles ne les rendent jamais au tableau.",
    freecell_rules_end_title: "Terminer une partie",
    freecell_term_win: "Victoire",
    freecell_rules_win: "La partie est gagnée dès que les quatre fondations sont complètes, de l'As au Roi. Contrairement à la donne du Mahjong solitaire ici, une donne de Patience aux quatre cases est un simple mélange - l'immense majorité sont solubles, exactement comme dans le vrai jeu, mais PaperGames n'offre aucune garantie particulière pour une donne donnée.",
    freecell_history_title: "L'histoire du jeu Patience aux quatre cases",
    freecell_history_origins_title: "Un jeu de cartes à information ouverte",
    freecell_history_origins_p1: "Le jeu Patience aux quatre cases descend d'une famille de patiences de style « ouvert » ou « Baker's Game », remontant à au moins le début du 20e siècle, dans lesquelles chaque carte est distribuée face visible dès le tout premier coup - contrairement à la plupart des jeux de solitaire, rien n'est jamais caché, si bien qu'un joueur (ou un ordinateur) suffisamment habile peut en principe déterminer si une donne donnée est gagnable avant même de jouer un seul coup.",
    freecell_history_origins_p2: "Les cellules libres elles-mêmes - de petits espaces de rangement pour stationner temporairement des cartes individuelles - n'étaient pas nouvelles : des jeux plus anciens comme le Baker's Game en avaient déjà. L'apport de Paul Alfille a été de construire les colonnes du tableau en alternant les couleurs rouge et noire au lieu de suivre l'enseigne, et en 1978 il a programmé la première version informatique, pour le système PLATO, donnant au jeu le règlement pratiqué aujourd'hui.",
    freecell_history_spread_title: "Inclus avec Windows",
    freecell_history_spread_p1: "Le jeu Patience aux quatre cases est devenu un nom familier après que Microsoft l'a inclus avec Windows à partir de 1995, aux côtés du Solitaire et du Démineur, le faisant découvrir à des centaines de millions d'utilisateurs de PC qui ne l'avaient jamais rencontré auparavant - un peu comme le propre chemin vers la célébrité du Démineur.",
    freecell_history_spread_p2: "La version de Microsoft était livrée avec un ensemble fixe de 32 000 donnes numérotées plutôt qu'un mélange véritablement aléatoire à chaque fois, ce qui permettait aux joueurs de comparer leurs notes et de rejouer une donne précise - une convention que cette version d'PaperGames ne suit pas, générant au contraire un mélange réellement nouveau à chaque fois.",
    freecell_history_modern_title: "La donne qui gagne (presque) toujours",
    freecell_history_modern_p1: "Comme chaque carte est visible dès le début, le jeu Patience aux quatre cases se prête particulièrement bien à l'analyse informatique : sur les 32 000 donnes numérotées originales de Microsoft, des recherches exhaustives de solveurs ont montré que toutes sauf une - la donne numéro 11 982 - sont solubles, une anecdote que les passionnés du jeu évoquent encore des décennies plus tard.",
    freecell_history_modern_p2: "Des recherches ultérieures ont poussé l'analyse plus loin, confirmant que seule une poignée de donnes parmi le premier million de parties numérotées sont insolubles - ce qui explique pourquoi un simple mélange aléatoire, comme celui qu'utilise cette version, est un pari si sûr : les probabilités de tomber sur l'une de ces rares exceptions sont infimes.",
  freecell_sum_goal: "Place toutes les cartes sur les quatre bases.",
  freecell_sum_step1: "Dans une colonne, pose une carte sur une carte d'un rang de plus et d'une autre couleur.",
  freecell_sum_step2: "Chaque cellule libre peut contenir une carte.",
  freecell_sum_step3: "Les bases montent à partir de l'as, une par couleur.",
  freecell_pic_stack: "Le 8 rouge va sur le 9 noir.",
  freecell_pic_base: "As, puis 2 de trèfle.",
  freecell_sum_end: "Résolu lorsque les quatre bases sont complètes."
});
I18n.markTextLoaded("fr");
