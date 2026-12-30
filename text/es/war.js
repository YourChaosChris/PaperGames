// text/es/war.js
// Rules and history texts of war (es). Loaded by war-rules.html and war-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.es, {
    war_rules_title: "Reglas de la Guerra",
    war_rules_intro: "Un juego de cartas de pura suerte para dos: gana la carta más alta y el empate es guerra.",
    war_rules_basics_title: "Las reglas",
    war_term_cards: "Las cartas",
    war_rules_cards: "32 cartas: 7, 8, 9, 10, jota, reina, rey y as en cuatro palos. El as es la más alta; el palo no cuenta. Cada jugador recibe 16 cartas en un montón boca abajo.",
    war_term_round: "Una ronda",
    war_rules_round: "Ambos levantan la carta de arriba de su montón. La más alta gana las dos cartas, que van debajo del montón del ganador.",
    war_term_war: "La guerra",
    war_rules_war: "Si las dos cartas son iguales, hay guerra: cada uno pone una carta boca abajo y otra boca arriba. La más alta boca arriba se lleva todas las cartas de la mesa. Si vuelven a empatar, la guerra sigue.",
    war_term_empty: "Sin cartas",
    war_rules_empty: "Quien en una guerra solo tiene una carta la levanta sin carta boca abajo. Quien no tiene ninguna carta que levantar pierde la partida.",
    war_term_modes: "Corta o hasta el final",
    war_rules_modes: "Corta (por defecto): tras 30 rondas gana quien tenga más cartas; con las mismas es empate. Hasta el final: se juega hasta que uno tenga las 32 cartas. Para que una partida larga no dé vueltas en círculo, las cartas ganadas van debajo del montón en orden aleatorio y, tras 2000 rondas, la partida termina en empate.",
    war_term_play: "Cómo se juega aquí",
    war_rules_play: "Juegas contra el ordenador. No hay decisiones: toca tu montón y se levantan las dos cartas. La mesa muestra la ronda, con las cartas boca abajo de la guerra como dorsos rayados, y los dos montones muestran cuántas cartas tienen.",
    war_rules_example_title: "Una guerra",
    war_rules_example: "La imagen muestra una guerra: ambos levantaron un 9; tras una carta boca abajo cada uno, el rey gana al 8.",
    war_history_title: "La historia de la Guerra",
    war_history_origins_title: "Un viejo juego infantil",
    war_history_origins_p1: "La Guerra es uno de los juegos de cartas más sencillos y a menudo el primero que aprenden los niños. En Gran Bretaña también se llama Battle. Ya en 1833 se mencionan variantes alemanas, en la enciclopedia de C. F. Schenkel. Un juego emparentado es Beggar-my-neighbour.",
    war_history_end_title: "¿Termina siempre?",
    war_history_end_p1: "Una partida de Guerra puede durar mucho y, en teoría, quizá no terminar nunca. La mayoría de las descripciones tampoco aclaran qué pasa si a un jugador se le acaban las cartas durante una guerra. Los matemáticos han estudiado si el juego debe terminar; el orden en que las cartas ganadas vuelven bajo el montón puede cambiar el resultado.",
    war_history_modern_title: "La Guerra en PaperGames",
    war_history_modern_p1: "Como la Guerra puede durar mucho, PaperGames ofrece por defecto una partida corta de 30 rondas. Las cartas ganadas van bajo el montón en orden aleatorio, y quien en una guerra solo tiene una carta la levanta: una de las formas habituales de resolver esa duda.",
  war_sum_goal: "Gana todas las cartas.",
  war_sum_step1: "Ambos vuelven su carta superior.",
  war_sum_step2: "La carta más alta toma ambas.",
  war_sum_step3: "Cartas iguales: guerra. Una boca abajo, una boca arriba.",
  war_pic_higher: "El rey gana al 9.",
  war_sum_end: "Quien no tenga cartas para voltear pierde.",
  war_pic_tie: "Dos jotas. En la guerra, el as gana todo."
});
I18n.markTextLoaded("es");
