// text/fr/loosen.js
// Rules and history texts of loosen (fr). Loaded by loosen-rules.html and loosen-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.fr, {
    lr_rules_title: "Anneaux à défaire – règles",
    lr_rules_intro: "Anneaux à défaire est un casse-tête d'anneaux accrochés les uns aux autres : tournez-les jusqu'à ce qu'ils se libèrent l'un après l'autre.",
    lr_rules_basics_title: "Les règles",
    lr_term_rings: "Anneaux",
    lr_rules_rings: "Chaque anneau a une ouverture. Les anneaux qui se chevauchent sont accrochés comme les maillons d'une chaîne : à l'un de leurs deux croisements l'un passe dessus, à l'autre c'est l'autre - l'anneau du dessous y est dessiné interrompu.",
    lr_term_turn: "Tourner",
    lr_rules_turn: "Touchez un anneau pour le tourner d'un quart de tour dans le sens horaire ; les deux boutons tournent l'anneau choisi à gauche ou à droite. Chaque anneau accroché tourne d'un quart en sens inverse, comme des engrenages.",
    lr_term_free: "Libre",
    lr_rules_free: "Un anneau est libre quand son ouverture se trouve au croisement où l'anneau accroché passe dessus - pour chaque anneau encore accroché. Un anneau accroché à deux anneaux ou plus ne peut donc pas encore se libérer. Touchez un anneau libre et il sort.",
    lr_term_goal: "But",
    lr_rules_goal: "Retirez tous les anneaux. La ligne au-dessus des anneaux indique le minimum de coups ; tourner et retirer comptent chacun pour un coup.",
    lr_term_levels: "Niveaux",
    lr_rules_levels: "Facile : 3 anneaux. Moyen : 4 ou 5. Difficile : 6 ou 7, avec un anneau accroché à trois autres.",
    lr_term_help: "Aide",
    lr_rules_help: "Annuler reprend un coup. Indice marque l'anneau du prochain coup d'un chemin le plus court. Il n'y a pas de limite de temps.",
    lr_rules_example_title: "Exemple",
    lr_rules_example: "L'anneau 1 n'est accroché qu'à l'anneau 2. Son ouverture est au croisement du haut, où l'anneau 2 passe dessus : l'anneau 1 est donc libre. L'anneau 2 ne l'est pas encore : son ouverture n'est pas au croisement du bas, où l'anneau 1 passe dessus.",
    lr_history_title: "Histoire d'Anneaux à défaire",
    lr_history_old_title: "Anciens casse-tête d'anneaux",
    lr_history_old_p1: "Les casse-tête où il faut libérer des anneaux sont anciens. Le plus connu, les anneaux chinois, est décrit par Luca Pacioli vers 1500 dans son manuscrit De viribus quantitatis et fut imprimé en 1550 par Jérôme Cardan ; en Chine, il est mentionné pour la première fois au début du XVIe siècle. On ne sait pas où il a été inventé.",
    lr_history_new_title: "Un nouveau casse-tête sur papier",
    lr_history_new_p1: "Anneaux à défaire a été créé pour PaperGames : des anneaux plats avec une ouverture, vus de dessus, qui tournent comme des engrenages. Comme un anneau ne se libère que là où son voisin passe dessus, l'entrelacs du dessin fait partie du casse-tête.",
  loosen_sum_goal: "Retire tous les anneaux.",
  loosen_sum_step1: "Touche un anneau : il tourne d'un quart de tour. Les anneaux accrochés tournent dans l'autre sens.",
  loosen_sum_step2: "Un anneau est libre quand son ouverture est là où l'autre anneau passe dessus.",
  loosen_sum_step3: "Touche un anneau libre pour le retirer.",
  loosen_pic_free: "L'anneau 1 est libre : son ouverture est là où l'anneau 2 passe dessus. L'anneau 2 n'est pas encore libre.",
  loosen_pic_turn: "En haut : avant. En bas : l'anneau 2 a tourné une fois, l'anneau 1 dans l'autre sens.",
  loosen_sum_end: "C'est gagné quand il ne reste plus d'anneau.",
  loosen_pic_out: "L'anneau 1 sort. L'anneau 2 est maintenant libre."
});
I18n.markTextLoaded("fr");
