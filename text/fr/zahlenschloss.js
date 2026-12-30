// text/fr/zahlenschloss.js
// Rules and history texts of zahlenschloss (fr). Loaded by zahlenschloss-rules.html and zahlenschloss-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.fr, {
    zahlenschloss_rules_title: "Règles du Code du cadenas",
    zahlenschloss_rules_intro: "Un cadenas s’ouvre avec un code secret. Quelques nombres indiquent à quel point ils s’en approchent. Pas besoin de deviner : les indices suffisent pour trouver la réponse.",
    zahlenschloss_rules_basics_title: "Les règles",
    zahlenschloss_term_code: "Le code",
    zahlenschloss_rules_code: "Le code comporte trois chiffres (Facile et Moyen) ou quatre chiffres (Difficile). Aucun chiffre ne se répète et le code peut commencer par 0.",
    zahlenschloss_term_clues: "Les indices",
    zahlenschloss_rules_clues: "Chaque indice est un nombre qui a autant de chiffres que le code, accompagné d’une phrase : elle indique combien de chiffres sont à la bonne place et combien sont dans le code, mais à une autre place. « Aucun chiffre n’est bon » signifie qu’aucun de ses chiffres ne figure dans le code. Chaque énigme a une seule solution, et tous les indices sont nécessaires.",
    zahlenschloss_term_notes: "Notes",
    zahlenschloss_rules_notes: "Touchez un chiffre d’un indice pour le barrer, par exemple si vous savez qu’il ne fait pas partie du code. Touchez-le encore pour le rétablir. Annuler retire votre dernière note. Ces notes sont personnelles et ne comptent jamais.",
    zahlenschloss_term_enter: "Ouvrir le cadenas",
    zahlenschloss_rules_enter: "Saisissez le code avec les touches des chiffres dans les cases vides, puis touchez Déverrouiller. Un code incorrect compte comme une erreur, mais vous pouvez réessayer tout de suite. Le bouton Indice donne une déduction tirée d’un ou deux indices. Voir la solution place le code dans les cases après une question ; l’énigme compte alors comme abandonnée.",
    zahlenschloss_term_levels: "Niveaux",
    zahlenschloss_rules_levels: "Facile a trois chiffres et comporte toujours un indice sans chiffre correct. Moyen a trois chiffres et chaque indice contient au moins un chiffre correct. Difficile a quatre chiffres. Chaque énigme porte un numéro ; le même numéro désigne toujours la même énigme.",
    zahlenschloss_history_title: "L’histoire du Code du cadenas",
    zahlenschloss_history_origins_title: "Bonne place, mauvaise place",
    zahlenschloss_history_origins_p1: "L’idée de distinguer les bons chiffres à la bonne place de ceux à la mauvaise place vient d’un ancien jeu de papier et de crayon, souvent appelé taureaux et vaches. Une personne pense à un nombre aux chiffres différents ; l’autre propose des nombres et reçoit une réponse après chaque essai. Le jeu date peut-être d’un siècle ; vers 1970, il est devenu l’un des premiers jeux sur ordinateur universitaire.",
    zahlenschloss_history_puzzle_title: "Une énigme aux indices connus",
    zahlenschloss_history_puzzle_p1: "Plus tard, le jeu de devinettes est devenu une énigme : toutes les réponses sont données d’un coup et il faut en déduire le code. Ces énigmes de cadenas à cinq indices se sont répandues sur Internet dans les années 2010. On les trouve aujourd’hui dans des livres d’énigmes et des classes. Personne ne possède cette idée.",
    zahlenschloss_history_here_title: "Le Code du cadenas ici",
    zahlenschloss_history_here_p1: "Un joueur a envoyé l’idée. PaperGames crée ses propres énigmes : l’ordinateur essaie tous les codes possibles, ne garde que ceux qui ont une seule solution et retire les indices inutiles.",
  zahlenschloss_sum_goal: "Trouve le code secret.",
  zahlenschloss_sum_step1: "Lis les indices : combien de chiffres sont justes, et sont-ils à la bonne place ?",
  zahlenschloss_sum_step2: "Aucun chiffre n'apparaît deux fois dans le code.",
  zahlenschloss_sum_step3: "Tape le code et touche « Déverrouiller ».",
  zahlenschloss_pic_clue: "L'indice 471 dit : un chiffre est à la bonne place, un est dans le code mais ailleurs.",
  zahlenschloss_sum_end: "La serrure s'ouvre avec le bon code. Un mauvais code compte comme une erreur, mais tu peux réessayer.",
  zahlenschloss_pic_open: "427 : le 4 était juste, le 7 va ailleurs, le 1 n'y est pas."
});
I18n.markTextLoaded("fr");
