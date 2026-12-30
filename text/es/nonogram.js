// text/es/nonogram.js
// Rules and history texts of nonogram (es). Loaded by nonogram-rules.html and nonogram-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.es, {
    nonogram_rules_title: "Reglas de los Nonogramas",
    nonogram_rules_intro: "Una referencia rápida de cómo juega PaperGames a los Nonogramas (también llamados Griddlers), útil si estás oxidado, o si estás aprendiendo.",
    nonogram_rules_basics_title: "La idea básica",
    nonogram_term_clues: "Leer las pistas",
    nonogram_rules_clues: "Cada fila y columna tiene una pista: una secuencia de números que da la longitud de cada bloque consecutivo de celdas rellenas en esa línea, en orden, separados por al menos una celda vacía. Una pista de \"3 1\" significa una tanda de tres celdas rellenas, luego un hueco, y luego una celda rellena más, en algún lugar de esa línea.",
    nonogram_term_filling: "Rellenar y marcar",
    nonogram_rules_filling: "Usa el modo Rellenar para sombrear una celda de la que estés seguro que forma parte del dibujo, y el modo Marcar X para tachar una celda de la que estés seguro que está vacía; marcar es puramente una ayuda de memoria y no afecta a ganar, pero ayuda a descartar posibilidades mientras trabajas con las pistas.",
    nonogram_rules_end_title: "Terminar un puzle",
    nonogram_term_win: "Resuelto",
    nonogram_rules_win: "El puzle se resuelve en el instante en que tus celdas rellenas coinciden exactamente con el dibujo oculto; las celdas marcadas no necesitan ser correctas, solo importan las rellenas.",
    nonogram_history_title: "La historia de los nonogramas",
    nonogram_history_origins_title: "Dos inventores, dos continentes",
    nonogram_history_origins_p1: "El pasatiempo procede del Japón de finales de los años ochenta. En 1987, la editora gráfica japonesa Non Ishida ganó en Tokio un concurso de diseño con imágenes en cuadrícula formadas por ventanas de rascacielos con la luz encendida o apagada; de ahí le vino la idea del pasatiempo, y en 1988 publicó tres de estos acertijos de imágenes como «Window Art Puzzles». El autor japonés de pasatiempos Tetsuya Nishio inventó el mismo tipo de acertijo por su cuenta y lo publicó en otra revista.",
    nonogram_history_origins_p2: "El coleccionista británico de pasatiempos James Dalgety conoció los acertijos de Ishida y ayudó a publicarlos fuera de Japón. Él acuñó el nombre «Nonogram», a partir de «Non» (el nombre de pila de Ishida) y «-gram» (de «diagram»). Desde 1990, el periódico británico The Sunday Telegraph publicó los acertijos cada semana; en 1998 sus lectores eligieron en un concurso el nuevo nombre «Griddlers». Hoy el pasatiempo se conoce con varios nombres, entre ellos Picross y Hanjie.",
    nonogram_history_spread_title: "De las revistas a la Game Boy",
    nonogram_history_spread_p1: "Nintendo popularizó el puzle en todo el mundo bajo el nombre 'Picross' (un acrónimo de 'picture' y 'crossword'), lanzando juegos de Picross para Game Boy y Super Famicom a partir de 1995; para muchos jugadores fuera de Japón, esa serie portátil fue su primer contacto con el formato.",
    nonogram_history_spread_p2: "El atractivo del puzle resultó viajar mucho más allá de los videojuegos dedicados: las páginas de puzles de los periódicos lo adoptaron junto al Sudoku durante el auge de los puzles de la década de 2000, normalmente bajo el nombre de Griddlers o Hanjie, y sigue siendo un básico de los libros de puzles y las apps hoy en día.",
    nonogram_history_modern_title: "Un puzle que (normalmente) no necesita adivinar",
    nonogram_history_modern_p1: "Un nonograma bien construido está diseñado para poder resolverse solo mediante deducción lógica pura, línea a línea, sin necesidad de adivinar nunca, que es exactamente la propiedad que se comprueba en los propios puzles de PaperGames antes de incluirlos, usando un solucionador de propagación de restricciones que confirma que las pistas de cada imagen admiten una única cuadrícula válida.",
    nonogram_history_modern_p2: "Eso no es cierto para cualquier conjunto de pistas posible, sin embargo: al igual que el Buscaminas, se ha demostrado que resolver nonogramas en general es NP-completo, lo que significa que un puzle lo bastante grande o deliberadamente adverso puede requerir auténtico tanteo al estilo de la vuelta atrás para resolverse; los puzles bien diseñados para resolutores humanos están construidos específicamente para evitar eso, lo cual es en sí mismo una pequeña forma de arte.",
  nonogram_sum_goal: "Ensombrece las casillas correctas hasta que aparezca la imagen oculta.",
  nonogram_sum_step1: "Los números al lado de una línea son sus bloques negros, en orden. Entre dos bloques hay al menos una casilla vacía.",
  nonogram_sum_step2: "Elige «Rellenar» y toca una casilla de la que estás seguro.",
  nonogram_sum_step3: "Elige «Marcar X» para las casillas que están vacías. Las cruces son solo notas.",
  nonogram_pic_full: "3 1 en cinco casillas: solo hay una manera de colocarlo.",
  nonogram_pic_overlap: "Un 4 en cinco casillas empieza a la izquierda o una más a la derecha. Las tres casillas del medio son negras en cualquier caso.",
  nonogram_sum_end: "Resuelto cuando exactamente las casillas de la imagen son negras.",
  nonogram_pic_solved: "Una imagen terminada con sus números."
});
I18n.markTextLoaded("es");
