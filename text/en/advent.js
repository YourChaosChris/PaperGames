// text/en/advent.js
// Rules and history texts of advent (en). Loaded by advent-rules.html and advent-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.en, {
    adv_rules_title: "Puzzle Advent Calendar: how it works",
    adv_rules_intro: "24 doors from 1 to 24 December, one small puzzle behind each. The puzzles get a little harder towards the 24th.",
    adv_rules_basics_title: "The rules",
    adv_term_doors: "The doors",
    adv_rules_doors: "Door n opens on n December (by the clock of your device), but only when door n - 1 is solved. Before 1 December every door is closed; from 25 December every door is open. A closed door has a dashed edge on a striped field, an open one a thick edge, a solved one is black with a tick.",
    adv_term_kinds: "The puzzles",
    adv_rules_kinds: "Light Switch, mini Sudoku (4 x 4 and 6 x 6), picture logic, Futoshiki, Skyscrapers and Calcudoku, each with exactly one solution. Every device shows the same puzzle behind the same door.",
    adv_term_input: "Playing",
    adv_rules_input: "Tap a cell, then a number below; \"Erase\" empties the cell. In picture logic a tap makes a cell filled, then crossed, then empty. In Light Switch a tap switches the light and its neighbours. A door is solved as soon as everything is right.",
    adv_term_try: "Trying it out",
    adv_rules_try: "In the Menu, \"Open all doors (to try it out)\" opens every door at once; it is off by default. Your progress stays on this device and is never sent anywhere.",
    adv_history_title: "The History of the Advent Calendar",
    adv_history_home_title: "Chalk lines and pictures",
    adv_history_home_p1: "In the 19th century, families in Germany counted the days to Christmas at home, for example with chalk lines on a door, one wiped away each day, or with pictures hung up one by one. The oldest known home-made calendar is thought to date from around the middle of the century.",
    adv_history_print_title: "The first printed calendars",
    adv_history_print_p1: "Printed calendars appeared in the first years of the 20th century: a \"Christmas clock\" for children from a Hamburg bookshop in 1902, and soon after a picture calendar from the Munich publisher Gerhard Lang (1903 or 1908, depending on the source).",
    adv_history_doors_title: "Small doors",
    adv_history_doors_p1: "Calendars with small doors or windows to open spread from around 1920. During the Second World War paper was rationed and the printing of such calendars largely stopped; after 1945 they returned, among others from the Stuttgart publisher Richard Sellmer, whose first calendar came out for the 1946 season.",
    adv_history_today_title: "Chocolate and puzzles",
    adv_history_today_p1: "Calendars filled with chocolate are known from the 1950s. Today there are also calendars with a puzzle behind every door; this one shows small logic puzzles from PaperGames.",
    advent_sum_goal: "Solve a puzzle behind each of the 24 doors.",
    advent_sum_step1: "A door opens on its day in December.",
    advent_sum_step2: "The door before it must be solved.",
    advent_sum_step3: "Open it and solve the puzzle.",
    advent_pic_doors: "Solved, open, closed.",
    advent_sum_end: "A door is done when its puzzle is right.",
});
I18n.markTextLoaded("en");
