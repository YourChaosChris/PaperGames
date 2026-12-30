// text/ja/zahlenfaden.js
// Rules and history texts of zahlenfaden (ja). Loaded by zahlenfaden-rules.html and zahlenfaden-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.ja, {
    zf_rules_title: "数の糸のルール",
    zf_rules_intro: "いくつかのマスに数字がある正方形の盤です。盤全体を一本の線でたどります。",
    zf_rules_basics_title: "ルール",
    zf_term_line: "線",
    zf_rules_line: "線は1から始まり、上下左右のとなりのマスへ進みます。斜めには進みません。線の先のとなりをタップするか、先から指でなぞります。",
    zf_term_numbers: "数字",
    zf_rules_numbers: "線は数字を順番（1、2、3…）に通り、いちばん大きい数字で終わります。",
    zf_term_cut: "戻る",
    zf_rules_cut: "線上のマスをタップすると、そこまで線が短くなります。「元に戻す」は直前のタップやなぞりを取り消します。",
    zf_term_goal: "目標",
    zf_rules_goal: "すべてのマスを一度だけ通れば解けたことになります。答えは一つだけです。",
    zf_term_sizes: "大きさ",
    zf_rules_sizes: "5 x 5、6 x 6、7 x 7、8 x 8のマス。新しい問題は端末で作られ、時間制限はありません。",
    zf_term_help: "ヒント",
    zf_rules_help: "ヒントは次のマスに印を付けます。線が間違っていれば、正しい最後のマスに印を付けます。",
    zf_history_title: "数の糸の歴史",
    zf_history_old_title: "すべてのマスを通る",
    zf_history_old_p1: "盤の全マスを巡る問題は、千年以上研究されてきたチェスのナイトの巡回にさかのぼります。すべての点を一度だけ通る道は、アイルランドの数学者ウィリアム・ローワン・ハミルトンと1857年の彼の旅行ゲームにちなんで「ハミルトン路」と呼ばれます。",
    zf_history_path_title: "道に沿った数字",
    zf_history_path_p1: "2000年代には、連続する数字が一本の道になる盤がパズル雑誌や新聞に数多く載りました。近年は、少しの数字だけが示され、自分で線を引く形式がネットで人気になりました。",
    zf_history_here_title: "このゲームについて",
    zf_history_here_p1: "数の糸は独自の問題を使う私たち自身の版で、ランダムな初期値から端末で問題を作ります。壁も時計も連続記録もなく、画面は電子ペーパー向けに描いています。",
    zf_history_here_p1_store: "数の糸は独自の問題を使う私たち自身の版で、ランダムな初期値から端末で問題を作ります。。",
  zahlenfaden_sum_goal: "すべてのマスを通る1本の線を引こう。",
  zahlenfaden_sum_step1: "1から始めて、線の先のとなりのマスをタップします。",
  zahlenfaden_sum_step2: "上下左右に進みます。斜めはだめです。",
  zahlenfaden_sum_step3: "数字は1、2、3の順に通ります。",
  zahlenfaden_pic_start: "線は1から始まります。",
  zahlenfaden_sum_end: "すべてのマスを1回ずつ通り、一番大きい数字で終わればクリアです。",
  zahlenfaden_pic_solved: "9マス全部を正しい順に通りました。"
});
I18n.markTextLoaded("ja");
