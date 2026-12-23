// text/ru/animalchess.js
// Rules and history texts of animalchess (ru). Loaded by animalchess-rules.html and animalchess-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.ru, {
    animalchess_rules_title: "Правила звериных шахмат",
    animalchess_rules_intro: "Так PaperGames играет в звериные шахматы (Доу Шоу Ци).",
    animalchess_rules_basics_title: "Главная идея",
    animalchess_term_board: "Доска",
    animalchess_rules_board: "На доске 7 столбцов и 9 рядов. Посередине лежат две реки по 2 на 3 клетки. Посередине каждого крайнего ряда есть логово (маленький домик), а вокруг него три ловушки (перечёркнутые круги).",
    animalchess_term_animals: "Звери",
    animalchess_rules_animals: "У каждой стороны восемь зверей, от самого слабого к самому сильному: 1 крыса, 2 кошка, 3 собака, 4 волк, 5 леопард, 6 тигр, 7 лев, 8 слон. Белые фишки — белые диски, чёрные — чёрные диски. Число на фишке — её ранг. Первыми ходят белые.",
    animalchess_term_move: "Ход",
    animalchess_rules_move: "В свой ход передвинь одного зверя на одну клетку по горизонтали или вертикали, никогда по диагонали. Ни один зверь не может войти в своё логово.",
    animalchess_term_capture: "Взятие",
    animalchess_rules_capture: "Пойди на чужого зверя того же или низшего ранга, чтобы взять его. Крыса может взять и слона, а слон может взять крысу.",
    animalchess_term_water: "Вода",
    animalchess_rules_water: "Только крыса может заходить в воду. Между водой и сушей взятия нет: крыса в воде бьёт только крысу в воде, и ни один зверь на суше не бьёт крысу в воде.",
    animalchess_term_jump: "Прыжки",
    animalchess_rules_jump: "Лев и тигр прыгают прямо через реку, по горизонтали или вертикали, и там, где приземляются, могут взять зверя того же или низшего ранга. Крыса любой стороны, плывущая на пути, не даёт прыгнуть.",
    animalchess_term_trap: "Ловушки",
    animalchess_rules_trap: "Зверь в ловушке соперника не имеет силы: любой зверь той стороны может его взять. Свои ловушки не вредят твоим зверям.",
    animalchess_rules_end_title: "Как заканчивается игра",
    animalchess_term_win: "Победа",
    animalchess_rules_win: "Ты побеждаешь, заведя зверя в логово соперника или взяв всех его зверей. Сдаться можно в любой момент.",
    animalchess_term_draw: "Ничья",
    animalchess_rules_draw: "Ничья, когда игрок не может ходить, когда та же позиция с той же стороной на ходу возникает в третий раз или после 50 ходов каждой стороны без взятия. Два последних — правила PaperGames против бесконечного хождения туда-сюда.",
    animalchess_rules_versions_title: "Какая версия здесь",
    animalchess_rules_versions: "У этой игры много версий. Одни меняют местами собаку и волка, другие зеркально расставляют фигуры, запрещают слону бить крысу или разрешают крысе из воды бить на суше, а в некоторых проигрывает тот, кто не может ходить. PaperGames играет по описанной выше версии.",
    animalchess_rules_sources_title: "Источники",
    animalchess_history_title: "История звериных шахмат",
    animalchess_history_origins_title: "Из Китая",
    animalchess_history_origins_p1: "Доу Шоу Ци значит примерно «игра дерущихся зверей». В Китае это хорошо известная детская и семейная игра. Её называют также игрой в джунгли.",
    animalchess_history_age_title: "Сколько ей лет?",
    animalchess_history_age_p1: "Точно никто не знает. Часто говорят, что она появилась около 1900 года. Некоторые считают, что она выросла из более старых китайских настольных игр, но ясных доказательств нет.",
    animalchess_history_modern_title: "На PaperGames",
    animalchess_history_modern_p1: "PaperGames рисует своих зверей в чёрно-белом, чтобы игру было видно на e-ink экране, и ставит ранг на каждую фишку.",
    animalchess_rules_sources: "Wikipedia, \"Jungle (board game)\": https://en.wikipedia.org/wiki/Jungle_(board_game) · Leiden University, \"Dou Shou Qi\": https://liacs.leidenuniv.nl/~visjk/doushouqi/about.html"
});
I18n.markTextLoaded("ru");
