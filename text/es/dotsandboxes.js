// text/es/dotsandboxes.js
// Rules and history texts of dotsandboxes (es). Loaded by dotsandboxes-rules.html and dotsandboxes-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.es, {
    dotsandboxes_rules_title: "Reglas de Puntos y Cuadrados",
    dotsandboxes_rules_intro: "Una referencia rápida de cómo PaperGames juega a Puntos y Cuadrados - útil si estás oxidado o lo estás aprendiendo.",
    dotsandboxes_rules_basics_title: "La idea básica",
    dotsandboxes_term_board: "El tablero y el trazado de líneas",
    dotsandboxes_rules_board: "Antes de la partida eliges el tablero: 4x4, 5x5, 6x6 u 8x8 cuadrados (es decir, 5x5, 6x6, 7x7 o 9x9 puntos); 6x6 viene preseleccionado. En tu turno, traza una línea - horizontal o vertical - que conecte dos puntos directamente adyacentes. Las líneas del jugador 1 son continuas y las del jugador 2, punteadas. El jugador 1 siempre mueve primero.",
    dotsandboxes_term_completing: "Completar un cuadrado",
    dotsandboxes_rules_completing: "Si la línea que trazas es el cuarto y último lado de un cuadrado, ese cuadrado es tuyo: se marca con tu símbolo (una cruz para el jugador 1, un círculo para el jugador 2) y se suma a tu puntuación. Una sola línea puede completar dos cuadrados a la vez si es el último lado que faltaba para ambos.",
    dotsandboxes_term_extra_turn: "El turno extra",
    dotsandboxes_rules_extra_turn: "Completar al menos un cuadrado te da otro turno de inmediato. Esto puede encadenarse: si tu siguiente línea completa otro cuadrado, vuelves a jugar, y así sucesivamente mientras sigas completando cuadrados. El turno solo pasa a tu oponente cuando trazas una línea que no completa nada.",
    dotsandboxes_rules_end_title: "Cómo termina una partida",
    dotsandboxes_term_win: "Ganar",
    dotsandboxes_rules_win: "La partida termina cuando se han trazado todas las líneas del tablero (todos los cuadrados pertenecen entonces a alguien: 16, 25, 36 o 64). Gana quien tenga más cuadrados.",
    dotsandboxes_term_draw: "Empate",
    dotsandboxes_rules_draw: "Si ambos jugadores terminan con el mismo número de cuadrados, la partida es un empate. En el tablero de 5x5 (25 cuadrados, un número impar) no puede haber empate.",
    dotsandboxes_term_resignation: "Rendición",
    dotsandboxes_rules_resignation: "Un jugador puede rendirse en cualquier momento, lo que termina la partida de inmediato a favor del oponente.",
    dotsandboxes_history_title: "La historia de Puntos y Cuadrados",
    dotsandboxes_history_origins_title: "Un pasatiempo francés del siglo XIX",
    dotsandboxes_history_origins_p1: "Puntos y Cuadrados fue descrito por escrito por primera vez en la década de 1880 por el matemático francés Édouard Lucas, más conocido hoy por su trabajo en teoría de números (incluidos los números de Lucas) y por inventar el rompecabezas de la Torre de Hanói. Lucas escribió sobre el juego bajo el nombre francés «la pipopipette».",
    dotsandboxes_history_origins_p2: "Al no necesitar más que un lápiz y una cuadrícula de puntos, el juego se difundió como la mayoría de los juegos de lápiz y papel: de manera informal, en aulas y cuadernos, mucho antes de que a alguien se le ocurriera registrarlo como marca o fabricarlo.",
    dotsandboxes_history_spread_title: "Cómo se convirtió en «Puntos y Cuadrados»",
    dotsandboxes_history_spread_p1: "En los países de habla inglesa el juego pasó a conocerse simplemente como «Dots and Boxes», el nombre que la mayoría de los jugadores reconocerían hoy, aunque su historia documentada se remonta a la descripción francesa de Lucas en el siglo XIX.",
    dotsandboxes_history_modern_title: "Un tema serio en la teoría de juegos",
    dotsandboxes_history_modern_p1: "A pesar de su sencillez, Puntos y Cuadrados resultó tener una estrategia sorprendentemente profunda, y se convirtió en un caso de estudio favorito de la teoría combinatoria de juegos. El matemático Elwyn Berlekamp - junto con John Conway y Richard Guy en su obra de referencia «Winning Ways for Your Mathematical Plays» - analizó formalmente el final de la partida, incluyendo la «estrategia del doble cruce» y la «regla de las cadenas largas»: la idea de que un jugador experto sacrifica deliberadamente un par de cuadrados al final de una cadena para mantener el control de quién se ve obligado a abrir la siguiente.",
    dotsandboxes_history_modern_p2: "Berlekamp escribió después un libro entero dedicado al juego, «The Dots and Boxes Game: Sophisticated Child's Play», explicando cuánta profundidad estratégica se esconde tras un juego lo bastante sencillo como para que un niño lo aprenda en un minuto.",
    dotsandboxes_term_preset: "Líneas iniciales (opcional)",
    dotsandboxes_rules_preset: "En «Líneas iniciales» puedes empezar con pocas o muchas líneas ya trazadas, en un lugar distinto cada partida. Se dibujan más gruesas y con un punto blanco, no son de nadie y cuentan como líneas trazadas. Ninguna casilla empieza con más de dos lados. Con «Ninguna» el juego es el normal.",
});
I18n.markTextLoaded("es");
