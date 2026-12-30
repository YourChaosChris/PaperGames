// text/ja/schwimmen.js
// Rules and history texts of schwimmen (ja). Loaded by schwimmen-rules.html and schwimmen-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.ja, {
    sudoku_rules_basics_title: "基本的な考え方",
    schwimmen_rules_title: "サーティワンのルール",
    schwimmen_rules_intro: "PaperGamesでのサーティワンの遊び方。ドイツ語圏ではシュヴィンメンやシュナウツの名で知られています。",
    schwimmen_term_setup: "カードと人数",
    schwimmen_rules_setup: "32枚のカード（4つのスートの7からAまで）を使い、2〜6人で遊びます。各自に3枚ずつ配り、さらに3枚を場の中央に表向きに並べます。",
    schwimmen_term_values: "手札の数え方",
    schwimmen_rules_values: "7から10は数字どおり、J・Q・Kは各10点、Aは11点です。手札は「1つのスート」のカードだけを数えます。持っている中で一番よいスートです。最高は31点で、同じスートのAと10点札2枚です。同じ数字の3枚（たとえばK3枚）は30.5点、A3枚は31点です。自分の点数はいつも手札の下に表示されます。",
    schwimmen_term_turn: "あなたの手番",
    schwimmen_rules_turn: "次のうち1つだけを行います。自分のカード1枚を場札1枚と交換する、自分の3枚すべてを場札と交換する、パスする、ノックする。全員が続けてパスしたら、場札は脇によけられ、山札から新しい3枚に替わります。",
    schwimmen_term_knock: "ノック",
    schwimmen_rules_knock: "手札が十分よいと思ったらノックします。すると他のプレイヤーはそれぞれあと1回だけ手番を行い、その後全員が手札を公開します。1ラウンドにノックできるのは1人だけです。",
    schwimmen_term_31: "31",
    schwimmen_rules_31: "ちょうど31点になった人は（配られた時点でも）すぐに公開し、他のプレイヤー全員がライフを1つ失います。",
    schwimmen_term_lives: "ライフと「泳ぎ」",
    schwimmen_rules_lives: "全員ライフ3つで始まり、黒丸で表示されます。手札公開の後、最低点の人がライフを1つ失います。最低点が同点なら全員が1つずつ失います。ライフがなくなった人は「泳ぎ」の状態でまだ参加し、もう一度負けると脱落です。最後に残った人の勝ちです。最後の数人が同時に脱落したら引き分けです。",
    schwimmen_term_variant: "ここで遊べるバリエーション",
    schwimmen_rules_variant: "サーティワンには多くのハウスルールがあります。ここでは最初の手番からノックでき、場札を替える必要があるのに山札が3枚未満しか残っていない場合は、そのラウンドはすぐに終わり手札を公開します。",
    schwimmen_history_title: "サーティワンの歴史",
    schwimmen_history_origins_title: "昔からの目標の数",
    schwimmen_history_origins_p1: "合計31を目指すトランプゲームはヨーロッパで何世紀も前から知られており、この数は互いに関係のないいくつものゲームに登場します。ここで遊べる3枚のゲームは、中央の共有の札と交換して手札をよくしていく、いわゆる交換ゲームの仲間です。",
    schwimmen_history_origins_p2: "今の形で最初に誰が遊んだのかはわかっていません。多くの民間のトランプゲームと同じく、書き残されるのではなく遊ばれることで広まり、ルールは小さな地域差を伴いながら卓から卓へと伝わりました。",
    schwimmen_history_names_title: "泳ぐ、ノック、スキャット",
    schwimmen_history_names_p1: "ドイツ語圏ではシュヴィンメン、シュナウツ、クナック、または単に31と呼ばれ、英語圏ではサーティワンやスキャットと呼ばれます。ドイツ語の名前（「泳ぐ」）は、ライフをすべて失って最後のラウンドを「泳ぐ」プレイヤーに由来します。",
    schwimmen_history_names_p2: "昔はライフを各プレイヤーの前に置いた硬貨やマッチで数えていました。PaperGamesでは黒丸と白丸で表示するので、白黒の画面でもゲームの状況がはっきりわかります。",
  schwimmen_sum_goal: "最も多くのポイント、できれば31ポイントの手札を集めます。",
  schwimmen_sum_step1: "同じスートのカードのみがカウントされます：エース11、ジャック、クィーン、キングは10。",
  schwimmen_sum_step2: "自分のターンに、手札1枚または3枚すべてを場の中央と交換します。",
  schwimmen_sum_step3: "またはパスするか、ノックします：ノックすると、他の全員にあと1回ターンが回ります。",
  schwimmen_pic_score: "スペードの3枚：31ポイント。",
  schwimmen_pic_swap: "上：中央のカード。次に、10を取る前と取った後の手札。",
  schwimmen_sum_end: "一番弱い手札の人がライフを失います。最後まで残った人の勝ちです。"
});
I18n.markTextLoaded("ja");
