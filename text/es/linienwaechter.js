// text/es/linienwaechter.js
// Rules and history texts of linienwaechter (es). Loaded by linienwaechter-rules.html and linienwaechter-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.es, {
    sudoku_rules_basics_title: "La idea básica",
    sudoku_term_goal: "El objetivo",
    sudoku_term_input: "Introducir números",
    sudoku_rules_end_title: "Terminar un puzle",
    sudoku_term_win: "Resuelto",
    sudoku_term_difficulty: "Dificultad",
    linienwaechter_rules_title: "Reglas de Guardias de línea",
    linienwaechter_rules_intro: "Una referencia rápida sobre cómo se juega a Guardias de línea en PaperGames, útil si estás desentrenado o aprendiendo.",
    linienwaechter_term_board: "El tablero",
    linienwaechter_rules_board: "Unas líneas gruesas dividen el tablero cuadrado en tantas áreas como filas tiene el tablero.",
    linienwaechter_rules_goal: "Coloca exactamente un guardia en cada área. Cada puzle que genera PaperGames tiene exactamente una solución.",
    linienwaechter_term_lines: "La regla de las líneas",
    linienwaechter_rules_lines: "Un guardia vigila toda su fila, toda su columna y ambas diagonales, sin importar la distancia. No puede haber dos guardias en una línea que uno de ellos vigile, por lo que también hay exactamente un guardia en cada fila y en cada columna.",
    linienwaechter_rules_input: "Toca una celda para colocar un guardia y vuelve a tocarla para quitarlo. Dos guardias que se vigilan mutuamente, o dos en una misma área, se muestran en blanco sobre negro.",
    linienwaechter_rules_difficulty: "Fácil usa un tablero de 6x6, Medio de 8x8 y Difícil de 10x10.",
    linienwaechter_rules_hint: "El botón \"Pista\" marca primero un guardia que no forma parte de la solución. Si todos tus guardias son correctos, coloca el siguiente que falte. Las pistas son ilimitadas; un puzle resuelto con pistas sigue contando como victoria.",
    linienwaechter_rules_win: "El puzle se resuelve en el momento en que cada área contiene un guardia y no hay dos guardias que se vigilen entre sí.",
    linienwaechter_history_title: "La historia de Guardias de línea",
    linienwaechter_history_origins_title: "Del tablero de ajedrez",
    linienwaechter_history_origins_p1: "La idea detrás de Guardias de línea es el problema de las ocho damas. El compositor de ajedrez Max Bezzel lo planteó en 1848: colocar ocho damas en un tablero de ajedrez para que ninguna pueda capturar a otra. Hay 92 formas de hacerlo, y matemáticos como Carl Friedrich Gauss trabajaron en el puzle.",
    linienwaechter_history_origins_p2: "Una dama se mueve a lo largo de filas, columnas y diagonales, exactamente las líneas que vigila un guardia aquí. Los guardias de este puzle nunca se mueven; solo hay que colocarlos.",
    linienwaechter_history_names_title: "Áreas",
    linienwaechter_history_names_p1: "Guardias de línea añade áreas al antiguo puzle: de las muchas formas de colocar los guardias, solo una coloca un guardia en cada área. Las áreas te indican por dónde empezar.",
    linienwaechter_history_names_p2: "Cada puzle aquí se crea desde cero en tu dispositivo: se elige una colocación válida, se expanden áreas a su alrededor y el puzle solo se conserva si un solucionador integrado encuentra exactamente una solución.",
  linienwaechter_sum_goal: "Pon exactamente un guardián en cada zona.",
  linienwaechter_sum_step1: "Toca una celda para poner un guardián, toca otra vez para quitarlo.",
  linienwaechter_sum_step2: "Un guardián vigila su fila, columna y ambas diagonales.",
  linienwaechter_sum_step3: "Ningún guardián debe estar en una línea vigilada.",
  linienwaechter_pic_watch: "Las cruces muestran cada celda que este guardián vigila.",
  linienwaechter_sum_end: "Resuelto cuando cada zona tiene un guardián y ninguno se ve entre sí.",
  linienwaechter_pic_solved: "Un tablero resuelto: un guardián por zona."
});
I18n.markTextLoaded("es");
