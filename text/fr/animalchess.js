// text/fr/animalchess.js
// Rules and history texts of animalchess (fr). Loaded by animalchess-rules.html and animalchess-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.fr, {
    animalchess_rules_title: "Échecs des animaux : règles",
    animalchess_rules_intro: "Comment PaperGames joue aux échecs des animaux (Dou Shou Qi).",
    animalchess_rules_basics_title: "L'idée de base",
    animalchess_term_board: "Le plateau",
    animalchess_rules_board: "Le plateau a 7 colonnes et 9 lignes. Au milieu se trouvent deux rivières de 2 cases sur 3. Au centre de chaque première ligne se trouve une tanière (une petite maison), entourée de trois pièges (cercles barrés).",
    animalchess_term_animals: "Les animaux",
    animalchess_rules_animals: "Chaque camp a huit animaux, du plus faible au plus fort : 1 rat, 2 chat, 3 chien, 4 loup, 5 léopard, 6 tigre, 7 lion, 8 éléphant. Les pièces blanches sont des disques blancs, les noires des disques noirs. Le nombre sur chaque pièce est son rang. Les blancs commencent.",
    animalchess_term_move: "Le déplacement",
    animalchess_rules_move: "À ton tour, déplace un animal d'une case horizontalement ou verticalement, jamais en diagonale. Aucun animal ne peut entrer dans sa propre tanière.",
    animalchess_term_capture: "La prise",
    animalchess_rules_capture: "Va sur un animal adverse de rang égal ou inférieur pour le prendre. Le rat peut aussi prendre l'éléphant, et l'éléphant peut prendre le rat.",
    animalchess_term_water: "L'eau",
    animalchess_rules_water: "Seul le rat peut aller dans l'eau. Aucune prise n'a lieu entre l'eau et la terre : un rat dans l'eau ne prend qu'un rat dans l'eau, et aucun animal à terre ne prend un rat dans l'eau.",
    animalchess_term_jump: "Le saut",
    animalchess_rules_jump: "Le lion et le tigre sautent tout droit par-dessus une rivière, horizontalement ou verticalement, et peuvent prendre à l'arrivée un animal de rang égal ou inférieur. Un rat de l'un ou l'autre camp qui nage sur le trajet empêche le saut.",
    animalchess_term_trap: "Les pièges",
    animalchess_rules_trap: "Un animal dans un piège adverse n'a plus de force : n'importe quel animal de ce camp peut le prendre. Tes propres pièges n'affectent pas tes animaux.",
    animalchess_rules_end_title: "Comment une partie se termine",
    animalchess_term_win: "Gagner",
    animalchess_rules_win: "Tu gagnes en amenant un animal dans la tanière adverse ou en prenant tous les animaux adverses. On peut abandonner à tout moment.",
    animalchess_term_draw: "Partie nulle",
    animalchess_rules_draw: "La partie est nulle quand un joueur ne peut plus jouer, quand la même position avec le même camp au trait apparaît pour la troisième fois, ou après 50 coups de chaque camp sans prise. Les deux derniers cas sont des règles PaperGames contre les allers-retours sans fin.",
    animalchess_rules_versions_title: "La version jouée ici",
    animalchess_rules_versions: "Il existe de nombreuses versions de ce jeu. Certaines échangent le chien et le loup, d'autres inversent la disposition de départ, interdisent à l'éléphant de prendre le rat ou laissent un rat dans l'eau prendre un animal à terre, et certaines font perdre le joueur qui ne peut pas jouer. PaperGames joue la version décrite ci-dessus.",
    animalchess_rules_sources_title: "Sources",
    animalchess_history_title: "L'histoire des échecs des animaux",
    animalchess_history_origins_title: "De Chine",
    animalchess_history_origins_p1: "Dou Shou Qi signifie à peu près « le jeu des animaux qui combattent ». C'est en Chine un jeu bien connu des enfants et des familles. On l'appelle aussi jeu de la jungle.",
    animalchess_history_age_title: "De quand date-t-il ?",
    animalchess_history_age_p1: "Personne ne le sait avec certitude. On dit souvent qu'il remonte aux environs de 1900. Certains pensent qu'il vient de jeux de plateau chinois plus anciens, sans preuve claire.",
    animalchess_history_modern_title: "Sur PaperGames",
    animalchess_history_modern_p1: "PaperGames dessine ses propres animaux en noir et blanc, pour que le jeu soit lisible sur un écran e-ink, et inscrit le rang sur chaque pièce.",
    animalchess_rules_sources: "Wikipedia, \"Jungle (board game)\": https://en.wikipedia.org/wiki/Jungle_(board_game) · Leiden University, \"Dou Shou Qi\": https://liacs.leidenuniv.nl/~visjk/doushouqi/about.html"
});
I18n.markTextLoaded("fr");
