// text/zh/animalchess.js
// Rules and history texts of animalchess (zh). Loaded by animalchess-rules.html and animalchess-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.zh, {
    animalchess_rules_title: "斗兽棋规则",
    animalchess_rules_intro: "PaperGames 的斗兽棋玩法。",
    animalchess_rules_basics_title: "基本思路",
    animalchess_term_board: "棋盘",
    animalchess_rules_board: "棋盘有7列9行。中间有两条2乘3格的河。两端底线中央各有一个兽穴（小房子），周围有三个陷阱（打叉的圆圈）。",
    animalchess_term_animals: "动物",
    animalchess_rules_animals: "双方各有八只动物，从弱到强：1鼠、2猫、3狗、4狼、5豹、6虎、7狮、8象。白方棋子是白色圆片，黑方是黑色圆片。棋子上的数字是它的等级。白方先走。",
    animalchess_term_move: "走法",
    animalchess_rules_move: "轮到你时，把一只动物横向或纵向走一格，不能斜走。任何动物都不能进入自己的兽穴。",
    animalchess_term_capture: "吃子",
    animalchess_rules_capture: "走到等级相同或更低的敌方动物上即可吃掉它。鼠也能吃象，象也能吃鼠。",
    animalchess_term_water: "水",
    animalchess_rules_water: "只有鼠能下水。水陆之间不能吃子：水中的鼠只能吃水中的鼠，岸上的动物不能吃水中的鼠。",
    animalchess_term_jump: "跳河",
    animalchess_rules_jump: "狮和虎可以横向或纵向直接跳过河，并可吃掉落点上等级相同或更低的动物。任何一方的鼠在途中游泳都会阻止跳跃。",
    animalchess_term_trap: "陷阱",
    animalchess_rules_trap: "站在对方陷阱里的动物没有战力：对方任何动物都能吃它。自己的陷阱不影响自己的动物。",
    animalchess_rules_end_title: "胜负",
    animalchess_term_win: "获胜",
    animalchess_rules_win: "把一只动物走进对方兽穴，或吃光对方的动物即获胜。可以随时认输。",
    animalchess_term_draw: "和棋",
    animalchess_rules_draw: "当一方无棋可走、同一方走棋的同一局面第三次出现，或双方各走50步没有吃子时为和棋。后两条是 PaperGames 为防止无休止来回走动而设的规则。",
    animalchess_rules_versions_title: "本站采用的版本",
    animalchess_rules_versions: "这种棋有很多版本。有的交换狗和狼，有的镜像开局摆法，有的禁止象吃鼠或允许水中的鼠吃岸上的动物，有的规定无棋可走者判负。PaperGames 采用上述版本。",
    animalchess_rules_sources_title: "资料来源",
    animalchess_history_title: "斗兽棋的历史",
    animalchess_history_origins_title: "来自中国",
    animalchess_history_origins_p1: "斗兽棋的意思是“野兽相斗的棋”。它是中国常见的儿童和家庭游戏，也叫丛林棋或兽棋。",
    animalchess_history_age_title: "它有多古老？",
    animalchess_history_age_p1: "没有人能确定。常见的说法是大约1900年前后。有人认为它源自更早的中国棋类，但没有明确证据。",
    animalchess_history_modern_title: "在 PaperGames",
    animalchess_history_modern_p1: "PaperGames 用黑白两色画了自己的动物，便于在墨水屏上辨认，并在每个棋子上标出等级。",
    animalchess_rules_sources: "Wikipedia, \"Jungle (board game)\": https://en.wikipedia.org/wiki/Jungle_(board_game) · Leiden University, \"Dou Shou Qi\": https://liacs.leidenuniv.nl/~visjk/doushouqi/about.html"
});
I18n.markTextLoaded("zh");
