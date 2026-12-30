// text/ja/wuerfelspur.js
// Rules and history texts of wuerfelspur (ja). Loaded by wuerfelspur-rules.html and wuerfelspur-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.ja, {
    wuerfelspur_rules_title: "「サイコロの道」のルール",
    wuerfelspur_rules_intro: "点が並んだ紙の上で行うレースゲームです。サイコロを振り、表に示された方向へ最後の点から線を1本引きます。最初に一番下の段に着いた人の勝ちです。",
    wuerfelspur_rules_basics_title: "ルール",
    wuerfelspur_term_board: "盤",
    wuerfelspur_rules_board: "横7点、縦9点の点の並びです。2人のプレイヤー（実線と破線）は、一番上の段の異なる点からスタートします。盤の下の表は、出た目ごとの一歩を示しています。",
    wuerfelspur_term_roll: "サイコロを振る",
    wuerfelspur_rules_roll: "順番に進めます。「サイコロを振る」をタップし、最後の点から、出た目に対応する方向へ一歩分の線を引きます。進める方向は左、右、下、斜め下で、上へ進むことはありません。",
    wuerfelspur_term_blocked: "進めない一歩",
    wuerfelspur_rules_blocked: "線は盤の外へ出られず、すでに線やスタート地点がある点で終わることもできず、他の斜めの線と交差することもできません。出た目がそのような一歩になる場合、その一歩は無効になり、その場にとどまります。6つの目のどれでも進めなくなったら動けなくなり、相手の勝ちです。",
    wuerfelspur_term_end: "ゴール",
    wuerfelspur_rules_end: "先に一番下の段に着いた人の勝ちです。実線が先に振るので、破線にはもう1回だけ振る機会があります。同じ回に両方が一番下の段に着いたら、引き分けです。",
    wuerfelspur_term_computer: "コンピューター",
    wuerfelspur_rules_computer: "コンピューター対戦では、あなたが実線で先に振ります。破線はコンピューターが自動で振ります。選ぶことはなく、サイコロがすべての一歩を決めます。",
    wuerfelspur_term_settings: "設定",
    wuerfelspur_rules_settings: "上記のルールは基本ゲームです：7 × 9ドット、固定テーブル、外側スタート、交差なし。ボード下で次のゲームに向けて変更できます：内側スタート（2番目と4番目のドット）、斜めの交差（使用済みドットはブロックされたまま）、9 × 13ドットの大型ボード、およびコンピューター戦でのプレイ側の選択。「選択式」ではテーブルが変わり、1と6は下、3は上へ進み、2では左下か右下を、4では左か右を選び、5では左上か右上を選びます。2つのステップのうち1つしか空いていない場合は自動的に選ばれます。コンピューターは周囲により多くの空きドットがあるステップを選びます。",
    wuerfelspur_history_title: "「サイコロの道」の歴史",
    wuerfelspur_history_origins_title: "点を並べた紙のゲーム",
    wuerfelspur_history_origins_p1: "方眼紙や点を並べた紙は、昔からえんぴつゲームの舞台でした。ドット＆ボックス、スプラウツ、各自が道を描くさまざまな競走ゲームなどがあります。必要なのは紙1枚とペン、そしてたいていサイコロです。",
    wuerfelspur_history_chance_title: "審判としての偶然",
    wuerfelspur_history_chance_p1: "サイコロが一歩を決めるとき、完璧な道筋を計画できる人はいません。面白さは、運のいい目と悪い目、そして時には自分の描いた道が自分を閉じ込めてしまうところにあります。サイコロを使った競走ゲームは、最も古い種類のサイコロゲームの一つです。",
    wuerfelspur_history_here_title: "ここでの「サイコロの道」",
    wuerfelspur_history_here_p1: "このアイデアは、点の上でえんぴつの競走をする短い動画を見た人から生まれました。ここでのルールは独自のものです。上へは進まない新しい一歩の表、進めない一歩は無効、そして両者が同じ回数振れるように後攻に最後の1回を与えます。",
  wuerfelspur_sum_goal: "一番下の列に最初に着こう。",
  wuerfelspur_sum_step1: "「サイコロを振る」をタップします。",
  wuerfelspur_sum_step2: "最後の点から、出た数の向きに1歩分の線を引きます。",
  wuerfelspur_sum_step3: "ふさがれた1歩は無効で、その場にとどまります。",
  wuerfelspur_pic_table: "数ごとに向きが決まっています。",
  wuerfelspur_pic_trails: "上から2本の道：実線と点線。同じ点を通ることはありません。",
  wuerfelspur_sum_end: "先に一番下に着いた方の勝ちです。点線の側はもう1回振れます。"
});
I18n.markTextLoaded("ja");
