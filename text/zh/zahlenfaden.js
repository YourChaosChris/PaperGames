// text/zh/zahlenfaden.js
// Rules and history texts of zahlenfaden (zh). Loaded by zahlenfaden-rules.html and zahlenfaden-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.zh, {
    zf_rules_title: "数字丝线规则",
    zf_rules_intro: "带有一些数字格的正方形网格。用一条线走遍全部。",
    zf_rules_basics_title: "规则",
    zf_term_line: "线",
    zf_rules_line: "线从1开始，一格一格地走：上下左右，不能斜走。点击线末端旁的格子，或从末端用手指画。",
    zf_term_numbers: "数字",
    zf_rules_numbers: "线必须按顺序经过数字：1、2、3……并在最大的数字处结束。",
    zf_term_cut: "后退",
    zf_rules_cut: "点击线上的格子可把线缩短到那里。“撤销”取消上一次点击或划线。",
    zf_term_goal: "目标",
    zf_rules_goal: "线恰好经过每个格子一次即为解开。每题只有一个答案。",
    zf_term_sizes: "大小",
    zf_rules_sizes: "5 x 5、6 x 6、7 x 7 和 8 x 8 格。新题在设备上生成，没有时间限制。",
    zf_term_help: "提示",
    zf_rules_help: "提示会标出下一个格子。如果线走错了，会标出最后一个仍正确的格子。",
    zf_history_title: "数字丝线的历史",
    zf_history_old_title: "走遍每一格",
    zf_history_old_p1: "要求走遍棋盘每一格的谜题可追溯到国际象棋的骑士巡游，人们研究它已超过一千年。数学家把恰好访问每个点一次的路径称为哈密顿路径，得名于爱尔兰数学家威廉·罗文·哈密顿和他1857年的旅行游戏。",
    zf_history_path_title: "路径上的数字",
    zf_history_path_p1: "2000年代，谜题杂志和报纸刊登了许多连续数字连成一条路径的网格。近年网上流行一种只给少量数字、由玩家画线的变体。",
    zf_history_here_title: "本版本",
    zf_history_here_p1: "数字丝线是我们自己的版本，题目在设备上由随机初始值生成。没有墙、没有时钟、没有每日连续记录，页面为电子墨水屏绘制。",
    zf_history_here_p1_store: "数字丝线是我们自己的版本，题目在设备上由随机初始值生成。。",
  zahlenfaden_sum_goal: "在每个格子上画一条线，使线经过所有格子。",
  zahlenfaden_sum_step1: "从数字1开始，轻点线段末端相邻的格子。",
  zahlenfaden_sum_step2: "只能向上、下、左、右走，不能斜着走。",
  zahlenfaden_sum_step3: "按顺序经过数字：1，2，3。",
  zahlenfaden_pic_start: "线从数字1开始。",
  zahlenfaden_sum_end: "当线走遍所有格子一次并在最高数字处结束时完成。",
  zahlenfaden_pic_solved: "所有九个格子都按正确顺序走过。"
});
I18n.markTextLoaded("zh");
