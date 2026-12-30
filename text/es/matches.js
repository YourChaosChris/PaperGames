// text/es/matches.js
// Rules and history texts of matches (es). Loaded by matches-rules.html and matches-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.es, {
    mt_rules_title: "Acertijos de cerillas – reglas",
    mt_rules_intro: "Mueve una o dos cerillas para que una cuenta sea correcta o para formar cuadrados.",
    mt_rules_basics_title: "Las reglas",
    mt_term_move: "Mover",
    mt_rules_move: "Toca una cerilla: la coges y un marco discontinuo muestra dónde estaba. Luego toca un sitio libre (una línea de puntos) para dejarla allí; si tocas su sitio anterior, vuelve a él. Encima de las cerillas ves cuántas ya no están en su sitio inicial.",
    mt_term_sums: "Cuentas",
    mt_rules_sums: "Las cifras están hechas de cerillas como en un reloj digital. El signo tiene dos sitios: con las dos cerillas es un más, solo con la tumbada es un menos. Al final, cada cifra y cada signo deben tener una forma válida y la cuenta debe ser correcta. Los números de dos o más cifras no empiezan por 0.",
    mt_term_squares: "Cuadrados",
    mt_rules_squares: "La figura está hecha de cuadrados pequeños. Forma exactamente tantos cuadrados pequeños como pide el acertijo; cada cerilla debe formar parte de al menos uno de ellos: ninguna puede quedar suelta.",
    mt_term_levels: "Niveles",
    mt_rules_levels: "Fácil: cuentas con cifras sueltas y 1 cerilla; cuadrados con 1 o 2 cerillas. Medio: cuentas con números de dos cifras, 1 cerilla; cuadrados con 2 cerillas. Difícil: cuentas con 2 cerillas; cuadrados con 2 cerillas y como mucho dos soluciones. 30 acertijos por nivel; el ordenador ha comprobado que cada uno se resuelve con exactamente ese número de cerillas y no con menos. Los acertijos resueltos llevan una marca en la lista.",
    mt_term_help: "Pista",
    mt_rules_help: "«Pista» marca una cerilla y el sitio adonde debe ir. «Deshacer» retira el último paso; «Empezar de nuevo» devuelve todas las cerillas a su sitio.",
    mt_rules_example_title: "Ejemplo",
    mt_rules_example: "Mueve 1 cerilla: 9 + 3 = 6 es falso. Coge la cerilla de arriba a la derecha del 9, que se convierte en 5, y ponla en el 6, que se convierte en 8: 5 + 3 = 8.",
    mt_history_title: "Historia de los Acertijos de cerillas",
    mt_history_matches_title: "De la cerilla de fricción a la cerilla de seguridad",
    mt_history_matches_p1: "Las primeras cerillas de fricción las fabricó en 1826 el químico inglés John Walker, que nunca las patentó. Las primeras cerillas de fricción todavía eran peligrosas de usar. La cerilla de seguridad, que solo se enciende en la superficie de rascado de su caja, llegó de Suecia: Gustaf Pasch propuso en 1844 una superficie de rascado aparte, y Johan Edvard Lundström patentó la cerilla de seguridad en 1855 y la fabricó en grandes cantidades en Jönköping.",
    mt_history_puzzles_title: "Las cerillas como acertijo",
    mt_history_puzzles_p1: "Baratas y presentes en todas las casas, las cerillas pronto se convirtieron en material de acertijos. Professor Hoffmann, seudónimo de Angelo John Lewis, les dedicó un capítulo entero, «Puzzles with Lucifer Matches», en su libro Puzzles Old and New, publicado en Londres en 1893. Las cuentas al estilo de un reloj digital son una forma más reciente, de cuando esas pantallas se hicieron comunes. Los 90 acertijos de aquí los encontró el ordenador para PaperGames.",
  matches_sum_goal: "Haz que la tarea sea correcta moviendo cerillas.",
  matches_sum_step1: "Toca una cerilla para levantarla.",
  matches_sum_step2: "Toca un lugar libre para colocarla.",
  matches_sum_step3: "Mueve solo tantas como diga la tarea.",
  matches_pic_wrong: "Esta suma es incorrecta.",
  matches_sum_end: "Resuelto cuando la suma o los cuadrados son correctos.",
  matches_pic_right: "Una cerilla movida: ahora está bien."
});
I18n.markTextLoaded("es");
