// text/zh/wuerfelspur.js
// Rules and history texts of wuerfelspur (zh). Loaded by wuerfelspur-rules.html and wuerfelspur-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.zh, {
    wuerfelspur_rules_title: "《骰子之路》规则",
    wuerfelspur_rules_intro: "在点阵纸上进行的竞速游戏。掷骰子，并按照表格所示的方向，从你的最后一个点画出一条线。最先到达最下面一行的人获胜。",
    wuerfelspur_rules_basics_title: "游戏规则",
    wuerfelspur_term_board: "棋盘",
    wuerfelspur_rules_board: "横向7点、纵向9点的点阵。两位玩家（实线和虚线）从最上面一行的不同点出发。棋盘下方的表格显示每个点数对应的一步。",
    wuerfelspur_term_roll: "掷骰子",
    wuerfelspur_rules_roll: "轮流行动。点击“掷骰子”，从你的最后一个点出发，沿着该点数在表格中对应的方向画一条一步长的线。方向包括左、右、下和斜向下——绝不会向上。",
    wuerfelspur_term_blocked: "走不通的一步",
    wuerfelspur_rules_blocked: "线不能出界，不能结束在已有线条或起点的点上，也不能与其他斜线交叉。如果掷出的点数对应这样的一步，这一步作废，你留在原地。如果六个点数都走不出有效的一步，你就被困住了，对方获胜。",
    wuerfelspur_term_end: "终点",
    wuerfelspur_rules_end: "最先到达最下面一行的人获胜。实线先掷，所以虚线还有最后一次掷骰机会。如果双方在同一轮到达最下面一行，则为平局。",
    wuerfelspur_term_computer: "电脑",
    wuerfelspur_rules_computer: "与电脑对战时，你执实线并先掷骰；电脑会自动为虚线掷骰。没有什么需要选择的：每一步都由骰子决定。",
    wuerfelspur_term_settings: "设置",
    wuerfelspur_rules_settings: "以上规则为基础游戏：7 × 9 点阵、固定表格、外侧起点、不可相交。在棋盘下方，你可以为下一局游戏更改这些设置：内侧起点（第二和第四个点）、可相交的对角线（使用过的点保持封锁）、更大的 9 × 13 点阵棋盘，以及在对战电脑时选择你玩的一侧。在“自选”模式下，表格会改变：1 和 6 向下，3 向上，2 可在左下和右下之间选择，4 可在左或右之间选择，5 可在左上和右上之间选择。如果两个方向中只有一个可用，系统会自动采取该方向；电脑会选择周围空闲点更多的方向。",
    wuerfelspur_history_title: "《骰子之路》的历史",
    wuerfelspur_history_origins_title: "点阵纸上的游戏",
    wuerfelspur_history_origins_p1: "方格纸和点阵纸长期以来都是纸笔游戏的乐园：点格棋、Sprouts，以及各种每人画一条路径的竞速游戏。只需要一张纸、一支笔，通常再加一颗骰子。",
    wuerfelspur_history_chance_title: "以偶然为裁判",
    wuerfelspur_history_chance_p1: "当骰子决定每一步时，没有人能规划出完美的路径。乐趣在于运气好或不好的点数，以及有时会把画线者自己困住的路线。带骰子的竞速游戏是最古老的骰子游戏类型之一。",
    wuerfelspur_history_here_title: "这里的《骰子之路》",
    wuerfelspur_history_here_p1: "这个创意来自一位看过点阵上铅笔赛跑短视频的人。这里的规则是原创的：绝不向上的全新步法表、走不通的一步作废，以及为了让双方掷骰次数相同而给后手玩家的最后一次掷骰机会。",
  wuerfelspur_sum_goal: "谁先到达最底下一行谁就赢。",
  wuerfelspur_sum_step1: "轻点“掷骰子”。",
  wuerfelspur_sum_step2: "从你的最后一个点出发，按数字指示的方向画一步。",
  wuerfelspur_sum_step3: "被挡住的一步作废：你停在原地。",
  wuerfelspur_pic_table: "每个数字都有自己的方向。",
  wuerfelspur_pic_trails: "从上面出发的两条路线：一条实线，一条虚线。它们永远不共用一个点。",
  wuerfelspur_sum_end: "最先到达最底下一行的玩家赢。虚线还能再走一次。"
});
I18n.markTextLoaded("zh");
