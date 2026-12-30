// text/es/loosen.js
// Rules and history texts of loosen (es). Loaded by loosen-rules.html and loosen-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.es, {
    lr_rules_title: "Soltar los anillos – reglas",
    lr_rules_intro: "Soltar los anillos es un rompecabezas de anillos enganchados entre sí: gíralos hasta que se suelten uno tras otro.",
    lr_rules_basics_title: "Las reglas",
    lr_term_rings: "Anillos",
    lr_rules_rings: "Cada anillo tiene una abertura. Los anillos que se solapan están enganchados como los eslabones de una cadena: en uno de sus dos cruces queda encima uno, en el otro el otro - el anillo de abajo se dibuja interrumpido allí.",
    lr_term_turn: "Girar",
    lr_rules_turn: "Toca un anillo para girarlo un cuarto de vuelta en sentido horario; los dos botones giran el anillo elegido a la izquierda o a la derecha. Cada anillo enganchado gira un cuarto al revés, como engranajes.",
    lr_term_free: "Libre",
    lr_rules_free: "Un anillo está libre cuando su abertura está en el cruce donde el anillo enganchado queda encima - para cada anillo aún enganchado. Un anillo enganchado a dos o más anillos todavía no puede soltarse. Toca un anillo libre y sale.",
    lr_term_goal: "Objetivo",
    lr_rules_goal: "Saca todos los anillos. La línea sobre los anillos muestra el mínimo de movimientos; girar y sacar cuentan cada uno como un movimiento.",
    lr_term_levels: "Niveles",
    lr_rules_levels: "Fácil: 3 anillos. Medio: 4 o 5. Difícil: 6 o 7, con un anillo enganchado a otros tres.",
    lr_term_help: "Ayuda",
    lr_rules_help: "Deshacer anula un movimiento. Pista marca el anillo del siguiente movimiento de un camino más corto. No hay límite de tiempo.",
    lr_rules_example_title: "Ejemplo",
    lr_rules_example: "El anillo 1 solo está enganchado al anillo 2. Su abertura está en el cruce de arriba, donde el anillo 2 queda encima: así que el anillo 1 está libre. El anillo 2 aún no: su abertura no está en el cruce de abajo, donde el anillo 1 queda encima.",
    lr_history_title: "Historia de Soltar los anillos",
    lr_history_old_title: "Antiguos rompecabezas de anillos",
    lr_history_old_p1: "Los rompecabezas en los que hay que liberar anillos son antiguos. El más conocido, los anillos chinos, lo describe Luca Pacioli hacia 1500 en su manuscrito De viribus quantitatis y lo imprimió en 1550 Gerolamo Cardano; en China se menciona por primera vez a comienzos del siglo XVI. No se sabe dónde se inventó.",
    lr_history_new_title: "Un rompecabezas nuevo en papel",
    lr_history_new_p1: "Soltar los anillos se creó para PaperGames: anillos planos con una abertura, vistos desde arriba, que giran como engranajes. Como un anillo solo se suelta donde su vecino queda encima, el entrelazado del dibujo forma parte del rompecabezas.",
  loosen_sum_goal: "Saca todos los anillos.",
  loosen_sum_step1: "Toca un anillo: gira un cuarto. Los anillos enganchados giran al revés.",
  loosen_sum_step2: "Un anillo está libre cuando su hueco está donde el otro anillo está encima.",
  loosen_sum_step3: "Toca un anillo libre para sacarlo.",
  loosen_pic_free: "El anillo 1 está libre: su hueco está donde el anillo 2 pasa por encima. El anillo 2 aún no está libre.",
  loosen_pic_turn: "Arriba: antes. Abajo: el anillo 2 giró una vez, el anillo 1 al revés.",
  loosen_sum_end: "Resuelto cuando no quede ningún anillo.",
  loosen_pic_out: "El anillo 1 sale. Ahora el anillo 2 cuelga libre."
});
I18n.markTextLoaded("es");
