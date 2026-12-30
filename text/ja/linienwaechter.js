// text/ja/linienwaechter.js
// Rules and history texts of linienwaechter (ja). Loaded by linienwaechter-rules.html and linienwaechter-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.ja, {
    sudoku_rules_basics_title: "基本的な考え方",
    sudoku_term_goal: "目標",
    sudoku_term_input: "数字の入力",
    sudoku_rules_end_title: "問題を解き終える",
    sudoku_term_win: "完成",
    sudoku_term_difficulty: "難易度",
    linienwaechter_rules_title: "ラインガードのルール",
    linienwaechter_rules_intro: "PaperGames版ラインガードの簡単なリファレンスです。ルールを忘れたときや、これから学ぶときに便利です。",
    linienwaechter_term_board: "ボード",
    linienwaechter_rules_board: "正方形のボードは、太線によってボードの行数と同じ数のエリアに分割されています。",
    linienwaechter_rules_goal: "すべてのエリアにちょうど1人のガードを配置します。PaperGamesが生成するすべてのパズルには、正確に1つの解があります。",
    linienwaechter_term_lines: "ラインのルール",
    linienwaechter_rules_lines: "ガードは、どれほど離れていても、自身の行、列、および両方の対角線を監視します。どの2つのガードも、一方が監視するライン上に立ってはなりません。したがって、どの行や列にもガードはちょうど1人ずつとなります。",
    linienwaechter_rules_input: "セルをタップしてガードを配置し、もう一度タップして外します。互いを監視し合っている2つのガード、または1つのエリアに2人いるガードは、黒地に白抜きで表示されます。",
    linienwaechter_rules_difficulty: "「簡単」は6x6ボード、「普通」は8x8ボード、「難しい」は10x10ボードを使用します。",
    linienwaechter_rules_hint: "「ヒント」ボタンを押すと、まず正解に含まれていないガードがマークされます。すべてのガードが正しい場合は、次に欠けているガードが配置されます。ヒントは無制限に使えます。ヒントを使って解いたパズルも勝利としてカウントされます。",
    linienwaechter_rules_win: "すべてのエリアにガードが1人ずつ入り、どの2つのガードも互いを監視していない状態になった瞬間、パズルクリアとなります。",
    linienwaechter_history_title: "ラインガードの歴史",
    linienwaechter_history_origins_title: "チェス盤からの系譜",
    linienwaechter_history_origins_p1: "ラインガードの背景にあるのはエイトクイーンです。チェス問題作家のマックス・ベツセルが1848年に発表したもので、「チェス盤に8個のクイーンを互いに攻撃し合わないように配置する」という問題です。これには92通りの方法があり、カール・フリードリヒ・ガウスなどの数学者もこのパズルに取り組みました。",
    linienwaechter_history_origins_p2: "クイーンは行、列、対角線に沿って移動します。これはまさにここでのガードが監視するラインと同じです。このパズルのガードは移動せず、配置するだけです。",
    linienwaechter_history_names_title: "エリア",
    linienwaechter_history_names_p1: "ラインガードでは、古いパズルにエリアが追加されています。ガードを配置する多くの方法のうち、すべてのエリアにガードを配置できるのは1通りだけです。エリアはどこから始めるべきかを示してくれます。",
    linienwaechter_history_names_p2: "ここでのすべてのパズルはお使いのデバイス上で新しく作成されます。有効な配置が選ばれ、その周囲にエリアが成長し、内蔵のソルバーによって解がちょうど1つ見つかった場合のみ、そのパズルが採用されます。",
  linienwaechter_sum_goal: "各エリアに見張りをちょうど1人置く。",
  linienwaechter_sum_step1: "マスをタップして見張りを置き、もう一度タップで取る。",
  linienwaechter_sum_step2: "見張りは同じ行、列、両方の斜めを見張る。",
  linienwaechter_sum_step3: "見張られている線上に見張りを置いてはいけない。",
  linienwaechter_pic_watch: "×はこの見張りが見ているマス。",
  linienwaechter_sum_end: "全エリアに見張りがいて、互いに見えなければ完成。",
  linienwaechter_pic_solved: "完成した盤：エリアごとに見張り1人。"
});
I18n.markTextLoaded("ja");
