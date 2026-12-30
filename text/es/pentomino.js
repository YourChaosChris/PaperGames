// text/es/pentomino.js
// Rules and history texts of pentomino (es). Loaded by pentomino-rules.html and pentomino-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.es, {
    pt_rules_title: "Puzle de pentominós – reglas",
    pt_rules_intro: "Llena un rectángulo con piezas de cinco cuadrados.",
    pt_rules_basics_title: "Las reglas",
    pt_term_pieces: "Las piezas",
    pt_rules_pieces: "Hay exactamente doce formas de unir cinco cuadrados lado con lado, si las formas giradas o volteadas cuentan como iguales. Cada pieza lleva su letra habitual (F, I, L, N, P, T, U, V, W, X, Y, Z) y su propio dibujo en blanco y negro.",
    pt_term_lay: "Colocar",
    pt_rules_lay: "Elige una pieza debajo del tablero. Girar ↻ y Voltear ⇋ cambian cómo está; su punto marca una casilla. Toca la casilla donde debe ir el punto: si la pieza cabe, se coloca. Toca una pieza colocada para recogerla. No hace falta arrastrar. Si no encaja con el punto allí, se prueban los otros cuadrados de la pieza en ese cuadrado, en un orden fijo.",
    pt_term_free: "Colocación libre",
    pt_rules_free: "Coloca las piezas hasta llenar el rectángulo: cualquier relleno vale. Fácil: 5 piezas en 5 × 5. Medio: 8 piezas en 5 × 8. Difícil: las 12 en 6 × 10, 5 × 12, 4 × 15 o 3 × 20.",
    pt_term_fixed: "Piezas de inicio dadas",
    pt_rules_fixed: "En 6 × 10 algunas piezas están fijas (marcos interiores discontinuos); las demás encajan de una sola manera. Fácil: 3 piezas por colocar, Medio: 5, Difícil: 7.",
    pt_term_pattern: "Rellenar la figura",
    pt_rules_pattern: "Aparece una figura al azar formada por 3 piezas (Fácil), 4 (Medio) o 5 (Difícil) unidas por los lados. Las casillas negras están bloqueadas. Coloca exactamente las piezas que hay bajo el tablero para llenar la figura. Toda figura tiene solución y no hay límite de tiempo.",
    pt_term_blocks: "Casillas bloqueadas",
    pt_rules_blocks: "Un tablero de 7 × 7 con nueve casillas negras bloqueadas y un juego de diez piezas: una de cada tamaño de 1, 2, 3 y 4 casillas y seis de cinco casillas (L, N, P, T, U, Y). Juntas cubren exactamente las 40 casillas libres. Cada puzle tiene un número del 1 al 99999: el mismo número da siempre el mismo puzle, así que se puede compartir. Si el campo queda vacío, se elige un número al azar. Todos los puzles tienen solución y no hay límite de tiempo.",
    pt_term_help: "Pista",
    pt_rules_help: "La pista marca dónde va la siguiente pieza. Si una pieza colocada bloquea toda solución, la nombra.",
    pt_rules_example_title: "Ejemplo",
    pt_rules_example: "Un tablero Fácil resuelto: cinco piezas llenan el cuadrado de 5 × 5.",
    pt_history_title: "Historia del puzle de pentominós",
    pt_history_early_title: "Dudeney y Golomb",
    pt_history_early_p1: "El rompecabezas más antiguo que se conoce con las doce piezas está en el libro de Henry Dudeney The Canterbury Puzzles, de 1907. El nombre «pentominó» procede del matemático Solomon Golomb, que empezó a describir estas formas en 1953; la columna de pasatiempos de Martin Gardner en Scientific American las dio a conocer.",
    pt_history_count_title: "Las soluciones contadas",
    pt_history_count_p1: "¿Cuántas formas hay de llenar 6 × 10? C. B. y Jenifer Haselgrove lo calcularon con ordenador en 1960: 2339, sin contar copias giradas o volteadas de una solución entera. Para 5 × 12 hay 1010, para 4 × 15 hay 368 y para 3 × 20 solo 2.",
    pt_history_blocks_title: "Casillas bloqueadas",
    pt_history_blocks_p1: "Los puzles en los que algunas casillas de un tablero están bloqueadas y el resto se rellena con piezas hechas de cuadrados se remontan a los problemas de pentominós del siglo XX: en 1958, Dana Scott hizo que un ordenador encontrara todas las formas de llenar un tablero de 8 × 8 con los doce pentominós alrededor de un hueco de 2 × 2 en el centro. La variante de aquí tiene su propio tablero de 7 × 7, su propio juego de diez piezas y un número de puzle que decide qué nueve casillas quedan bloqueadas.",
  pentomino_sum_goal: "Rellena la forma con las piezas.",
  pentomino_sum_step1: "Elige una pieza debajo del tablero.",
  pentomino_sum_step2: "Gírala o dale la vuelta hasta que encaje.",
  pentomino_sum_step3: "Toca el tablero para colocarla. Toca una pieza colocada para retirarla.",
  pentomino_pic_turn: "La misma pieza, girada.",
  pentomino_sum_end: "Resuelto cuando no quede nada vacío.",
  pentomino_pic_full: "Cinco piezas llenan el cuadrado."
});
I18n.markTextLoaded("es");
