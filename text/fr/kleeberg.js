// text/fr/kleeberg.js
// Rules and history texts of kleeberg (fr). Loaded by kleeberg-rules.html and kleeberg-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.fr, {
    kb_rules_title: "Règles de Kleeberg",
    kb_rules_intro: "Construisez ensemble une pyramide et soyez le premier à aligner trois de vos symboles en ligne droite.",
    kb_rules_basics_title: "Les bases",
    kb_term_board: "Plateau",
    kb_rules_board: "Le plateau est une pyramide de quinze cases rondes en cinq rangées : une en haut, cinq en bas. Un joueur a les cœurs, l’autre les trèfles. Le drapeau marque le sommet.",
    kb_term_turn: "Votre tour",
    kb_rules_turn: "Posez un de vos symboles sur une case libre. Vous ne pouvez construire qu’au-dessus de deux cases remplies : une case est ouverte quand les deux cases juste en dessous sont remplies. La rangée du bas est toujours ouverte. Les cases ouvertes sont entourées ; touchez-en une.",
    kb_term_win: "Gagner",
    kb_rules_win: "Le premier qui a trois de ses symboles alignés en ligne droite sur des cases voisines gagne. La ligne peut suivre une rangée ou l’une des deux pentes de la pyramide. La ligne gagnante est tracée en gras.",
    kb_term_draw: "Match nul",
    kb_rules_draw: "Si les quinze cases sont remplies et que personne n’a une ligne de trois, la partie est nulle.",
    kb_term_start: "Qui commence",
    kb_rules_start: "Le joueur qui commence est tiré au sort au début de chaque partie, car jouer en premier est un avantage.",
    kb_term_computer: "L’ordinateur",
    kb_rules_computer: "L’ordinateur complète une ligne quand il le peut. Sinon, il bloque votre ligne. Sinon, il évite d’ouvrir une case où vous pourriez gagner et choisit une autre case ouverte au hasard.",
    kb_term_help: "Annuler",
    kb_rules_help: "« Annuler » reprend votre dernier coup, aussi contre l’ordinateur.",
    kb_history_title: "Histoire de Kleeberg",
    kb_history_old_title: "Trois alignés",
    kb_history_old_p1: "Les jeux où deux joueurs posent des pions à tour de rôle pour former une ligne de trois se jouent depuis très longtemps en de nombreux endroits, souvent gravés sur une planche ou dessinés sur papier. Où et quand ils sont nés exactement n’est pas sûr.",
    kb_history_version_title: "Cette version",
    kb_history_version_p1: "Kleeberg est notre propre invention. Le plateau en pyramide, la règle de ne construire qu’au-dessus de deux cases remplies, les cœurs et les trèfles et les textes sont notre propre création. Ce n’est pas la copie d’un jeu existant.",
  kleeberg_sum_goal: "Mets trois de tes marques dans une ligne droite.",
  kleeberg_sum_step1: "Mets une marque sur un champ libre.",
  kleeberg_sum_step2: "Un champ est libre si les deux champs en dessous sont remplis.",
  kleeberg_sum_step3: "La ligne du bas est toujours libre.",
  kleeberg_pic_open: "De petits cercles montrent les champs libres.",
  kleeberg_sum_end: "Trois dans une ligne, tu gagnes. Une colline pleine sans alignement, c'est nul.",
  kleeberg_pic_win: "Trois cœurs sur une pente."
});
I18n.markTextLoaded("fr");
