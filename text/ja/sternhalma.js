// text/ja/sternhalma.js
// Rules and history texts of sternhalma (ja). Loaded by sternhalma-rules.html and sternhalma-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.ja, {
    sternhalma_rules_title: "チャイニーズチェッカーのルール",
    sternhalma_rules_intro: "PaperGamesでのチャイニーズチェッカーの遊び方を簡単にまとめました。ルールを思い出したいときにも、これから覚えるときにもどうぞ。",
    sternhalma_rules_basics_title: "基本的な考え方",
    sternhalma_term_setup: "初期配置",
    sternhalma_rules_setup: "盤は六芒星の形をしています。中央の六角形と、6つの三角形の頂点からなり、2人、3人、4人、6人のいずれかで対戦する際、それぞれの頂点を1人ずつが使います。この2人用バージョンでは、各プレイヤーは1つの頂点を埋める10個のビー玉からスタートし、正反対にある頂点へすべてのビー玉を先に移し終えることを目指します。プレイヤー1が先手です。",
    sternhalma_term_moving: "駒の動き",
    sternhalma_rules_moving: "手番では、ビー玉を1つ、隣接する6つの穴のいずれかへ1マスだけ動かすか、連続したジャンプを1回以上行います。ジャンプでは、隣接するビー玉（自分のものでも相手のものでも構いません。取られることはありません）を飛び越え、その先の空いている穴に着地し、そこからさらに任意でジャンプを続けられます。1手は、ちょうど1マスの移動か、任意の長さのジャンプの連続のどちらかです。ジャンプはいつでも途中でやめられ、続けることを強制されません。",
    sternhalma_term_win: "勝利条件",
    sternhalma_rules_win: "自分の10個のビー玉すべてを先にゴールの頂点に入れたプレイヤーの勝ちです。相手のビー玉がまだそこに何個か残っていても関係なく、自分の駒だけが判定の対象です。",
    sternhalma_rules_end_title: "戦略についてのひとこと",
    sternhalma_term_chains: "連続ジャンプが鍵",
    sternhalma_rules_chains: "1回の長いジャンプの連鎖で、1手のうちにビー玉を盤のほとんど端まで進められることがあります。そのため、自分のビー玉が飛び越えていける通路をあらかじめ作っておく方が、たいてい1マスずつ動かすよりもずっと速く進めます。",
    sternhalma_history_title: "チャイニーズチェッカーの歴史",
    sternhalma_history_origins_title: "ハルマから星形の盤へ",
    sternhalma_history_origins_p1: "チャイニーズチェッカーは、1883〜1884年頃に発明された正方形の盤の競争ゲーム、ハルマから派生したものです。星形の盤が初めて登場したのは1892年のドイツで、「シュテルン・ハルマ」（星のハルマ）という名前でした。1928年には、アメリカのJ. Pressman & Co.社がこのゲームを「Hop Ching Checker Game」としてアメリカで発売しました。",
    sternhalma_history_origins_p2: "その後まもなく、この星形の盤のゲームはアメリカで「チャイニーズチェッカー」という名前で売られるようになりました。この名前は、単にエキゾチックな響きによる宣伝効果だけを理由に選ばれたものです。その名前にもかかわらず、このゲームはドイツとアメリカで（ハルマを経由して）発明されたものであり、中国とは実際には何の関係もありません。",
    sternhalma_history_legacy_title: "今も続く人気",
    sternhalma_history_legacy_p1: "チャイニーズチェッカーはすぐに人気を博し、今日でも世界中で親しまれています。完全な形では2人、3人、4人、6人までが同時にプレイでき、それぞれが星の自分の頂点からスタートします。特に家族向けゲームとして人気の、大人数で楽しめるバリエーションで、ふつう2人か4人で遊ぶ祖先のハルマよりも選べる人数の幅が広くなっています。",
    sternhalma_history_legacy_p2: "この名前は、ゲームの実際の起源を表すものではなく単なる宣伝上の造語であると広く認識されているにもかかわらず、それ以来英語圏の国々で定着し続けています。",
    sternhalma_history_version_title: "このバージョンについて",
    sternhalma_history_version_p1: "PaperGamesでは、121個の穴を持つフルサイズの盤を使った、2人用の標準的な対局を採用しています。各プレイヤーは10個のビー玉を1つの頂点に並べてスタートし、正反対にある頂点を先に埋めることを目指します。動きと連続ジャンプのルールは、フルサイズの多人数用オリジナルと同じで、2人用に絞ったものです。",
  sternhalma_sum_goal: "すべてのビー玉を星の反対側の頂点に移動させる。",
  sternhalma_sum_step1: "ビー玉を隣の穴に1つ動かす。",
  sternhalma_sum_step2: "または隣のビー玉を飛び越えて、その背後の空き穴に着地する。",
  sternhalma_sum_step3: "1ターンに何度でもジャンプできる。駒は取られない。",
  sternhalma_pic_start: "星の上でのスタート。",
  sternhalma_pic_jump: "黒いビー玉が白いビー玉を飛び越える。",
  sternhalma_sum_end: "10個のビー玉すべてを向こう側に最初に移動させた方の勝ち。"
});
I18n.markTextLoaded("ja");
