// text/fr/war.js
// Rules and history texts of war (fr). Loaded by war-rules.html and war-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.fr, {
    war_rules_title: "Règles de la Bataille",
    war_rules_intro: "Un jeu de cartes de pur hasard à deux : la plus forte carte gagne, l'égalité déclenche la bataille.",
    war_rules_basics_title: "Les règles",
    war_term_cards: "Les cartes",
    war_rules_cards: "32 cartes : 7, 8, 9, 10, valet, dame, roi et as dans quatre couleurs. L'as est la plus forte ; la couleur ne compte pas. Chaque joueur reçoit 16 cartes en tas face cachée.",
    war_term_round: "Un tour",
    war_rules_round: "Les deux joueurs retournent la carte du dessus de leur tas. La plus forte remporte les deux cartes, qui vont sous le tas du gagnant.",
    war_term_war: "La bataille",
    war_rules_war: "Si les deux cartes sont égales, c'est la bataille : chacun pose une carte face cachée et une face visible. La plus forte visible remporte toutes les cartes sur la table. En cas de nouvelle égalité, la bataille continue.",
    war_term_empty: "Plus de cartes",
    war_rules_empty: "Un joueur qui n'a plus qu'une carte pendant une bataille la retourne sans carte cachée. Un joueur qui n'a plus aucune carte à retourner perd la partie.",
    war_term_modes: "Courte ou jusqu'au bout",
    war_rules_modes: "Courte (par défaut) : après 30 tours, celui qui a le plus de cartes gagne ; à égalité, c'est un match nul. Jusqu'au bout : on joue jusqu'à ce qu'un joueur ait les 32 cartes. Pour qu'une longue partie ne tourne pas en rond, les cartes gagnées vont sous le tas dans un ordre aléatoire, et après 2000 tours la partie se termine sur une égalité.",
    war_term_play: "Jouer ici",
    war_rules_play: "Vous jouez contre l'ordinateur. Il n'y a aucune décision : touchez votre tas, et les deux cartes sont retournées. La table montre le tour, avec les cartes cachées de la bataille en dos rayés, et les deux tas indiquent leur nombre de cartes.",
    war_rules_example_title: "Une bataille",
    war_rules_example: "L'image montre une bataille : les deux joueurs ont retourné un 9 ; après une carte cachée chacun, le roi bat le 8.",
    war_history_title: "L'histoire de la Bataille",
    war_history_origins_title: "Un vieux jeu d'enfants",
    war_history_origins_p1: "La Bataille est l'un des jeux de cartes les plus simples et souvent le premier qu'apprennent les enfants. En Grande-Bretagne, on l'appelle aussi Battle. Des variantes allemandes sont mentionnées dès 1833, dans l'encyclopédie de C. F. Schenkel. Un jeu apparenté est Beggar-my-neighbour.",
    war_history_end_title: "Finit-elle toujours ?",
    war_history_end_p1: "Une partie de Bataille peut durer très longtemps et, en théorie, ne jamais finir. La plupart des descriptions ne disent pas non plus clairement ce qui se passe quand un joueur n'a plus de cartes pendant une bataille. Des mathématiciens ont étudié si le jeu doit finir ; l'ordre dans lequel les cartes gagnées retournent sous le tas peut changer l'issue.",
    war_history_modern_title: "La Bataille chez PaperGames",
    war_history_modern_p1: "Comme la Bataille peut durer longtemps, PaperGames propose par défaut une partie courte de 30 tours. Les cartes gagnées vont sous le tas dans un ordre aléatoire, et un joueur qui n'a plus qu'une carte pendant une bataille la retourne – l'une des façons courantes de régler cette question.",
  war_sum_goal: "Gagne toutes les cartes.",
  war_sum_step1: "Chacun retourne sa carte du dessus.",
  war_sum_step2: "La carte la plus haute prend les deux.",
  war_sum_step3: "Cartes égales : guerre. Une carte face cachée, une face visible.",
  war_pic_higher: "Le roi bat le 9.",
  war_sum_end: "Celui qui n'a plus de carte à retourner perd.",
  war_pic_tie: "Deux valets. Dans la guerre, l'as gagne tout."
});
I18n.markTextLoaded("fr");
