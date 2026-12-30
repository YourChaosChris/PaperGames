// text/zh/glidelanes.js
// Rules and history texts of glidelanes (zh). Loaded by glidelanes-rules.html and glidelanes-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.zh, {
    aw_rules_title: "畅通道规则",
    aw_rules_intro: "把每个箭头都送出格子。",
    aw_rules_basics_title: "规则",
    aw_term_move: "移动",
    aw_rules_move: "点一下箭头。它会朝箭头尖指的方向滑出格子——但只有从箭头尖到边缘的每一格都空着才行。由好几格组成的箭头会跟着箭头尖走；它自己的身体也不能挡路。",
    aw_term_blocked: "被挡住",
    aw_rules_blocked: "如果有别的箭头挡路，被点的箭头会留在原地，挡路的箭头会出现点线框。不扣分：先把那个箭头移出去。",
    aw_term_glide: "会滑动的箭头（困难和大师）",
    aw_rules_glide: "在“困难”中，被挡住的箭头不会停在原地：它会向前滑，身体跟着箭头，直到下一个箭头前停下。这可能把别的箭头永远挡住——先想再点。“撤销”可以退回一步，“提示”会从当前局面寻找出路。那里的箭头最多有两个拐角，棋盘为11×11格。",
    aw_term_master: "大师",
    aw_rules_master: "和“困难”一样，但没有提示，也不会框出挡路的箭头。每次点击若没有让箭头离开棋盘，就记一次失误；信息栏会显示失误次数，你随时可以继续。",
    aw_term_goal: "目标",
    aw_rules_goal: "把整个格子清空。每道题都保证有解，而且移走一个箭头绝不会挡住另一个，所以不会卡住。最少步数就是箭头的数量；撤销也算一步。",
    aw_term_levels: "难度",
    aw_rules_levels: "简单：5×5格，箭头较短。中等：7×7，箭头占两到四格。困难：11×11，会滑动的箭头最多七格、两个拐角。大师：同“困难”，会记录失误。 大宗师：15×15格，滑动箭头最长15格、最多转弯六次，同样记录失误。图形谜题使用十二种格子轮廓之一。 大宗师和图形谜题可以使用提示。",
    aw_term_help: "提示",
    aw_rules_help: "“提示”会标出一个现在可以出去的箭头。",
    aw_rules_example_title: "例子",
    aw_rules_example: "长箭头指向右边，但短箭头挡在它前面。短箭头可以向上出去；之后长箭头的路就通了。",
    aw_history_title: "畅通道的历史",
    aw_history_slide_title: "滑动的拼块",
    aw_history_slide_p1: "让拼块在框里滑动的谜题由来已久。最有名的是“十五谜题”：一个能放十六块的盒子里装着十五块带数字的方块。它的发明者是纽约州卡纳斯托塔的邮政局长诺伊斯·帕尔默·查普曼。从1879年12月起，波士顿的木匠马蒂亚斯·赖斯把它做成“Gem Puzzle”出售，1880年它在美国风靡一时，很快又传到欧洲。后来萨姆·劳埃德声称是他发明的，但其实与他毫无关系。",
    aw_history_arrows_title: "离开的箭头",
    aw_history_arrows_p1: "在箭头谜题里，每个拼块只能朝一个方向移动，而且是离开格子，而不是来回滑动。这类谜题近年来在触屏游戏中流行起来；并没有一位可以指名的发明者。这里的题目是为PaperGames制作的：倒着搭建，所以每个格子都能清空。",
  glidelanes_sum_goal: "把所有箭头移出网格。",
  glidelanes_sum_step1: "点一下箭头。",
  glidelanes_sum_step2: "如果路径畅通，它会朝箭头指向滑动。",
  glidelanes_sum_step3: "被挡住了？先把挡路的箭头拿走。",
  glidelanes_pic_block: "右边的箭头挡住了另一个。",
  glidelanes_pic_free: "现在路通了。",
  glidelanes_sum_end: "当网格清空时就赢。"
});
I18n.markTextLoaded("zh");
