// text/ja/animalchess.js
// Rules and history texts of animalchess (ja). Loaded by animalchess-rules.html and animalchess-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.ja, {
    animalchess_rules_title: "闘獣棋のルール",
    animalchess_rules_intro: "PaperGamesでの闘獣棋の遊び方です。",
    animalchess_rules_basics_title: "基本の考え方",
    animalchess_term_board: "盤",
    animalchess_rules_board: "盤は横7列、縦9段です。中央に2×3マスの川が2つあります。両端の段の中央に巣穴（小さな家）があり、その周りに3つのわな（×印の円）があります。",
    animalchess_term_animals: "動物",
    animalchess_rules_animals: "両軍とも8匹の動物がいます。弱い順に1ネズミ、2ネコ、3イヌ、4オオカミ、5ヒョウ、6トラ、7ライオン、8ゾウ。白の駒は白い円、黒の駒は黒い円です。駒の数字が順位です。白が先手です。",
    animalchess_term_move: "動かし方",
    animalchess_rules_move: "自分の番に、動物1匹を縦か横に1マス動かします。斜めには動けません。自分の巣穴には入れません。",
    animalchess_term_capture: "取り方",
    animalchess_rules_capture: "同じか下の順位の相手の動物がいるマスに進むと、それを取れます。ネズミはゾウも取れ、ゾウはネズミを取れます。",
    animalchess_term_water: "水",
    animalchess_rules_water: "水に入れるのはネズミだけです。水と陸の間では取れません。水の中のネズミは水の中のネズミだけを取り、陸の動物は水の中のネズミを取れません。",
    animalchess_term_jump: "跳躍",
    animalchess_rules_jump: "ライオンとトラは縦か横に川をまっすぐ跳び越え、着地したマスの同じか下の順位の動物を取れます。どちらの側でも、途中に泳いでいるネズミがいると跳べません。",
    animalchess_term_trap: "わな",
    animalchess_rules_trap: "相手のわなにいる動物には力がありません。その側のどの動物でも取れます。自分のわなは自分の動物に影響しません。",
    animalchess_rules_end_title: "ゲームの終わり方",
    animalchess_term_win: "勝ち",
    animalchess_rules_win: "相手の巣穴に動物を入れるか、相手の動物をすべて取れば勝ちです。いつでも投了できます。",
    animalchess_term_draw: "引き分け",
    animalchess_rules_draw: "指せる手がないとき、同じ手番で同じ局面が3回現れたとき、または取りがないまま双方50手ずつ指したときは引き分けです。後の2つは、行ったり来たりが終わらないようにするためのPaperGamesのルールです。",
    animalchess_rules_versions_title: "ここで遊ぶ版",
    animalchess_rules_versions: "このゲームには多くの版があります。イヌとオオカミを入れ替えるもの、初期配置を左右反転するもの、ゾウがネズミを取れないもの、水中のネズミが陸を取れるもの、指せない側が負けになるものもあります。PaperGamesは上の版を採用しています。",
    animalchess_rules_sources_title: "出典",
    animalchess_history_title: "闘獣棋の歴史",
    animalchess_history_origins_title: "中国から",
    animalchess_history_origins_p1: "闘獣棋（ドウショウチー）は「獣が闘うゲーム」という意味です。中国では子どもや家族に親しまれています。ジャングルゲームとも呼ばれます。",
    animalchess_history_age_title: "いつからあるのか",
    animalchess_history_age_p1: "確かなことは分かりません。1900年ごろのものとよく言われます。古い中国の盤上遊戯から生まれたと考える人もいますが、はっきりした証拠はありません。",
    animalchess_history_modern_title: "PaperGamesでは",
    animalchess_history_modern_p1: "PaperGamesは電子ペーパーで読めるように独自の動物を白黒で描き、すべての駒に順位を表示しています。",
    animalchess_rules_sources: "Wikipedia, \"Jungle (board game)\": https://en.wikipedia.org/wiki/Jungle_(board_game) · Leiden University, \"Dou Shou Qi\": https://liacs.leidenuniv.nl/~visjk/doushouqi/about.html"
});
I18n.markTextLoaded("ja");
