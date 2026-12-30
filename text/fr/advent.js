// text/fr/advent.js
// Rules and history texts of advent (fr). Loaded by advent-rules.html and advent-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.fr, {
    adv_rules_title: "Calendrier de l'Avent à énigmes : mode d'emploi",
    adv_rules_intro: "24 portes du 1er au 24 décembre, chacune avec une petite énigme. Elles deviennent un peu plus difficiles à l'approche du 24.",
    adv_rules_basics_title: "Les règles",
    adv_term_doors: "Les portes",
    adv_rules_doors: "La porte n s'ouvre le n décembre (selon l'horloge de ton appareil), mais seulement si la porte n - 1 est résolue. Avant le 1er décembre, toutes les portes sont fermées ; à partir du 25 décembre, elles sont toutes ouvertes. Une porte fermée a un bord en pointillés sur un fond rayé, une porte ouverte un bord épais, et une porte résolue est noire avec une coche.",
    adv_term_kinds: "Les énigmes",
    adv_rules_kinds: "Interrupteur, mini-Sudoku (4 x 4 et 6 x 6), nonogramme, Futoshiki, Gratte-ciel et Calcudoku, chacun avec une solution unique. Chaque appareil affiche la même énigme derrière la même porte.",
    adv_term_input: "Jouer",
    adv_rules_input: "Touche une case, puis un chiffre en dessous ; « Effacer » vide la case. Dans un nonogramme, une pression remplit la case, la barre, puis la vide. Dans Interrupteur, une pression change la lumière et ses voisines. Une porte est résolue dès que tout est correct.",
    adv_term_try: "Essayer",
    adv_rules_try: "Dans le menu, « Ouvrir toutes les portes (pour essayer) » ouvre toutes les portes à la fois ; cette option est désactivée par défaut. Ta progression reste sur cet appareil et n'est jamais envoyée ailleurs.",
    adv_history_title: "L'histoire du calendrier de l'Avent",
    adv_history_home_title: "Traits de craie et images",
    adv_history_home_p1: "Au 19e siècle, des familles en Allemagne comptaient chez elles les jours jusqu'à Noël, par exemple en traçant des traits de craie sur une porte et en en effaçant un chaque jour, ou en accrochant des images une à une. Le plus ancien calendrier fait maison connu daterait du milieu du siècle.",
    adv_history_print_title: "Les premiers calendriers imprimés",
    adv_history_print_p1: "Les calendriers imprimés sont apparus dans les premières années du 20e siècle : une « horloge de Noël » pour enfants, proposée en 1902 par une librairie de Hambourg, puis peu après un calendrier illustré de l'éditeur munichois Gerhard Lang (1903 ou 1908 selon les sources).",
    adv_history_doors_title: "Les petites portes",
    adv_history_doors_p1: "Les calendriers avec de petites portes ou fenêtres à ouvrir se sont répandus à partir d'environ 1920. Pendant la Seconde Guerre mondiale, le papier était rationné et l'impression de ces calendriers a largement cessé ; après 1945, ils sont revenus, notamment chez l'éditeur Richard Sellmer à Stuttgart, dont le premier calendrier est paru pour la saison 1946.",
    adv_history_today_title: "Chocolat et énigmes",
    adv_history_today_p1: "Les calendriers garnis de chocolat sont connus depuis les années 1950. Aujourd'hui, il existe aussi des calendriers avec une énigme derrière chaque porte ; celui-ci propose de petites énigmes logiques de PaperGames.",
  advent_sum_goal: "Résous une énigme derrière chacune des 24 portes.",
  advent_sum_step1: "Une porte s'ouvre à son jour en décembre.",
  advent_sum_step2: "La porte précédente doit être résolue.",
  advent_sum_step3: "Ouvre-la et résous l'énigme.",
  advent_pic_doors: "Résolu, ouvert, fermé.",
  advent_sum_end: "Une porte est finie si son énigme est bonne."
});
I18n.markTextLoaded("fr");
