// text/es/animalchess.js
// Rules and history texts of animalchess (es). Loaded by animalchess-rules.html and animalchess-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.es, {
    animalchess_rules_title: "Reglas del ajedrez de animales",
    animalchess_rules_intro: "Así juega PaperGames al ajedrez de animales (Dou Shou Qi).",
    animalchess_rules_basics_title: "La idea básica",
    animalchess_term_board: "El tablero",
    animalchess_rules_board: "El tablero tiene 7 columnas y 9 filas. En el centro hay dos ríos de 2 por 3 casillas. En el centro de cada fila de salida hay una guarida (una casita), rodeada de tres trampas (círculos tachados).",
    animalchess_term_animals: "Los animales",
    animalchess_rules_animals: "Cada bando tiene ocho animales, del más débil al más fuerte: 1 rata, 2 gato, 3 perro, 4 lobo, 5 leopardo, 6 tigre, 7 león, 8 elefante. Las piezas blancas son discos blancos y las negras, discos negros. El número de cada pieza es su rango. Empiezan las blancas.",
    animalchess_term_move: "Mover",
    animalchess_rules_move: "En tu turno mueve un animal una casilla en horizontal o vertical, nunca en diagonal. Ningún animal puede entrar en su propia guarida.",
    animalchess_term_capture: "Capturar",
    animalchess_rules_capture: "Muévete sobre un animal enemigo de rango igual o menor para capturarlo. La rata puede capturar también al elefante, y el elefante puede capturar a la rata.",
    animalchess_term_water: "Agua",
    animalchess_rules_water: "Solo la rata puede entrar en el agua. No hay capturas entre agua y tierra: una rata en el agua solo captura a una rata en el agua, y ningún animal en tierra captura a una rata en el agua.",
    animalchess_term_jump: "Saltar",
    animalchess_rules_jump: "El león y el tigre saltan en línea recta por encima de un río, en horizontal o vertical, y al caer pueden capturar un animal de rango igual o menor. Una rata de cualquier bando que nade en el camino impide el salto.",
    animalchess_term_trap: "Trampas",
    animalchess_rules_trap: "Un animal en una trampa del otro bando no tiene fuerza: cualquier animal de ese bando puede capturarlo. Tus propias trampas no afectan a tus animales.",
    animalchess_rules_end_title: "Cómo termina la partida",
    animalchess_term_win: "Ganar",
    animalchess_rules_win: "Ganas al llevar un animal a la guarida del otro bando o al capturar todos sus animales. Un jugador puede abandonar en cualquier momento.",
    animalchess_term_draw: "Tablas",
    animalchess_rules_draw: "Hay tablas cuando un jugador no puede mover, cuando la misma posición con el mismo bando en turno aparece por tercera vez, o tras 50 jugadas de cada bando sin capturas. Las dos últimas son reglas de PaperGames contra las idas y venidas sin fin.",
    animalchess_rules_versions_title: "Qué versión se juega aquí",
    animalchess_rules_versions: "Hay muchas versiones de este juego. Algunas intercambian perro y lobo, otras reflejan la posición inicial, prohíben al elefante capturar a la rata o dejan que una rata en el agua capture en tierra, y algunas dan por perdido a quien no puede mover. PaperGames juega la versión descrita arriba.",
    animalchess_rules_sources_title: "Fuentes",
    animalchess_history_title: "La historia del ajedrez de animales",
    animalchess_history_origins_title: "De China",
    animalchess_history_origins_p1: "Dou Shou Qi significa aproximadamente «el juego de los animales que luchan». En China es un juego conocido de niños y familias. También se llama juego de la selva.",
    animalchess_history_age_title: "¿Cuántos años tiene?",
    animalchess_history_age_p1: "Nadie lo sabe con certeza. A menudo se dice que data de hacia 1900. Algunos creen que surgió de juegos de tablero chinos más antiguos, pero no hay pruebas claras.",
    animalchess_history_modern_title: "En PaperGames",
    animalchess_history_modern_p1: "PaperGames dibuja sus propios animales en blanco y negro, para que el juego se lea en una pantalla de tinta electrónica, y pone el rango en cada pieza.",
    animalchess_rules_sources: "Wikipedia, \"Jungle (board game)\": https://en.wikipedia.org/wiki/Jungle_(board_game) · Leiden University, \"Dou Shou Qi\": https://liacs.leidenuniv.nl/~visjk/doushouqi/about.html"
});
I18n.markTextLoaded("es");
