// text/es/advent.js
// Rules and history texts of advent (es). Loaded by advent-rules.html and advent-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.es, {
    adv_rules_title: "Calendario de Adviento de acertijos: cómo funciona",
    adv_rules_intro: "24 puertas del 1 al 24 de diciembre, cada una con un pequeño acertijo. Se vuelven un poco más difíciles al acercarse el día 24.",
    adv_rules_basics_title: "Las reglas",
    adv_term_doors: "Las puertas",
    adv_rules_doors: "La puerta n se abre el día n de diciembre (según el reloj de tu dispositivo), pero solo cuando se haya resuelto la puerta n - 1. Antes del 1 de diciembre todas están cerradas; desde el 25 de diciembre están abiertas. Una puerta cerrada tiene el borde discontinuo sobre un fondo rayado, una abierta tiene el borde grueso y una resuelta es negra con una marca.",
    adv_term_kinds: "Los acertijos",
    adv_rules_kinds: "Interruptor, mini sudoku (4 x 4 y 6 x 6), nonograma, Futoshiki, Torres y Calcudoku, cada uno con una única solución. Todos los dispositivos muestran el mismo acertijo tras la misma puerta.",
    adv_term_input: "Jugar",
    adv_rules_input: "Toca una casilla y luego un número de abajo; «Borrar» vacía la casilla. En el nonograma, cada toque la rellena, la marca con una cruz y luego la deja vacía. En Interruptor, un toque cambia la luz y sus vecinas. Una puerta queda resuelta cuando todo está correcto.",
    adv_term_try: "Probar",
    adv_rules_try: "En el menú, «Abrir todas las puertas (para probar)» las abre todas a la vez; está desactivado de forma predeterminada. Tu progreso se queda en este dispositivo y nunca se envía a ningún sitio.",
    adv_history_title: "La historia del calendario de Adviento",
    adv_history_home_title: "Líneas de tiza e imágenes",
    adv_history_home_p1: "En el siglo XIX, las familias de Alemania contaban en casa los días hasta Navidad, por ejemplo con líneas de tiza en una puerta, borrando una cada día, o colgando imágenes una a una. Se cree que el calendario casero más antiguo que se conoce data de mediados de siglo.",
    adv_history_print_title: "Los primeros calendarios impresos",
    adv_history_print_p1: "Los calendarios impresos aparecieron en los primeros años del siglo XX: en 1902, un «reloj de Navidad» infantil de una librería de Hamburgo, y poco después un calendario ilustrado de Gerhard Lang, editor de Múnich (1903 o 1908, según la fuente).",
    adv_history_doors_title: "Puertas pequeñas",
    adv_history_doors_p1: "Los calendarios con pequeñas puertas o ventanas que se abrían se extendieron hacia 1920. Durante la Segunda Guerra Mundial se racionó el papel y la impresión de estos calendarios se detuvo en gran medida; después de 1945 volvieron, entre otros, gracias al editor Richard Sellmer de Stuttgart, cuyo primer calendario salió para la temporada de 1946.",
    adv_history_today_title: "Chocolate y acertijos",
    adv_history_today_p1: "Se conocen calendarios con chocolate desde la década de 1950. Hoy también hay calendarios con un acertijo detrás de cada puerta; este ofrece pequeños acertijos de lógica de PaperGames.",
  advent_sum_goal: "Resuelve un rompecabezas tras cada una de las 24 puertas.",
  advent_sum_step1: "Una puerta se abre en su día de diciembre.",
  advent_sum_step2: "La puerta anterior debe estar resuelta.",
  advent_sum_step3: "Ábrela y resuelve el rompecabezas.",
  advent_pic_doors: "Resuelto, abierto, cerrado.",
  advent_sum_end: "Una puerta está hecha si su rompecabezas está bien."
});
I18n.markTextLoaded("es");
