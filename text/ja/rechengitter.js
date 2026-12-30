// text/ja/rechengitter.js
// Rules and history texts of rechengitter (ja). Loaded by rechengitter-rules.html and rechengitter-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.ja, {
    mc_rules_title: "計算グリッドのルール",
    mc_rules_intro: "どの計算も合うように、1から9の数を入れます。",
    mc_rules_basics_title: "ルール",
    mc_term_grid: "格子",
    mc_rules_grid: "3行3列の9つのマス。隣り合うマスの間には計算記号(+、−、×、÷)があり、各行の右端と各列の下に答えがあります。1から9のどの数も、ちょうど1つのマスに入ります。いくつかの数は最初から入っています。",
    mc_term_order: "左から右へ",
    mc_rules_order: "行は左から右へ、列は上から下へ、1段ずつ順に計算し、かけ算を先にはしません。3 + 4 × 2 は 7 × 2 = 14 で、11ではありません。学校向けの版にはふつうの計算の順序を使うものもありますが、ここでは必ず左から右へ計算します。",
    mc_term_whole: "整数",
    mc_rules_whole: "途中の答えも最後の答えも、すべて0より大きい整数です。そのため、わり算は必ず割り切れます。",
    mc_term_levels: "レベル",
    mc_rules_levels: "やさしい:+と−だけ、最初に4つの数。ふつう:×も入り、最初に3つ。むずかしい:4つの記号すべて(÷が少なくとも1つ)、最初に2つ。どの問題も答えは1つで、当て推量なしで解けます。",
    mc_term_help: "遊び方",
    mc_rules_help: "空いているマスをタップしてから、盤の下の数をタップします。同じ数をもう一度か「消す」をタップするとマスが空きます。ほかのマスにすでにある数は、ここへ移ります。行や列が埋まると、合っていれば✓、違えば✗が付きます。ヒントボタンは、まず間違った数を示し、なければ今わかるマスを1つ埋めます。",
    mc_rules_example_title: "例",
    mc_rules_example: "解き終えた計算グリッド。真ん中の行:9 − 1 = 8、それから 8 × 3 = 24。左から右へ計算し、9 − 3 = 6 とはしません。",
    mc_history_title: "計算グリッドの歴史",
    mc_history_magic_title: "魔方陣",
    mc_history_magic_p1: "3 × 3の格子に1から9の数を入れるパズルでいちばん有名なのは魔方陣で、どの行・列・対角線も合計が15になります。中国では洛書と呼ばれ、亀にまつわる伝説と結びついています。本当はどれほど古いのかははっきりせず、資料によって年代は大きく異なります。",
    mc_history_today_title: "行と列の計算",
    mc_history_today_p1: "計算グリッドは1から9の数を入れる3 × 3の格子をそのまま使い、行と列ごとに違う計算を求めます。この種のパズルは学校のドリルやパズル集に載っており、ふつうの計算の順序を使うものもあります。この形が最初にどこで現れたのか、PaperGamesは突き止められませんでした。名前は見たままを表しています。",
  rechengitter_sum_goal: "すべての計算が正しくなるように、1から9までの数字をグリッドに入れます。",
  rechengitter_sum_step1: "各数字は1回ずつ使用します。",
  rechengitter_sum_step2: "行は左から右へ、列は上から下へ計算します。",
  rechengitter_sum_step3: "マスをタップし、次に数字をタップします。",
  rechengitter_pic_row: "順番に計算します：3＋4は7、次に7×2。",
  rechengitter_pic_start: "いくつかの数字が最初から配置されています。",
  rechengitter_sum_end: "すべての行と列が正しくなればクリアです。",
  rechengitter_pic_done: "すべての計算結果が一致します。"
});
I18n.markTextLoaded("ja");
