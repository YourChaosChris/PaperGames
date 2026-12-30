// text/zh/surakarta.js
// Rules and history texts of surakarta (zh). Loaded by surakarta-rules.html and surakarta-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.zh, {
    surakarta_rules_title: "苏拉卡尔塔棋规则",
    surakarta_rules_intro: "关于 PaperGames 如何演绎苏拉卡尔塔棋的简明说明——无论你是生疏了还是刚开始学,都能用得上。环形轨道吃子几乎是每个人一开始都会困惑的部分,因此下面附有完整的实例讲解。",
    surakarta_rules_basics_title: "基本理念",
    surakarta_term_board: "棋盘",
    surakarta_rules_board: "一个简单的 6x6 点阵棋盘。每位玩家开局时用 12 枚棋子填满自己一侧最近的两行(黑方在最上面两行,白方在最下面两行),中间两行留空。黑方先行。",
    surakarta_term_movement: "走子",
    surakarta_rules_movement: "轮到你时,将一枚棋子移动一步到相邻的空点——横、竖或斜线均可,共 8 个方向中的任意一个。这样的一步始终是“安静”的一步:无论落点是否紧邻敌方棋子,都绝不会吃子。",
    surakarta_term_loop: "环形轨道",
    surakarta_rules_loop: "棋盘上有四条线——第2行、第5行,以及第2列、第5列——并不会在边缘处简单终止:这四条线的每一端都会向外弯曲,并与同一角落处相邻特殊线最近的一端相连,从而在棋盘的每个角落形成一个环。棋子沿这四条线中的任意一条滑动时,可以在越过棋盘边缘处搭上环形轨道,再从相连的那条线上重新出现并继续前进,只要轨道及后续的环允许,依旧沿直线走下去。",
    surakarta_term_capture: "吃子",
    surakarta_rules_capture: "吃子与普通走子完全不同,只能通过环形轨道实现。棋子不必只走一步,而是可以沿 8 个方向之一整段滑动——沿途会毫无影响地越过任何其他棋子,无论是己方还是敌方——只要这条线及其环形连接允许,就能一直滑下去。一旦它至少经过了一个环,并且接下来遇到的棋子是敌方棋子,该棋子就会被吃掉,滑动的棋子则落在那一格上,这步棋也就此结束。如果这条线在没有环连接的情况下直接冲出棋盘,或者绕了一整圈却始终没有遇到符合条件的敌方棋子,那么这条路径就无法吃子。这里的吃子是可选的:即便有吃子机会,你也可以选择走一步安静的棋。",
    surakarta_rules_example_title: "实例讲解:一次环形吃子",
    surakarta_rules_example_intro: "○ 代表白方(本例中移动的一方),● 代表黑方。白方在 A 点的棋子正处于四条通向环的线之一上。一路到边缘都没有阻挡,因此白方没有走安静的一步,而是进行了一次完整的吃子滑动。",
    surakarta_rules_example_caption: "白方在 A 点的棋子沿该行向左滑动。它越过棋盘边缘,沿环形轨道绕过角落,再从相连的那一列重新出现并继续向下滑动。使用该环之后遇到的第一枚棋子,是位于 B 点的黑方棋子——于是 B 被吃掉,白方的棋子落在它腾出的那一格上(虚线圆圈)。如果 A 原本只是紧挨着一枚敌方棋子而没有经过任何环,那枚相邻的敌方棋子并不会被吃掉——只有真正经过环的滑动才能吃子。",
    surakarta_rules_end_title: "对局如何结束",
    surakarta_term_win: "获胜",
    surakarta_rules_win: "吃光对手的全部棋子即可获胜;若对手轮到自己走棋时已无任何合法着法,你也将获胜。",
    surakarta_term_resignation: "认输",
    surakarta_rules_resignation: "玩家可以随时认输,对局立即以对手获胜而结束。",
    surakarta_history_title: "苏拉卡尔塔棋的历史",
    surakarta_history_origins_title: "以爪哇岛一座城市命名",
    surakarta_history_origins_p1: "苏拉卡尔塔——更常被称作梭罗(Solo)这个日常名称——是印度尼西亚中爪哇的一座城市,传统上人们相信,以它命名的这款游戏正是起源于此地。与许多主要靠玩法而非文字记录代代相传的传统棋类游戏一样,它的确切年代和早期历史细节并没有精确的文献记载;可以确定的是,这个地区长期以来一直在玩这款游戏,至今仍与这座城市有着密切的联系。",
    surakarta_history_unique_title: "“并不显而易见”的吃子规则的典型例子",
    surakarta_history_unique_p1: "即使在传统游戏中,苏拉卡尔塔棋也很特别,因为它将走子和吃子彻底拆分成两套完全不同的机制:普通的安静一步只是走到相邻的一点,而任何吃子则完全依赖于棋盘独特的转角环形轨道——如果一枚棋子没有可用的、能通向环的线路,那么无论它被包围得多么严密,这一步也根本无法吃子。正是这种鲜明的区分,以及棋子可以完全安全地紧贴在敌方棋子旁边这一事实,让人一旦理解就会觉得这款游戏豁然开朗——也正因如此,它常被游戏设计讨论引用,作为“光看棋盘并不能一眼看出”的吃子机制的典型例子。",
    surakarta_history_modern_title: "至今仍在流传",
    surakarta_history_modern_p1: "苏拉卡尔塔棋至今仍是印度尼西亚传统游戏文化中活跃的一部分,同时也远远流传到了更广的范围:正因为它的吃子规则如此与众不同,它在抽象游戏爱好者圈子和计算机博弈研究中都是常被提起的话题,并且作为一种在传统棋类游戏体系中几乎找不到同类的机制,以紧凑、自成一体的示例形式出现在各种通用棋类游戏合集和游戏编程练习之中。",
  surakarta_sum_goal: "吃掉所有敌方棋子。",
  surakarta_sum_step1: "点击你的棋子，然后点击一个标记点。黑棋先走。",
  surakarta_sum_step2: "不吃子的情况下，向任意方向走一步。",
  surakarta_sum_step3: "只有绕过至少一个环线才能吃子。",
  surakarta_pic_step: "安静的一步：走到相邻的空闲点。",
  surakarta_pic_loop: "白棋跑到边缘，绕过环线，吃掉黑棋。",
  surakarta_sum_end: "当对手没有棋子或没有路可走时，你就赢了。"
});
I18n.markTextLoaded("zh");
