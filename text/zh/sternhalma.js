// text/zh/sternhalma.js
// Rules and history texts of sternhalma (zh). Loaded by sternhalma-rules.html and sternhalma-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.zh, {
    sternhalma_rules_title: "跳棋规则",
    sternhalma_rules_intro: "关于 PaperGames 如何演绎跳棋（西方称为“中国跳棋”）的简明参考——无论你是想重新捡起来，还是刚开始学习，都能用得上。",
    sternhalma_rules_basics_title: "基本玩法",
    sternhalma_term_setup: "初始摆放",
    sternhalma_rules_setup: "棋盘呈六角星形：中央一个六边形，加上六个三角形的角，2人、3人、4人或6人对战时每人占一个角。在这个双人版本中，每位玩家起始有十枚珠子占满一个角，目标是率先把每一枚珠子都移动到正对面的角。玩家 1 先行。",
    sternhalma_term_moving: "移动",
    sternhalma_rules_moving: "轮到你时，要么把一枚珠子朝 6 个相邻孔位中的任意一个移动一步；要么进行一次或多次连续跳跃：越过相邻的一枚珠子（无论是自己的还是对手的——都不会被吃掉），落在它正后方的空位上，然后可以选择从那里继续跳。一回合要么恰好走一步，要么进行任意长度的一连串跳跃——你可以在任意一次跳跃之后选择停下，而不是被迫继续跳下去。",
    sternhalma_term_win: "获胜",
    sternhalma_rules_win: "率先把自己全部十枚珠子送进目标角的玩家获胜——即使对手还有几枚珠子留在那里也没关系，只计算你自己的珠子。",
    sternhalma_rules_end_title: "策略提示",
    sternhalma_term_chains: "连跳是关键",
    sternhalma_rules_chains: "一次长长的连跳可以在一回合内把一枚珠子送过棋盘的大半路程，所以搭建一条自己珠子能连续跳过的通道，通常比一步一步走快得多。",
    sternhalma_history_title: "跳棋的历史",
    sternhalma_history_origins_title: "从哈尔玛跳棋到星形棋盘",
    sternhalma_history_origins_p1: "跳棋衍生自哈尔玛跳棋——一款约在1883-1884年发明的方形棋盘竞速游戏。星形棋盘最早于1892年出现在德国，名为“Stern-Halma”（星形哈尔玛）。1928年，美国的 J. Pressman & Co. 公司以“Hop Ching Checker Game”之名在美国推出了这款游戏。",
    sternhalma_history_origins_p2: "不久之后，这款星形棋盘游戏便以“Chinese Checkers”（中国跳棋）之名在美国销售——这个名字纯粹是出于异域风情的营销考量而选定。尽管名字里带“中国”，这款游戏实际上是在德国和美国发明的（经由哈尔玛跳棋演变而来），与中国并无真正的渊源。",
    sternhalma_history_legacy_title: "历久不衰的人气",
    sternhalma_history_legacy_p1: "跳棋很快流行开来，直到今天依然风靡世界。完整版本可供二、三、四或六人同时游玩，每人从星形棋盘上属于自己的一个角开始——这种适合多人同乐的玩法，尤其作为家庭游戏广受欢迎；其前身哈尔玛跳棋通常为二人或四人对局，而跳棋可选的人数更多。",
    sternhalma_history_legacy_p2: "“Chinese Checkers”这个名字自那以后一直沿用在英语国家，尽管人们普遍承认它只是一个营销噱头，并不能说明这款游戏真正的起源；这也是为什么在中文里，这款游戏通常干脆就叫“跳棋”，并不带“中国”二字。",
    sternhalma_history_version_title: "本版本说明",
    sternhalma_history_version_p1: "PaperGames 采用标准的双人对局，使用完整的 121 孔星形棋盘：每方十枚珠子从一个角出发，比赛谁先占满正对面的角——移动和连跳规则与完整的多人原版相同，只是简化为双人对战。",
  sternhalma_sum_goal: "把你所有的弹珠带到星星对面的点。",
  sternhalma_sum_step1: "移动一个弹珠一个洞到相邻位置。",
  sternhalma_sum_step2: "或跳过一个相邻的弹珠到它后面的空洞。",
  sternhalma_sum_step3: "一个回合中可以进行多次跳跃。不涉及抓取。",
  sternhalma_pic_start: "星星上的开始。",
  sternhalma_pic_jump: "黑弹珠跳过白弹珠。",
  sternhalma_sum_end: "第一个把所有10个弹珠带到对面的人赢。"
});
I18n.markTextLoaded("zh");
