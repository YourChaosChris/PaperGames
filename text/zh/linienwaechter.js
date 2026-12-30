// text/zh/linienwaechter.js
// Rules and history texts of linienwaechter (zh). Loaded by linienwaechter-rules.html and linienwaechter-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.zh, {
    sudoku_rules_basics_title: "基本玩法",
    sudoku_term_goal: "目标",
    sudoku_term_input: "输入数字",
    sudoku_rules_end_title: "完成一局",
    sudoku_term_win: "已解出",
    sudoku_term_difficulty: "难度",
    linienwaechter_rules_title: "守线卫士规则",
    linienwaechter_rules_intro: "PaperGames《守线卫士》的快速参考指南——如果您有些生疏或正在学习，这将非常有用。",
    linienwaechter_term_board: "棋盘",
    linienwaechter_rules_board: "粗线将正方形棋盘分割成与棋盘行数相同数量的区域。",
    linienwaechter_rules_goal: "在每个区域中正好放置一名守卫。PaperGames生成的每个谜题都精确对应唯一解。",
    linienwaechter_term_lines: "连线规则",
    linienwaechter_rules_lines: "守卫可以监视其所在的整行、整列以及两条对角线，无论距离多远。任意两名守卫不得站在其中一人监视的线路上，因此每一行和每一列也正好各有一名守卫。",
    linienwaechter_rules_input: "点击格子以放置守卫，再次点击将其移除。互相监视的两名守卫，或在同一区域内的两名守卫，将以黑底白字显示。",
    linienwaechter_rules_difficulty: "简单模式使用6x6棋盘，中等模式使用8x8棋盘，困难模式使用10x10棋盘。",
    linienwaechter_rules_hint: "“提示”按钮会首先标记出一名不属于正确解的守卫。如果您所有的守卫都放置正确，它会放置下一个缺失的守卫。提示次数不限；使用提示解决的谜题依然计为胜利。",
    linienwaechter_rules_win: "当每个区域都恰好有一名守卫且没有任何两名守卫互相监视时，谜题即告解决。",
    linienwaechter_history_title: "守线卫士的历史",
    linienwaechter_history_origins_title: "源自棋盘",
    linienwaechter_history_origins_p1: "守线卫士的灵感源于八皇后问题。国际象棋问题作家马克斯·贝泽尔于1848年提出了这个问题：在棋盘上放置八个皇后，使它们互不攻击。该问题共有92种解法，数学家卡尔·弗里德里希·高斯等人都曾研究过它。",
    linienwaechter_history_origins_p2: "皇后可以沿行、列和对角线移动——这正是此处守卫所监视的线路。此谜题中的守卫从不移动，只需将它们放置好即可。",
    linienwaechter_history_names_title: "区域",
    linienwaechter_history_names_p1: "守线卫士在老谜题的基础上加入了区域：在众多放置守卫的方法中，只有一种能让每个区域都恰好有一名守卫。区域能指引你从何处开始。",
    linienwaechter_history_names_p2: "这里的每个谜题都是在您的设备上实时生成的：先选出一个有效的放置方案，在其周围生成区域，只有当内置求解器找到唯一解时，该谜题才会保留。",
  linienwaechter_sum_goal: "每个区域恰好放置一名守卫。",
  linienwaechter_sum_step1: "点格子放置守卫，再点一次移除。",
  linienwaechter_sum_step2: "守卫监视所在行、列和两条对角线。",
  linienwaechter_sum_step3: "任何守卫不能站在被其他守卫监视的线上。",
  linienwaechter_pic_watch: "叉号表示这个守卫监视的所有格子。",
  linienwaechter_sum_end: "当每个区域都有守卫且没有两位互相看见时即为解。",
  linienwaechter_pic_solved: "已解的棋盘：每个区域恰有一名守卫。"
});
I18n.markTextLoaded("zh");
