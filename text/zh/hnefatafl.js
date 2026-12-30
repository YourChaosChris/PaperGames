// text/zh/hnefatafl.js
// Rules and history texts of hnefatafl (zh). Loaded by hnefatafl-rules.html and hnefatafl-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.zh, {
    hnefatafl_rules_title: "赫纳弗塔福规则",
    hnefatafl_rules_intro: "关于 PaperGames 如何演绎这款古老的北欧攻城游戏（Brandub 变体，7x7 棋盘）的简明参考——无论你是想重新捡起来，还是刚开始学习，都能用得上。",
    hnefatafl_rules_basics_title: "基本玩法",
    hnefatafl_term_setup: "初始摆放",
    hnefatafl_rules_setup: "国王起始位于正中央的王座上，由四名护卫守护，被来自棋盘四条边中点的八名攻方棋子团团围住。攻方先行，双方的目标截然不同：国王一方希望他能成功逃脱，攻方则要把他困死。",
    hnefatafl_term_moving: "移动",
    hnefatafl_rules_moving: "无论是攻方、护卫还是国王，每枚棋子的走法都和车一样：可以沿直线走任意距离，但不能穿过或落在其他棋子上。王座和四个角格，除国王之外任何人都不得进入，只有国王可以自由进出。",
    hnefatafl_term_capture: "吃子",
    hnefatafl_rules_capture: "普通棋子通过“夹击吃子法”被吃掉：把它夹在两枚敌方棋子之间（或一枚敌方棋子与王座、角格之间）的相对两侧，它就会被移除。只有刚刚移动的那一步才能触发吃子，所以自己主动把棋子走到两枚敌方棋子中间，永远是安全的。",
    hnefatafl_rules_end_title: "赢得对局",
    hnefatafl_term_win: "对局如何结束",
    hnefatafl_rules_win: "国王一方只要抵达四个角格中的任意一个，即刻获胜。攻方则要在国王四面都布下己方棋子，将其彻底包围才能获胜（棋盘边缘也算作其中一面，所以一个被逼到边缘的国王，只需三面被围就可能被困死）。",
    hnefatafl_history_title: "赫纳弗塔福的历史",
    hnefatafl_history_origins_title: "一款维京时代的棋类游戏",
    hnefatafl_history_origins_p1: "赫纳弗塔福（意为“国王之桌”）属于更广义的塔夫尔（Tafl）棋类游戏家族，从铁器时代起、一直到中世纪早期，都在斯堪的纳维亚、不列颠群岛和北欧各地流传——远早于国际象棋从南方传入这一地区。",
    hnefatafl_history_origins_p2: "从爱尔兰到乌克兰，各地都出土过相关的棋盘和棋子遗物，好几部古北欧萨迦（Saga）中也都提到过这款游戏，其中一则甚至描写挪威国王临终之际，身边人还在下一局塔夫尔棋——足见它曾多么深入地融入日常生活。",
    hnefatafl_history_design_title: "一场不对称的围困",
    hnefatafl_history_design_p1: "与国际象棋不同，塔夫尔棋的双方完全不对称：一支规模较小的守护力量，要在棋盘中央保护一位国王，面对数量明显占优的围攻大军——而且双方追求的目标截然不同，一方要逃脱，另一方要围捕，而不是共同追求“消灭对方国王”这一个目标。",
    hnefatafl_history_design_p2: "正是这种不对称性，造就了如此多的变体：不同地区、不同世纪流传下来的棋盘尺寸从 7x7 一直到 19x19 都有记载，围困国王的规则也各不相同——因为与国际象棋不同，在这款游戏随着国际象棋传遍欧洲而逐渐式微之前，从未有过一套统一的规则手册将它标准化。",
    hnefatafl_history_version_title: "本应用的版本",
    hnefatafl_history_version_p1: "PaperGames 采用规模较小的 Brandub 变体（7x7 棋盘，历史上多与爱尔兰相关），并为移动和吃子制定了一套明确、自洽的规则——因为现存的历史文献在一些细节问题上确实存在分歧，本应用没有选择严格照搬某一个特定的中世纪复原方案。",
  hnefatafl_sum_goal: "两支不相等的阵营。白方想把王（王冠）送到角落，黑方想把王围住。",
  hnefatafl_sum_step1: "轻点你的棋子。",
  hnefatafl_sum_step2: "在水平或垂直方向上点选任意远的空格，不能跳过棋子，且只有王可以使用中间格子和角落。",
  hnefatafl_sum_step3: "如果敌方棋子被你移动的棋子和另一枚你的棋子夹在中间，就把它移出棋盘。",
  hnefatafl_pic_capture: "黑方走到白棋旁边，被两枚黑棋夹住并被拿走。",
  hnefatafl_pic_safe: "自己走到两个敌人之间是安全的。只有刚移动的棋子会捕获。",
  hnefatafl_sum_end: "王到达角落则白方获胜。王被四面敌人围住（棋盘边缘算作一个）则黑方获胜。",
  hnefatafl_pic_escape: "王到达角落：白方获胜。",
  hnefatafl_pic_surround: "在棋盘边缘只要有三枚黑棋围住即可，黑方获胜。"
});
I18n.markTextLoaded("zh");
