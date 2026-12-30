// text/es/wuerfelspur.js
// Rules and history texts of wuerfelspur (es). Loaded by wuerfelspur-rules.html and wuerfelspur-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.es, {
    wuerfelspur_rules_title: "Reglas de Ruta de dado",
    wuerfelspur_rules_intro: "Una carrera en una hoja de puntos. Lanzas un dado y trazas una línea desde tu último punto, en la dirección que muestra la tabla. Quien llegue primero a la fila inferior gana.",
    wuerfelspur_rules_basics_title: "Las reglas",
    wuerfelspur_term_board: "El tablero",
    wuerfelspur_rules_board: "Una cuadrícula de puntos, 7 a lo ancho y 9 a lo alto. Dos jugadores empiezan en la fila superior en puntos distintos: la línea continua y la línea discontinua. La tabla debajo del tablero indica qué paso da cada número.",
    wuerfelspur_term_roll: "Lanzamiento",
    wuerfelspur_rules_roll: "Jugad por turnos. Pulsa Lanzar el dado y traza una línea desde tu último punto, un paso en la dirección que indica la tabla para ese número. Los pasos van hacia la izquierda, la derecha, abajo y en diagonal hacia abajo – nunca hacia arriba.",
    wuerfelspur_term_blocked: "Pasos bloqueados",
    wuerfelspur_rules_blocked: "Una línea no puede salir de la cuadrícula, no puede terminar en un punto que ya tenga una línea o una salida, y no puede cruzar otra diagonal. Si tu número da un paso así, se pierde y te quedas donde estás. Si ninguno de los seis números da un paso libre, estás atascado y el otro jugador gana.",
    wuerfelspur_term_end: "La meta",
    wuerfelspur_rules_end: "Quien llegue primero a la fila inferior gana. La línea continua tira primero, así que la línea discontinua tiene un último tiro. Si ambas llegan a la fila inferior en la misma ronda, el juego termina en empate.",
    wuerfelspur_term_computer: "El ordenador",
    wuerfelspur_rules_computer: "Contra el ordenador juegas con la línea continua y tiras primero; el ordenador tira por la línea discontinua por sí mismo. No hay nada que elegir: el dado decide cada paso.",
    wuerfelspur_term_settings: "Ajustes",
    wuerfelspur_rules_settings: "Las reglas anteriores describen el juego básico: 7 × 9 puntos, tabla fija, puntos de partida externos, sin cruces. Debajo del tablero puedes cambiar esto para la próxima partida: puntos de partida internos (el segundo y cuarto punto), diagonales que pueden cruzarse (un punto usado sigue bloqueado), un tablero mayor de 9 × 13 puntos y, contra el ordenador, el lado con el que juegas. Con \"Con opción\" la tabla cambia: 1 y 6 bajan, 3 sube, y con 2 eliges entre abajo-izquierda y abajo-derecha, con 4 entre izquierda y derecha, con 5 entre arriba-izquierda y arriba-derecha. Si solo uno de los dos pasos está libre, se toma automáticamente; el ordenador toma el paso con más puntos libres alrededor.",
    wuerfelspur_history_title: "La historia de Ruta de dado",
    wuerfelspur_history_origins_title: "Juegos en papel de puntos",
    wuerfelspur_history_origins_p1: "El papel cuadriculado y el de puntos llevan mucho tiempo siendo un terreno de juego para los juegos de lápiz: el timbiriche, sprouts y muchas carreras en las que cada jugador traza un camino. Solo hace falta una hoja, un bolígrafo y a menudo un dado.",
    wuerfelspur_history_chance_title: "El azar como árbitro",
    wuerfelspur_history_chance_p1: "Cuando un dado decide el paso, nadie puede planear un camino perfecto. La diversión está en las tiradas con suerte o sin ella, y en un camino que a veces acorrala a su propio creador. Los juegos de carreras con dado están entre los tipos más antiguos de juegos de dados.",
    wuerfelspur_history_here_title: "Ruta de dado aquí",
    wuerfelspur_history_here_p1: "La idea surgió de alguien que había visto un breve vídeo de una carrera a lápiz sobre puntos. Las reglas de aquí son nuestras: una nueva tabla de pasos que nunca sube, un paso bloqueado se pierde y el segundo jugador tiene un último tiro para que ambos hayan tirado las mismas veces.",
  wuerfelspur_sum_goal: "Sé el primero en llegar a la fila inferior.",
  wuerfelspur_sum_step1: "Toca «Lanzar el dado».",
  wuerfelspur_sum_step2: "Desde tu último punto, dibuja una línea un paso en la dirección que dice el número.",
  wuerfelspur_sum_step3: "Un paso bloqueado se pierde: te quedas donde estás.",
  wuerfelspur_pic_table: "Cada número tiene su dirección.",
  wuerfelspur_pic_trails: "Dos caminos desde arriba: uno continuo, otro de rayas. Nunca comparten un punto.",
  wuerfelspur_sum_end: "El primero en la fila de abajo gana. La línea de rayas aún puede lanzar una vez más."
});
I18n.markTextLoaded("es");
