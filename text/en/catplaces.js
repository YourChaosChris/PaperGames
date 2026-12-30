// text/en/catplaces.js
// Rules and history texts of catplaces (en). Loaded by catplaces-rules.html and catplaces-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.en, {
    kz_rules_title: "Cat Places Rules",
    kz_rules_intro: "Cat Places is a logic puzzle: find the one right spot for every cat. Everything can be worked out step by step - you never have to guess.",
    kz_rules_basics_title: "The rules",
    kz_term_place: "One per row, column and room",
    kz_rules_place: "The field has as many rows and columns as it has rooms - 5, 7 or 8. Every row, every column and every room (bordered by thick lines) holds exactly one cat.",
    kz_term_touch: "No touching",
    kz_rules_touch: "Two cats never touch: not side by side, not one above the other and not at a corner. The eight cells around a cat stay free.",
    kz_term_play: "Playing",
    kz_rules_play: "Tap a cell once to put a cat there, a second time for a dot - your own note that no cat goes there - and a third time to clear the cell. Cats that break a rule get a dashed frame.",
    kz_term_levels: "Levels",
    kz_rules_levels: "Easy: 5 x 5, Medium: 7 x 7, Hard: 8 x 8. On Easy it is enough to look at single rows, columns and rooms; Medium also needs you to think one cat ahead, Hard to compare several rooms with several rows.",
    kz_term_help: "Help",
    kz_rules_help: "Undo takes back your last tap. Hint frames a cat in the wrong place, or a cell where a cat belongs. There is no time limit.",
    kz_rules_example_title: "Example",
    kz_rules_example: "A small field with four rooms: every row, column and room holds one cat, and no two cats touch, not even at a corner.",
    kz_history_title: "History of Cat Places",
    kz_history_genre_title: "A puzzle from 2003",
    kz_history_genre_p1: "Among puzzle fans this kind of puzzle is called \"Star Battle\". The Dutch puzzle designer Hans Eendebak devised it for the World Puzzle Championship of 2003 in the Netherlands. Since then it has appeared in puzzle magazines, newspapers and apps under many names, often with two stars in every row, column and region of a larger field.",
    kz_history_cats_title: "Why cats?",
    kz_history_cats_p1: "Cat Places uses the simplest form, with one per row, column and room. Instead of stars there are sleeping cats: each wants a spot of its own and does not want to touch its neighbours. The drawings were made for this game.",
    catplaces_sum_goal: "Put one cat in every row, column and room.",
    catplaces_sum_step1: "Tap a field once for a cat.",
    catplaces_sum_step2: "Tap again for a dot, a note that no cat goes there.",
    catplaces_sum_step3: "Cats never touch, not even at a corner.",
    catplaces_pic_start: "Thick lines show the rooms.",
    catplaces_sum_end: "Solved when all cats are placed correctly.",
    catplaces_pic_done: "One cat per row, column and room.",
});
I18n.markTextLoaded("en");
