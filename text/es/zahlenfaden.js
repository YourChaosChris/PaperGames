// text/es/zahlenfaden.js
// Rules and history texts of zahlenfaden (es). Loaded by zahlenfaden-rules.html and zahlenfaden-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.es, {
    zf_rules_title: "Reglas de Hilo numérico",
    zf_rules_intro: "Una cuadrícula cuadrada con algunas casillas numeradas. Traza una sola línea que la recorra entera.",
    zf_rules_basics_title: "Las reglas",
    zf_term_line: "La línea",
    zf_rules_line: "La línea empieza en 1 y va de casilla en casilla: arriba, abajo, izquierda o derecha, nunca en diagonal. Toca una casilla junto al extremo o dibuja con el dedo desde el extremo.",
    zf_term_numbers: "Los números",
    zf_rules_numbers: "La línea debe pasar por los números en orden: 1, 2, 3, etc. Termina en el número más alto.",
    zf_term_cut: "Volver atrás",
    zf_rules_cut: "Toca una casilla de la línea para acortarla hasta ahí. «Deshacer» anula el último toque o trazo.",
    zf_term_goal: "La meta",
    zf_rules_goal: "El acertijo está resuelto cuando la línea ha visitado cada casilla exactamente una vez. Cada acertijo tiene una sola solución.",
    zf_term_sizes: "Tamaños",
    zf_rules_sizes: "5 x 5, 6 x 6, 7 x 7 y 8 x 8 casillas. Los acertijos nuevos se crean en el dispositivo; no hay límite de tiempo.",
    zf_term_help: "Pista",
    zf_rules_help: "La pista marca la casilla siguiente. Si la línea se ha desviado, marca la última casilla que aún es correcta.",
    zf_history_title: "Historia de Hilo numérico",
    zf_history_old_title: "Recorrer todas las casillas",
    zf_history_old_p1: "Los acertijos que piden recorrer todas las casillas de un tablero se remontan al recorrido del caballo de ajedrez, estudiado desde hace más de mil años. Los matemáticos llaman camino hamiltoniano al que visita cada punto exactamente una vez, por el matemático irlandés William Rowan Hamilton y su juego de viaje de 1857.",
    zf_history_path_title: "Números a lo largo del camino",
    zf_history_path_p1: "En los años 2000, revistas y periódicos publicaron muchas cuadrículas en las que números consecutivos forman un camino. En los últimos años se hizo popular en internet una variante con solo unos pocos números, donde se dibuja la línea.",
    zf_history_here_title: "Esta versión",
    zf_history_here_p1: "Hilo numérico es nuestra propia versión, con acertijos propios creados en el dispositivo a partir de un valor aleatorio. No hay muros, reloj ni racha diaria, y las páginas están dibujadas para pantallas de tinta electrónica.",
    zf_history_here_p1_store: "Hilo numérico es nuestra propia versión, con acertijos propios creados a partir de un valor aleatorio. No hay muros, reloj ni racha diaria.",
  zahlenfaden_sum_goal: "Dibuja una línea por todas las casillas.",
  zahlenfaden_sum_step1: "Empieza en 1 y toca la casilla junto al final de la línea.",
  zahlenfaden_sum_step2: "Arriba, abajo, izquierda o derecha, nunca en diagonal.",
  zahlenfaden_sum_step3: "Pasa por los números en orden: 1, 2, 3.",
  zahlenfaden_pic_start: "La línea comienza en 1.",
  zahlenfaden_sum_end: "Resuelto cuando la línea pasa por cada casilla una vez y termina en el número más alto.",
  zahlenfaden_pic_solved: "Las nueve casillas, en el orden correcto."
});
I18n.markTextLoaded("es");
