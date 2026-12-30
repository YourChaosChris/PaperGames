// text/zh/pentomino.js
// Rules and history texts of pentomino (zh). Loaded by pentomino-rules.html and pentomino-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.zh, {
    pt_rules_title: "五连块拼图规则",
    pt_rules_intro: "用由五个正方形组成的拼块填满一个长方形。",
    pt_rules_basics_title: "规则",
    pt_term_pieces: "拼块",
    pt_rules_pieces: "如果把旋转和翻转后相同的形状算作一种，五个正方形边对边连接的方式正好有十二种。每块都带着它惯用的字母——F、I、L、N、P、T、U、V、W、X、Y、Z——和自己的黑白花纹。",
    pt_term_lay: "摆放",
    pt_rules_lay: "在格子下方选一块。“旋转 ↻”和“翻转 ⇋”改变它的方向；它的圆点标出一个格子。点圆点要放的格子：放得下就放好了。点已放的拼块可以重新拿起。不需要拖动。 如果按圆点位置放不下，会按固定顺序，依次用该棋子的其他方格尝试放在该方格上。",
    pt_term_free: "自由摆放",
    pt_rules_free: "摆放拼块，直到长方形填满——任何填法都算数。简单：5块放进5 × 5。中等：8块放进5 × 8。困难：全部12块放进6 × 10、5 × 12、4 × 15或3 × 20。",
    pt_term_fixed: "给出起始拼块",
    pt_rules_fixed: "在6 × 10上有些拼块固定不动（内有虚线框）；其余拼块只有一种放法。简单：要放3块，中等：5块，困难：7块。",
    pt_term_pattern: "拼出图案",
    pt_rules_pattern: "会出现一个随机图形，由3块（简单）、4块（中等）或5块（困难）边对边拼成。黑色格子被封住。把棋盘下方的拼块正好放进去，填满这个图形。每个图形都能解开，也没有时间限制。",
    pt_term_blocks: "封锁格",
    pt_rules_blocks: "7 × 7 的棋盘上有9个黑色的封锁格，另有一套10个拼块：1格、2格、3格、4格的拼块各1个，5格的拼块6个（L、N、P、T、U、Y）。它们正好盖满40个空格。每道谜题都有一个1到99999的编号：同一编号总是得到同一道谜题，所以可以把编号告诉别人。编号栏留空时随机选号。每道谜题都有解，没有时间限制。",
    pt_term_help: "提示",
    pt_rules_help: "提示会标出下一块可以放在哪里。如果某块已放的拼块挡住了所有完成的办法，提示会指出这一块。",
    pt_rules_example_title: "示例",
    pt_rules_example: "一个解好的简单题：五块拼块填满了5 × 5的正方形。",
    pt_history_title: "五连块拼图的历史",
    pt_history_early_title: "杜德尼与哥隆",
    pt_history_early_p1: "已知最早的一套十二块俱全的谜题，见于亨利·杜德尼1907年的书《坎特伯雷谜题》。“五连块”（pentomino）这个名字来自数学家所罗门·哥隆，他从1953年开始描述这些形状；马丁·加德纳在《科学美国人》上的谜题专栏使它们广为人知。",
    pt_history_count_title: "解的数目",
    pt_history_count_p1: "填满6 × 10有多少种方法？C. B.哈泽尔格罗夫和珍妮弗·哈泽尔格罗夫在1960年用计算机算出：2339种，整解旋转或翻转后的副本不算在内。5 × 12有1010种，4 × 15有368种，3 × 20只有2种。",
    pt_history_blocks_title: "封锁格",
    pt_history_blocks_p1: "棋盘上有几格被封锁、其余用方格拼块填满的谜题，可以追溯到20世纪的五连块问题：1958年，达纳·斯科特让计算机找出了在8 × 8棋盘中央留出2 × 2空洞、用十二个五连块填满其余部分的全部方法。这里的变体有自己的7 × 7棋盘、自己的一套10个拼块，以及决定哪9格被封锁的谜题编号。",
  pentomino_sum_goal: "用部件填满形状。",
  pentomino_sum_step1: "在棋盘下方选择一个部件。",
  pentomino_sum_step2: "旋转或翻转它直到合适。",
  pentomino_sum_step3: "点击棋盘放置。点击已放置的部件取回。",
  pentomino_pic_turn: "同一个部件，旋转后。",
  pentomino_sum_end: "当没有空白时解出。",
  pentomino_pic_full: "五个部件填满正方形。"
});
I18n.markTextLoaded("zh");
