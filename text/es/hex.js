// text/es/hex.js
// Rules and history texts of hex (es). Loaded by hex-rules.html and hex-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.es, {
    hex_rules_title: "Reglas del Hex",
    hex_rules_intro: "Una referencia rápida de cómo juega PaperGames al Hex, útil si estás oxidado, o si estás aprendiendo.",
    hex_rules_basics_title: "La idea básica",
    hex_term_setup: "La preparación",
    hex_rules_setup: "El tablero es un rombo de casillas hexagonales. Las Negras (piedras rellenas) tienen los bordes de arriba y abajo; las Blancas (piedras de contorno), los de izquierda y derecha. Empiezan las Negras. Los tableros de Hex impresos suelen usar rojo y azul; PaperGames juega con negro y blanco, porque una pantalla de tinta electrónica no muestra colores.",
    hex_rules_setup_store: "El tablero es un rombo de casillas hexagonales. Las Negras (piedras rellenas) tienen los bordes de arriba y abajo; las Blancas (piedras de contorno), los de izquierda y derecha. Empiezan las Negras. Los tableros de Hex impresos suelen usar rojo y azul; PaperGames juega con negro y blanco,.",
    hex_term_moving: "Hacer un turno",
    hex_rules_moving: "En tu turno, coloca una piedra de tu propio color en cualquier celda vacía; no hay capturas y las piedras nunca se mueven una vez colocadas.",
    hex_term_swap: "La regla de intercambio",
    hex_rules_swap: "Empezar es una ventaja, por eso la regla de intercambio está activa salvo que la desactives antes de la partida. Tras la primera piedra de las Negras, las Blancas pueden tocar «Intercambiar» en vez de poner una piedra: los jugadores cambian de color, la primera piedra pasa a ser de quien jugaba con Blancas y el otro sigue con Blancas. Las Negras siguen uniendo arriba y abajo; las Blancas, izquierda y derecha. El ordenador intercambia cuando la primera piedra está en el centro del tablero.",
    hex_term_win: "Victoria",
    hex_rules_win: "Construye una cadena ininterrumpida de piedras propias que conecte tus dos bordes. El Hex nunca puede terminar en tablas: una vez que el tablero está lleno, siempre existe garantizada la cadena de algún jugador, hayan intentado o no ambos bandos bloquear al otro.",
    hex_rules_end_title: "Una nota sobre estrategia",
    hex_term_blocking: "Atacar y defender son la misma jugada",
    hex_rules_blocking: "Como las tablas son imposibles, bloquear la conexión de tu oponente y construir la tuya propia son en realidad la misma tarea vista desde dos lados: una celda que ayuda a tu cadena muy a menudo también rompe la suya.",
    hex_history_title: "La historia del Hex",
    hex_history_origins_title: "Inventado dos veces",
    hex_history_origins_p1: "El Hex fue inventado por primera vez en 1942 por el matemático, poeta y diseñador danés Piet Hein, que lo presentó en Dinamarca con el nombre de \"Polygon\" tras preguntarse si un juego al estilo del mapa de cuatro colores podría terminar alguna vez en tablas.",
    hex_history_origins_p2: "Fue reinventado a finales de los años 40, según se cuenta de forma independiente, por el matemático John Nash —más tarde premio Nobel de Economía y protagonista de la película Una mente maravillosa— mientras era estudiante de posgrado en Princeton. Sus compañeros lo llamaban \"Nash\" o \"John\", este último nombre supuestamente porque se podía jugar sobre las baldosas hexagonales del suelo de los baños.",
    hex_history_origins_p3: "En 1952, Parker Brothers comercializó el juego con el nombre de \"Hex\", que se le quedó desde entonces. Alcanzó un público mucho más amplio en 1957, cuando Martin Gardner escribió sobre él en su columna \"Juegos matemáticos\" de Scientific American.",
    hex_history_math_title: "Un favorito de los matemáticos",
    hex_history_math_p1: "El Hex es un tema favorito en la teoría de juegos y la topología por un hecho limpio y demostrable: el juego nunca puede terminar en tablas —una consecuencia de las mismas matemáticas que hay detrás del teorema del punto fijo de Brouwer—, lo que también significa que un argumento de robo de estrategia demuestra que el primer jugador debe tener una estrategia ganadora, aunque nadie sepa en qué consiste realmente esa estrategia para tableros más grandes.",
    hex_history_math_p2: "Resolver el Hex por completo se vuelve dramáticamente más difícil a medida que crece el tablero: la búsqueda informática ha resuelto por completo todos los tableros hasta 9x9 y solo algunas aperturas en 10x10, pero el tamaño de torneo estándar de 11x11 y los mayores siguen sin resolver, lo que convierte al Hex en un objetivo continuo tanto para la investigación en IA de juegos como para la teoría combinatoria de juegos.",
    hex_history_version_title: "Esta versión",
    hex_history_version_p1: "PaperGames juega en un tablero de 9x9, un tamaño que mantiene las partidas cómodamente más cortas sin dejar de dar a las estrategias de conexión y de bloqueo un margen real para importar. En los ajustes también se puede elegir un tablero de 11 × 11.",
  hex_sum_goal: "Conecta tus dos bordes con una cadena ininterrumpida.",
  hex_sum_step1: "Negro une arriba y abajo, Blanco izquierda y derecha.",
  hex_sum_step2: "Coloca una piedra en cualquier hexágono vacío.",
  hex_sum_step3: "Las piedras nunca se mueven. Blanco puede cambiar los lados después de la primera piedra.",
  hex_pic_stone: "Los bordes gruesos pertenecen a Negro, las líneas dobles a Blanco.",
  hex_sum_end: "La primera cadena completada gana. No hay empate.",
  hex_pic_win: "Negro ha unido arriba y abajo."
});
I18n.markTextLoaded("es");
