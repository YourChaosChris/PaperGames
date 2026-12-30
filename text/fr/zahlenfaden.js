// text/fr/zahlenfaden.js
// Rules and history texts of zahlenfaden (fr). Loaded by zahlenfaden-rules.html and zahlenfaden-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.fr, {
    zf_rules_title: "Règles : Fil des nombres",
    zf_rules_intro: "Une grille carrée avec quelques cases numérotées. Tracez une seule ligne à travers toute la grille.",
    zf_rules_basics_title: "Les règles",
    zf_term_line: "La ligne",
    zf_rules_line: "La ligne part de 1 et va de case en case : en haut, en bas, à gauche ou à droite, jamais en diagonale. Touchez une case voisine de l'extrémité, ou tracez du doigt à partir de l'extrémité.",
    zf_term_numbers: "Les nombres",
    zf_rules_numbers: "La ligne doit passer par les nombres dans l'ordre : 1, 2, 3, etc. Elle finit au plus grand nombre.",
    zf_term_cut: "Revenir en arrière",
    zf_rules_cut: "Touchez une case de la ligne pour la raccourcir jusque-là. « Annuler » reprend le dernier toucher ou trait.",
    zf_term_goal: "Le but",
    zf_rules_goal: "L'énigme est résolue quand la ligne a visité chaque case exactement une fois. Chaque énigme n'a qu'une solution.",
    zf_term_sizes: "Tailles",
    zf_rules_sizes: "5 x 5, 6 x 6, 7 x 7 et 8 x 8 cases. Les nouvelles énigmes sont créées sur l'appareil ; il n'y a pas de limite de temps.",
    zf_term_help: "Indice",
    zf_rules_help: "L'indice marque la case suivante. Si la ligne s'est égarée, il marque la dernière case encore juste.",
    zf_history_title: "Histoire du Fil des nombres",
    zf_history_old_title: "Passer par toutes les cases",
    zf_history_old_p1: "Les énigmes qui demandent de parcourir toutes les cases d'un plateau remontent au problème du cavalier aux échecs, étudié depuis plus de mille ans. Les mathématiciens appellent chemin hamiltonien un chemin qui visite chaque point exactement une fois, d'après le mathématicien irlandais William Rowan Hamilton et son jeu de voyage de 1857.",
    zf_history_path_title: "Des nombres le long du chemin",
    zf_history_path_p1: "Dans les années 2000, des magazines et des journaux ont publié de nombreuses grilles où des nombres consécutifs forment un chemin. Ces dernières années, une variante avec seulement quelques nombres, où l'on trace la ligne, est devenue populaire en ligne.",
    zf_history_here_title: "Cette version",
    zf_history_here_p1: "Fil des nombres est notre propre version, avec ses propres énigmes créées sur l'appareil à partir d'une valeur aléatoire. Pas de murs, pas d'horloge ni de série quotidienne, et les pages sont dessinées pour les écrans e-ink.",
    zf_history_here_p1_store: "Fil des nombres est notre propre version, avec ses propres énigmes créées sur l'appareil à partir d'une valeur aléatoire..",
  zahlenfaden_sum_goal: "Trace une ligne qui passe par chaque case.",
  zahlenfaden_sum_step1: "Commence par 1 et touche la case à côté de la fin de la ligne.",
  zahlenfaden_sum_step2: "Haut, bas, gauche ou droite, jamais en diagonale.",
  zahlenfaden_sum_step3: "Passe par les nombres dans l'ordre : 1, 2, 3.",
  zahlenfaden_pic_start: "La ligne commence à 1.",
  zahlenfaden_sum_end: "C'est gagné quand la ligne a visité chaque case une fois et finit au plus grand nombre.",
  zahlenfaden_pic_solved: "Les neuf cases, dans le bon ordre."
});
I18n.markTextLoaded("fr");
