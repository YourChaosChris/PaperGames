// text/ja/zahlenschloss.js
// Rules and history texts of zahlenschloss (ja). Loaded by zahlenschloss-rules.html and zahlenschloss-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.ja, {
    zahlenschloss_rules_title: "数字錠のルール",
    zahlenschloss_rules_intro: "錠前は秘密のコードで開きます。いくつかの数字が、正解にどれだけ近いかを教えてくれます。あてずっぽうは不要です。手がかりから答えを導けます。",
    zahlenschloss_rules_basics_title: "ルール",
    zahlenschloss_term_code: "コード",
    zahlenschloss_rules_code: "コードは3桁（かんたん・ふつう）または4桁（むずかしい）です。同じ数字は使われず、先頭が0の場合もあります。",
    zahlenschloss_term_clues: "手がかり",
    zahlenschloss_rules_clues: "各手がかりにはコードと同じ桁数の数字と説明があります。数字が何個正しい位置にあり、何個コードにはあるものの別の位置にあるかを示します。「正しい数字はない」は、その数字がコードに含まれないという意味です。パズルの答えは必ず1つで、すべての手がかりが必要です。",
    zahlenschloss_term_notes: "メモ",
    zahlenschloss_rules_notes: "手がかりの数字をタップすると取り消し線を付けられます。たとえばコードにないと分かったときに使います。もう一度タップすると元に戻ります。「戻す」で最後のメモを消せます。メモは自分用で、判定には影響しません。",
    zahlenschloss_term_enter: "錠前を開ける",
    zahlenschloss_rules_enter: "数字キーでコードを空欄に入力し、「解錠」をタップします。間違ったコードはミスになりますが、すぐに再挑戦できます。ヒントボタンは1つか2つの手がかりから分かることを示します。「答えを見る」は確認のあとでコードを欄に入れます。そのパズルはあきらめたことになります。",
    zahlenschloss_term_levels: "難易度",
    zahlenschloss_rules_levels: "かんたんは3桁で、正しい数字が1つもない手がかりが必ずあります。ふつうは3桁で、すべての手がかりに正しい数字が少なくとも1つあります。むずかしいは4桁です。各パズルには番号があり、同じ番号ならいつも同じ問題です。",
    zahlenschloss_history_title: "数字錠の歴史",
    zahlenschloss_history_origins_title: "正しい場所、違う場所",
    zahlenschloss_history_origins_p1: "数字が正しい場所にあるか、別の場所にあるかを分けて伝える考え方は、昔からある紙と鉛筆のゲームに由来します。「牛と雄牛」と呼ばれることもあります。1人が異なる数字の数を考え、もう1人が答えを試し、毎回ヒントを受け取ります。100年ほど前からあるゲームかもしれません。1970年ごろ、大学のコンピューターで遊ぶ最初期のゲームの1つになりました。",
    zahlenschloss_history_puzzle_title: "決まった手がかりのパズル",
    zahlenschloss_history_puzzle_p1: "やがて数字を当てるゲームはパズルに変わりました。答えがすべて一度に示され、そこからコードを導きます。5つの手がかりがある錠前パズルは2010年代にインターネットで広まり、今ではパズル本や教室でも見かけます。このアイデアは誰かの所有物ではありません。",
    zahlenschloss_history_here_title: "ここで遊ぶ数字錠",
    zahlenschloss_history_here_p1: "このアイデアはプレイヤーから届きました。PaperGamesでは独自のパズルを作っています。コンピューターがすべてのコードを試し、答えが1つだけの問題を残して、不要な手がかりを取り除きます。",
  zahlenschloss_sum_goal: "ひみつの番号を当てよう。",
  zahlenschloss_sum_step1: "ヒントを読みます。合っている数字はいくつ？位置は正しい？",
  zahlenschloss_sum_step2: "番号に同じ数字は2回出ません。",
  zahlenschloss_sum_step3: "番号を入れて「解錠」をタップします。",
  zahlenschloss_pic_clue: "ヒント471の意味：1つは位置も合っていて、1つは番号にあるが位置が違います。",
  zahlenschloss_sum_end: "正しい番号で開きます。間違いはミスに数えますが、何度でも試せます。",
  zahlenschloss_pic_open: "427：4は合っていて、7は別の位置、1は入っていません。"
});
I18n.markTextLoaded("ja");
