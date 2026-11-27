/* ==========================================================================
   i18n Language Toggle System
   ========================================================================== */
const translations = {
  ja: {
    nav_home:        "Home",
    nav_about:       "About & Skills",
    nav_about_short: "About",
    nav_works:       "Works",
    nav_events:      "イベント実績",
    nav_recent:      "趣味",
    nav_contact:     "お問い合わせ",
    hero_badge:      "GAME PLANNER / ゲームプランナー",
    hero_title:      "<span class='title-line'>発想力で世界を沸かせたい！</span><br><span class='title-line'>ゲームプランナー！</span>",
    hero_desc:       "ゲームの面白さを設計・言語化し、プレイヤーが思わず没頭してしまうような<br>体験づくりに情熱を注いでいます。企画立案からレベルデザイン<br>仕様書作成まで、ゲームの「楽しさ」を追求します。",
    tab_about:       "自己紹介",
    tab_works:       "ゲーム制作",
    tab_events:      "イベント実績",
    tab_daily:       "日常",
    work_open_detail: "詳細を見る ▶",
    about_title_sub: "自己紹介",
    about_lead:      "チーム制作、個人制作で修行中！",
    about_p1:        "「面白い」とは何かを考え、遊んでもらうすべての方々にゲームの楽しさを<br>知ってもらうために動きます！",
    about_p2:        "仕様書や企画書も見やすく、読み手に楽しんでもらう事を意識しています！",
    about_doc_title: "企画書",
    about_doc_desc:  "企画の面白さを伝えるために世界観をしっかり書き、目に入りやすいレイアウトを意識しています",
    about_spec_title: "仕様書",
    about_spec_desc:  "仕様を伝えるために分かりやすく見やすいデザインで制作しています<br>特にレベルデザインに力を入れており狙いも同時に書いています",
    about_ach_title: "🏆 実績",
    about_ach1:      "BSGJ2026審査員賞、審査員賞「Yolk you」",
    about_ach1_role: "（仕様書、レベルデザイン、プランナー担当）",
    view_yolk_you: "作品を見る：Yolk you",
    about_ach_bubble: "チームに感謝！",
    about_meta_school:   "デジタルゲーム学系 ゲーム学科 2回生（2029年卒業予定）",
    about_meta_club:     "ゲーム制作サークルハイミント副部長",
    about_school_label: "学校名:",
    about_school:    "京都コンピュータ学院京都駅前校",
    about_role_label:"志望職種:",
    about_role:      "ゲームプランナー",
    hobbies_title:   "🎯 趣味 / Hobbies",
    hobby1_tag:      "MAHJONG",
    hobby1_desc:     "<span class='hobby-line'>頭脳戦と確率のゲーム！役づくりと押し引きの戦略を考えるのが大好きです。</span><br><span class='hobby-line'>大人の方と会話するいい機会なので言葉遣いやコミュニケーション能力を高めています！</span>",
    hobby2_tag:      "MY CAT",
    hobby2_desc:     "<span class='hobby-line'>癒しの相棒。お家でまったり過ごすときの最高のパートナーです。</span><br><span class='hobby-line'>企画で行き詰った時に遊びリフレッシュしています！</span>",
    hobby3_tag:      "RAMEN",
    hobby3_desc:     "<span class='hobby-line'>濃厚な家系ラーメンが好物！美味しいお店の開拓が日課です。</span><br><span class='hobby-line'>美味しさの為なら何処へでも行ける情熱と行動力があります！</span>",
    hobby4_tag:      "GAME & GOODS",
    hobby4_desc:     "<span class='hobby-line'>好きなゲーム作品のグッズやフィギュアをコレクションして楽しんでいます。</span><br><span class='hobby-line'>インプットとして残し制作する時に使える物はないかと考えています！</span>",
    skills_title_sub:"スキル・使用ツール",
    skill_planning_title: "企画力",
    skill_planning_desc: "★ <b>インプットとアイデアのメモ習慣</b><br>日々映画やゲームを通じて多様なインプットを行い、ひらめいたアイデアを即座にメモする習慣を大切にしています。<br><br>★ <b>深い集中力と発想力</b><br>散歩や音楽鑑賞を通じて自分の世界に深く没頭し、クリエイティブな思考や独自のゲームコンセプトを膨らませるのが得意です。<br><br>一番影響を受けた映画：<br>借りぐらしのアリエッティ<br><div class=\"influence-img-container\"><img src=\"assets/influence_movie.jpg\" alt=\"借りぐらしのアリエッティ\" class=\"influence-img\"></div>一番影響を受けたゲーム：<br>ペーパーマリオ スーパーシール<br><div class=\"influence-img-container\"><img src=\"assets/influence_game.jpg\" alt=\"ペーパーマリオ スーパーシール\" class=\"influence-img\"></div>",
    skill_ppt_title:       "PowerPoint",
    skill_ppt_desc:        "：企画書：発表資料",
    skill_ppt_detail_desc: "企画書作成：16枚<br>発表資料作成：10回<br><br>★ <b>「見やすく・面白く・飽きさせない」資料づくり</b><br>企画書や発表資料を作成する際は、読み手がワクワクし、最後まで退屈せずに読める構成やレイアウトにこだわっています。<br><div class=\"skill-pdf-thumb-container\"><a href=\"assets/presentation.pdf\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"skill-pdf-thumb-link\"><img src=\"assets/presentation_thumb.png\" alt=\"発表資料サムネイル\" class=\"skill-pdf-thumb\"></a></div>",
    skill_excel_title:     "Excel",
    skill_excel_desc:      "：仕様書：レベルデザイン",
    skill_excel_detail_desc: "★ <b>仕様を伝えるために</b><br>色分けをし、自分が何処を担当しているか分かりやすいようにしています。<br><div class=\"trend-img-container\"><img src=\"assets/spec_excel.png\" alt=\"Excel仕様・タスク管理\" style=\"max-width: 100%; height: auto;\"></div>",
    skill_unity_title:     "Unity",
    skill_unity_desc:      "：タイルマップ：基本機能",
    skill_unity_detail_desc: "★ <b>Unityの経験：1年</b><br>個人製作やチーム制作に貢献できるように勉強し基本の操作は分かるようになりました。<br>マップを直感的に設計したいので、自分でタイルマップを触っています。<br><div class=\"trend-img-container\"><img src=\"assets/spec_unity.png\" alt=\"Unity Tilemap 編集画面\" style=\"max-width: 100%; height: auto;\"></div>",
    skill_unreal_title:    "Unreal Engine",
    skill_unreal_desc:     "：ムービー制作",
    skill_unreal_detail_desc: "★ <b>マップとムービー制作</b><br>コツコツと制作することが多くマップとムービーにこだわりがあります。特にライティングを意識しており、Unreal Engineの良さを引き出します。<br><div class=\"trend-img-container\"><img src=\"assets/spec_unreal.png\" alt=\"Unreal Engine シネマティック画面\" style=\"max-width: 100%; height: auto;\"></div>",

    works_title_sub: "制作実績",
    events_title_sub: "イベント実績",
    event_caption1:   "BitSummit 2026 ボランティアチーム",
    event_caption2:   "KBS京都「きゅんと！」テレビ出演",
    event_caption3:   "BitSummit 2025 ボランティアチーム",
    event_caption4:   "SEIKAサブカルフェスタ2026",
    event_caption5:   "OSAKA INDIE GAMES SUMMIT 2026",
    event_caption6:   "OPEN GAME FEST2026",
    event_caption7:   "RTA in biim RTA学祭",
    event_item1:      "OPEN GAME FEST2025<span class=\"event-item-sub\">：ボランティアスタッフ</span>",
    event_item2:      "BitSummit the 13th Summer of Yokai<span class=\"event-item-sub\">：ボランティアスタッフ</span>",
    event_item3:      "大阪・関西万博関西パビリオン京都ゾーン<span class=\"event-item-sub\">：<br>ボランティアスタッフ</span>",
    event_item4:      "OSAKA INDIE GAMES SUMMIT 2025<span class=\"event-item-sub\">：ボランティアスタッフ</span>",
    event_item5:      "KBS京都情報系番組「きゅんと」ゲスト出演<span class=\"event-item-sub\">：<br>大阪・関西万博関西パビリオン京都ゾーンでの<br>ボランティアスタッフ経験インタビュー</span>",
    event_item6:      "GGX NEXUS JAM<span class=\"event-item-sub\">：プランナーとして参加</span>",
    event_item7:      "SEIKAサブカルフェスタ2025<span class=\"event-item-sub\">：ボランティアスタッフ</span>",
    event_item8:      "京都企業説明会MC<span class=\"event-item-sub\">：eスポーツの市場拡大に<br>ついてのプレゼンテーションを行う</span>",
    event_item9:      "ゲームパビリオンjp2026<span class=\"event-item-sub\">：ゲーム展示</span>",
    event_item10:     "学校内行事<span class=\"event-item-sub\">：オープンキャンパススタッフ</span>",
    event_item11:     "BitSummit PUNCH<span class=\"event-item-sub\">：ボランティアスタッフ：ゲーム展示</span>",
    event_item12:     "ゲームパビリオンjp2026夏<span class=\"event-item-sub\">：ゲーム展示</span>",
    event_item13:     "OPEN GAME FEST2026<span class=\"event-item-sub\">：ゲーム展示</span>",
    event_item14:     "RTA in biim RTA学祭<span class=\"event-item-sub\">：ゲーム展示</span>",
    event_item15:     "OSAKA INDIE GAMES SUMMIT 2026<span class=\"event-item-sub\">：ゲーム展示</span>",
    event_item16:     "京都ゲーム大作戦<span class=\"event-item-sub\">：ゲーム展示</span>",
    event_item17:     "SEIKAサブカルフェスタ2026<span class=\"event-item-sub\">：ゲーム展示</span>",
    event_item18:     "神戸ゲームラビリンス2026<span class=\"event-item-sub\">：ゲーム展示</span>",
    event_item19:     "京まふCREATIVE文化祭<span class=\"event-item-sub\">：ゲーム展示</span>",
    event_summary_title: "💡 イベントを経験して",
    event_summary_bubble: "面白さと楽しさを<br>追求するために！",
    event_summary_desc: "<span style='display:inline-block;'>お客様がどのジャンルのゲームをプレイするかを注目し流行りを把握</span><br><span style='display:inline-block;'>そして遊んでいただいた反応を見てゲームのブラッシュアップを行い</span><br><span style='display:inline-block;'>翌日につなげる行動力を高めました！</span>",
    
    role_label:      "担当:",
    exhibit_label:   "出展:",
    play_btn:        "ゲームをプレイする 🎮",
    video_btn:       "動画を見る 🎬",
    coming_soon_btn: "開発中 🚧",

    // Harvethm
    work1_tag:       "2D GAME / TEAM",
    work1_title:     "Harvethm – ハーベズム –",
    work1_role:      "プランナー、仕様書、ギミック",
    work1_exhibit:   "GGX NEXUS JAM：GGX Games Showcase展示",
    work1_desc:      "おじいちゃんの農園を継いでやってきた少女は、音楽の神様と出会い1年間の契約をします。作物を育てて演奏をする、音楽×農業ゲーム🎶収穫して得たお金で、自分だけの音色に拡張することも……！",
    work1_details_summary: "<b>こだわり＆得られた経験</b>",
    work1_details_content: "<div class=\"details-section-title\">💡 こだわり</div><br>ゲームJAMでの制作ながら「1本のゲームとしての完成度」にこだわり、短期間とは思えないボリューム感とクオリティを実現しました。<br>チームメンバーが一から手掛けたオリジナル音楽に合わせ、テンキーで手軽に遊べる農業仕様を採用。「音楽×農場」というジャンルがもたらす、直感的で繰り返し遊びたくなる魅力を徹底的に追求しました。<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 得られた経験</div><br>・企画仕様書の書き方、UIデザイン、そして独自ギミックをゲームの面白さに落とし込む設計力を高めました。<br><br>・「リズムマシン」という実機の特殊デバイスを用いた開発だったため、ハードウェア（Unity連携）との接続処理や、展示会での不測のトラブルに対する臨機応変な対応力を養うことができました。",

    // Yolk you
    work2_tag:       "2D GAME / TEAM",
    work2_title:     "Yolk you",
    work2_role:      "プランナー、仕様書、ギミック、レベルデザイン",
    work2_exhibit:   "BitSummit Game Jam 2026：BitSummit PUNCH展示",
    work2_desc:      "「あなたは”白身”、黄身をこぼさず目的地までたどり着こう！」キッチンから飛び出し、森を抜け、最後にはなんと○○に進む！道中には、卵を狙うカラスなどたくさんの困難が待ち構える！協力してワイワイ！黄身がこぼれるドキドキ！協力 2D ジャンプアクションゲーム！！",
    work2_details_summary: "こだわり＆得られた経験",
    work2_details_content: "<div class=\"details-section-title\">💡 こだわり</div><br>白身を直感的に動かしたいと考え、マウスやボタンではなくタッチ操作で動かすというのを考え軸にしました<br>白身が左右で分かれているため2人でも1人でもできるゲーム性に出来ることができ、ハラハラとドキドキを味わえるよう上に上っていき卵の孵化を目指す仕様に落とし込みました<br>レベルデザインと仕様書を担当し、遊んでもらう人に遊びながら覚えるというのを意識しました<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 得られた経験</div><br>仕様書のプログラマ、デザイナーに伝わる書き方<br>タスク振りわけ、会議進行などのプランナーの基礎的な仕事を経験することが出来ました<br>レベルデザインの書き方と面白さと狙いを伝える能力を高めることが出来ました<br>様々な学校の方いらっしゃる場なので不安にさせない、嫌な気持ちにさせないコミュニケーション能力を大事にしもっと高めることが出来ました",

    // Black & White
    work3_tag:       "2D GAME / SOLO",
    work3_title:     "Black ＆ White",
    work3_role:      "ソロ開発",
    work3_exhibit:   "ゲームパビリオンjp2026 展示：BitSummit PUNCH展示",
    work3_desc:      "これは表の世界と裏の世界にいるキューブの物語<br>キューブの動きは一心同体、赤い敵が襲い掛かって来る中、ジャンプやギミックを駆使しゴールを目指しましょう",
    work3_details_summary: "こだわり＆得られた経験",
    work3_details_content: "<div class=\"details-section-title\">💡 こだわり</div><br>unity1weekを個人製作で行いました、テーマがうらで他の人とは違う案を作りたく、スーパーマリオ オデッセイの2Dと3Dが切り替わる瞬間にインスピレーションを受け、表の世界と裏の世界を同時に動かす案が生れました。そしてお互い同じ重力だとただ単に動かすだけになってしまうので裏の世界の重力を反転させ、動かすだけで面白いゲームに仕上げることが出来ました<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 得られた経験</div><br>初の個人制作なのでUnityの機能に当たる、タイルマップやエフェクト、そしてプログラム全般を学ぶ機会になりました<br>unity1weekが終了した後もブラッシュアップを行い、展示をさせていただき、お客様の声を聴いて更なるブラッシュアップを行える行動力と基礎的能力を高められました<br><br>これを活かし次の個人製作につなげられる土台を得ました",

    // Oxゲーム
    work4_tag:       "2D GAME / SOLO",
    work4_title:     "Oxゲーム",
    work4_role:      "ソロ開発",
    work4_exhibit:   "Web公開",
    work4_desc:      "帰宅中...キーホルダーでゲームした懐かしさを...<br>手軽にでき、スマホでもPCでもプレイできる！<br>さあ！君の反射神経を試すとき！",
    work4_details_summary: "こだわり＆得られた経験",
    work4_details_content: "<div class=\"details-section-title\">💡 こだわり</div><br>初のブラウザゲーム制作にあたり、「分かりやすさ」と「すぐに遊べる手軽さ」を最優先に設計しました。シンプルなゲームプレイだからこそ生まれるプレイヤーの一喜一憂する感情を大切にし、スマートフォンとPCの両方で快適に遊べるマルチデバイス対応を行いました。デザイン面では、昔ながらの「ゲームセンター」や「液晶キーホルダーゲーム」をモチーフにし、レトロで遊び心のあるビジュアルを意識して制作しました。<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 得られた経験</div><br>・GitHubを活用し、自身が制作したゲームをブラウザ上に公開し、ユーザーに届けるまでの一連の開発フローを習得しました。<br><br>・ルールを極限までシンプルに削ぎ落とし、ゲーム性の楽しさを研ぎ澄ますことで、小規模な開発でありながらもプレイヤーが繰り返し遊べるゲームバランスを構築する手法を学びました。",

    // Recoil Flight
    work5_tag:       "2D GAME / TEAM",
    work5_title:     "Recoil Flight",
    work5_role:      "メインプランナー、レベルデザイン、UI、SE：BGM",
    work5_exhibit:   "Web公開",
    work5_desc:      "弾を発射し反動で進もう！<br>感覚と反射神経がカギになる！敵に当たっても死なない！そして敵に弾を当てると弾が復活するぞ！全部で5ステージ！君はクリアできるのか...",
    work5_details_summary: "こだわり＆得られた経験",
    work5_details_content: "<div class=\"details-section-title\">💡 こだわり</div><br>学内ゲームJAMにて制作した作品です。テーマ「発射」に対し、単に弾を発射するだけでなく、銃の「反動（発射）」を利用して進む【反動×イライラ棒アクション】というひねりを加えた企画を考案しました。何度も挑戦（試行錯誤）した末にゴールに到達した際のエフェクト演出にこだわり、プレイヤーが得られる大きな達成感と面白さを追求しました。<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 得られた経験</div><br>・チームに後輩メンバーが在籍していたため、ゲームをどう面白くしていくかのプロセスを共に考えながら、後輩の育成に携わりました。人に教える難しさを学ぶと共に、チーム内のコミュニケーション能力を高める経験となりました。<br>・プログラマに常に寄り添い、どんな些細な疑問や提案でも気軽に相談してもらえる「話しやすい雰囲気（心理的安全性）」を意識してチーム構築を行う大切さを学びました。<br>・タイルマップを用いたレベルデザインにおいて、「攻略ルートを複数用意する」ことを意識しました。ルートごとに異なる体験や楽しさを提供する設計手法を学び、実装まで落とし込む能力を高めました。",

    // うちの子を育ててください
    work6_tag:       "2D GAME / TEAM",
    work6_title:     "うちの子を育ててください",
    work6_role:      "プランナー：概要書制作：仕様書制作：仕様：BGM：SE",
    work6_exhibit:   "Web公開",
    work6_desc:      "主人公は、森の奥にある屋敷で、10日間だけベビーシッターとして働くことになる。<br>世話をする相手は、異様な速さで成長する「白い子」。<br>あなたの選択が、10日後の結末を変えていく。<br><br>ホラー育成 アドベンチャーゲーム『うちの子を育ててください』<br>※ホラー要素や不気味な表現・グロテスクな画像が含まれる場合があります。",
    work6_details_summary: "こだわり＆得られた経験",
    work6_details_content: "<div class=\"details-section-title\">💡 こだわり</div><br>「Unity 1 week」での制作作品となっており、テーマは「しろ」。皆でアイデアを出し合う中で、蚕の白い繭を連想しそのままテーマに落とし込みました。<br>デザイン面が強く1週間と限られた期間でどこまで遊び手に伝えるかをこだわりました。<br>特に最初のお話を読んでいただくため、フォントの違いや立ち絵の実装、フェード処理などで分かりやすく伝えることを意識しました。何回も遊んでいただくためスキップボタンも配置いたしました。<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 得られた経験</div><br>・ADVゲームという普段制作しないジャンルに触れ、どう伝えるかの能力を得ました。<br>・デザイナー様にタスクを伝えるという大切な能力を知人に教えてもらい、普段出来ない事ができ、とても勉強になった1週間でした。",

    // 冷笑熱血鑑定士
    work7_tag:       "2D GAME / SOLO",
    work7_title:     "冷笑熱血鑑定士",
    work7_role:      "ソロ開発",
    work7_exhibit:   "Web公開",
    work7_desc:      "これは熱血か、それとも冷笑か！<br>一見すると熱い言葉！その裏には冷たい皮肉が隠されているかもしれない...<br>次々と提示される文章を見極め、制限時間内に「熱血」か「冷笑」かを鑑定しよう！<br>正解で＋1秒、不正解で−3秒<br>あなたは何問見抜ける？<br><br>声：親愛なる友",
    work7_details_summary: "こだわり＆得られた経験",
    work7_details_content: "<div class=\"details-section-title\">💡 こだわり</div><br>ネット社会の今、自己満足なゲームですがネットスラングを使うゲームがなく、気になり制作してみました。知人の声をお借りし楽しく制作できました。<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 得られた経験</div><br>個人開発が久方ぶりだったのでUnityの基礎を深くまで敷き詰めることが出来ました。集中力が切れないようにスイッチを入れての切り替え意識を高めることが出来ました。",

    // E:den
    work8_tag:       "HD2D GAME / TEAM",
    work8_title:     "E:den",
    work8_role:      "プランナー：企画概要：仕様制作：概要書制作：仕様書制作",
    work8_exhibit:   "開発中",
    work8_desc:      "二人で一人の主人公を操作し、<br>歪み始めた日常の謎を追うHD2DホラーADV。<br><br>二つの世界に生じる違和感を探索し、<br>親友との日々に隠された真実と<br>世界の歪みの正体へ迫っていく。",
    work8_details_summary: "こだわり＆得られた経験",
    work8_details_content: "<div class=\"details-section-title\">💡 こだわり</div><br>日常と非日常の境界を曖昧にし、プレイヤーが少しずつ違和感や恐怖を感じられる演出にこだわりました。特に、安心できるはずの秘密基地が物語の進行とともに変化していくことで、プレイヤーの予想を裏切り、作品の世界観に引き込めるよう意識しました。<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 得られた経験</div><br>制作を通して、プレイヤーの視点に立って物語や演出を考える力が身につきました。また、作品のテーマを軸にチームメンバーと意見を出し合い、アイデアを具体的なゲームとして形にしていく企画力やコミュニケーション力を得られました。",

    // パスタの頂
    work9_tag:       "3D GAME / TEAM",
    work9_title:     "パスタの頂",
    work9_role:      "メインプランナー：企画概要：仕様制作：概要書制作：仕様書制作",
    work9_exhibit:   "開発中",
    work9_desc:      "『パスタの頂』は、親子で協力しながら山頂を目指す、見下ろし型の3Dアクションゲームです。小麦の精霊となったプレイヤーが、さまざまな障害物や仕掛けを乗り越えながら、パスタを鍋火山へ届けることを目指します。パスタごとに異なる特徴を活かした攻略や、2人で協力するギミックが特徴です。",
    work9_details_summary: "こだわり＆得られた経験",
    work9_details_content: "<div class=\"details-section-title\">💡 こだわり</div><br>本作では、親子が自然と会話しながら楽しめるゲーム体験にこだわりました。特に、2人で協力することで突破できるギミックや、パスタごとの特徴を活かした攻略方法を考案しました。また、失敗しても何度も挑戦したくなるように、プレイヤーにとって不利なだけではなく、利用することで有利になる仕掛けも意識して設計しました。<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 得られた経験</div><br>チームでのゲーム制作を通して、プレイヤー目線でゲームの面白さや遊びやすさを考える重要性を学びました。実際に試遊会で子どもから大人まで幅広い方に遊んでもらい、プレイヤーの反応や意見をもとに改善点を発見する経験ができました。また、企画したアイデアをチームメンバーと共有し、意見を取り入れながら形にしていくことの難しさと楽しさを学びました。",

    // Recent Activity
    recent_title_sub: "最近の動向",
    recent_status:   "コツコツ頑張ってます！",
    recent_item3_title: "展示した作品が掲載されました！",
    recent_item3_desc: "OPEN GAME FEST 2026にて展示したリコイルフライトがゲームメーカーズ様のイベントレポートに掲載されました！",
    recent_item3_btn:  "掲載記事を見る 🔗",
    recent_item4_title: "PERACON2026に応募しました！",
    recent_item4_desc: "PERACON2026に応募しました！<br>悔しい思いがあるので来年はリベンジします！",
    recent_item4_btn:  "応募作品を見る 🔗",

    contact_title:   "CONTACT",
    contact_title_sub: "お問い合わせ",
    contact_desc:    "企画、制作に関するご連絡や、作品へのご意見などはメールやXのダイレクトメッセージ等でお気軽にご連絡ください。",
    contact_x_btn:   "@katayama_589",
  },
  en: {
    nav_home:        "Home",
    nav_about:       "About & Skills",
    nav_about_short: "About",
    nav_works:       "Works",
    nav_events:      "Events",
    nav_recent:      "Hobbies",
    nav_contact:     "Contact",
    hero_badge:      "GAME PLANNER",
    hero_title:      "<span class='title-line'>Beyond Limits,</span><br><span class='title-line'>The Ultimate Game Experience.</span>",
    hero_desc:       "Passionate about designing and articulating what makes games fun — from concept planning and level design to writing specifications that help teams deliver their best work.",
    tab_about:       "About Me",
    tab_works:       "Works",
    tab_events:      "Events",
    tab_daily:       "Daily Life",
    work_open_detail: "View Details ▶",
    about_title_sub: "Introduction",
    about_lead:      "Training hard in team and solo game development!",
    about_p1:        "I always think about what makes games 'fun' and strive to share that joy with every player.",
    about_p2:        "I design clear, engaging game design documents and specs to keep the reading experience fun!",
    about_doc_title: "Game Design Document",
    about_doc_desc:  "I design GDDs with a strong emphasis on world-building and clean layouts to ensure the core game mechanics and fun are easily understood.",
    about_spec_title: "Specification Document",
    about_spec_desc:  "I design specs to be clear, readable, and visually intuitive.<br>I specialize in level design, detailing my goals and intentions directly on the map layout.",
    about_ach_title: "🏆 Achievements",
    about_ach1:      "BSGJ2026 Jury Award / Special Jury Award \"Yolk you\"",
    about_ach1_role: " (GDD, Level Design, Planner)",
    view_yolk_you: "View Project: Yolk you",
    about_ach_bubble: "Big thanks to the team!",
    about_meta_school:   "Department of Digital Games, Game Course - Sophomore (Graduating in 2029)",
    about_meta_club:     "Vice President, Game Creation Club 'High Mint'",
    about_school_label: "School:",
    about_school:    "Kyoto Computer Gakuin Ekimae Campus",
    about_role_label:"Target Role:",
    about_role:      "Game Planner",
    hobbies_title:   "🎯 Hobbies",
    hobby1_tag:      "MAHJONG",
    hobby1_desc:     "A game of wits and probability! I love devising winning hands and pushing strategies.",
    hobby2_tag:      "MY CAT",
    hobby2_desc:     "My healing buddy. The best partner when relaxing at home.",
    hobby3_tag:      "RAMEN",
    hobby3_desc:     "Love thick broth Ramen! It's my daily routine to explore delicious ramen shops.",
    hobby4_tag:      "GAME & GOODS",
    hobby4_desc:     "Collecting character goods and figures from my favorite games.",
    skills_title_sub:"Skills & Tools",
    skill_planning_title: "Planning Ability",
    skill_planning_desc: "★ <b>Input & Idea Memo Habit</b><br>I value the habit of actively gathering diverse inputs daily through movies and games, and immediately jotting down any inspired ideas.<br><br>★ <b>Deep Focus & Imagination</b><br>I am skilled at immersing myself deeply in my own world through walks or listening to music, allowing me to expand creative thoughts and unique game concepts.<br><br>Most Influential Movie:<br>The Secret World of Arrietty<br><div class=\"influence-img-container\"><img src=\"assets/influence_movie.jpg\" alt=\"The Secret World of Arrietty\" class=\"influence-img\"></div>Most Influential Game:<br>Paper Mario: Sticker Star<br><div class=\"influence-img-container\"><img src=\"assets/influence_game.jpg\" alt=\"Paper Mario: Sticker Star\" class=\"influence-img\"></div>",
    skill_ppt_title:       "PowerPoint",
    skill_ppt_desc:        ": GDD & Presentation",
    skill_ppt_detail_desc: "GDDs Created: 16<br>Presentation Slides Created: 10 times<br><br>★ <b>\"Clear, Fun, & Engaging\" Documents</b><br>When creating game pitches and presentation materials, I focus heavily on structure and layouts that keep the reader excited and engaged until the very end.<br><div class=\"skill-pdf-thumb-container\"><a href=\"assets/presentation.pdf\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"skill-pdf-thumb-link\"><img src=\"assets/presentation_thumb.png\" alt=\"Presentation Thumbnail\" class=\"skill-pdf-thumb\"></a></div>",
    skill_excel_title:     "Excel",
    skill_excel_desc:      ": Spec & Level Design",
    skill_excel_detail_desc: "★ <b>To convey specifications clearly</b><br>We use color coding so that everyone can easily understand who is responsible for each task.<br><div class=\"trend-img-container\"><img src=\"assets/spec_excel.png\" alt=\"Excel specifications\" style=\"max-width: 100%; height: auto;\"></div>",
    skill_unity_title:     "Unity",
    skill_unity_desc:      ": Tilemap & Features",
    skill_unity_detail_desc: "★ <b>Unity Experience: 1 Year</b><br>I have studied to contribute to both solo and team development, and have mastered basic operations.<br>To design maps intuitively, I practice building layouts using Tilemaps.<br><div class=\"trend-img-container\"><img src=\"assets/spec_unity.png\" alt=\"Unity Tilemap screen\" style=\"max-width: 100%; height: auto;\"></div>",
    skill_unreal_title:    "Unreal Engine",
    skill_unreal_desc:     ": Cinematic Sequencer",
    skill_unreal_detail_desc: "★ <b>Map & Cinematic Production</b><br>I often focus on detailed, steady production work and take pride in my map layouts and cinematics. I pay special attention to lighting to draw out the absolute best of Unreal Engine.<br><div class=\"trend-img-container\"><img src=\"assets/spec_unreal.png\" alt=\"Unreal Engine Cinematic screen\" style=\"max-width: 100%; height: auto;\"></div>",

    works_title_sub: "Portfolio",
    events_title_sub: "Event Activities & Public PR",
    event_caption1:   "BitSummit 2026 Volunteer Team",
    event_caption2:   "KBS Kyoto 'Kyunto!' TV Appearance",
    event_caption3:   "BitSummit 2025 Volunteer Team",
    event_caption4:   "SEIKA Subculture Festival 2026",
    event_caption5:   "OSAKA INDIE GAMES SUMMIT 2026",
    event_caption6:   "OPEN GAME FEST 2026",
    event_caption7:   "RTA in biim RTA Gakusai",
    event_item1:      "OPEN GAME FEST 2025<span class=\"event-item-sub\">: Volunteer Staff</span>",
    event_item2:      "BitSummit the 13th Summer of Yokai<span class=\"event-item-sub\">: Volunteer Staff</span>",
    event_item3:      "Expo 2025 Osaka Kyoto Pavilion<span class=\"event-item-sub\">:<br>Volunteer Staff</span>",
    event_item4:      "OSAKA INDIE GAMES SUMMIT 2025<span class=\"event-item-sub\">: Volunteer Staff</span>",
    event_item5:      "KBS Kyoto TV Show 'Kyunto!' Guest Appearance<span class=\"event-item-sub\">:<br>Interview on Volunteer Experience at<br>Expo 2025 Osaka Kyoto Pavilion</span>",
    event_item6:      "GGX NEXUS JAM<span class=\"event-item-sub\">: Participated as a Planner</span>",
    event_item7:      "SEIKA Subculture Festival 2025<span class=\"event-item-sub\">: Volunteer Staff</span>",
    event_item8:      "Kyoto Career Briefing MC<span class=\"event-item-sub\">:<br>Gave a presentation on e-sports<br>market expansion</span>",
    event_item9:      "Game Pavilion jp 2026<span class=\"event-item-sub\">: Game Exhibition</span>",
    event_item10:     "School Event<span class=\"event-item-sub\">: Open Campus Staff</span>",
    event_item11:     "BitSummit PUNCH<span class=\"event-item-sub\">: Volunteer Staff & Game Exhibition</span>",
    event_item12:     "Game Pavilion jp 2026 Summer<span class=\"event-item-sub\">: Game Exhibition</span>",
    event_item13:     "OPEN GAME FEST 2026<span class=\"event-item-sub\">: Game Exhibition</span>",
    event_item14:     "RTA in biim RTA Gakusai<span class=\"event-item-sub\">: Game Exhibition</span>",
    event_item15:     "OSAKA INDIE GAMES SUMMIT 2026<span class=\"event-item-sub\">: Game Exhibition</span>",
    event_item16:     "Kyoto Game Daisakusen<span class=\"event-item-sub\">: Game Exhibition</span>",
    event_item17:     "SEIKA Subculture Festival 2026<span class=\"event-item-sub\">: Game Exhibition</span>",
    event_item18:     "Kobe Game Labyrinth 2026<span class=\"event-item-sub\">: Game Exhibition</span>",
    event_item19:     "KYOMAF CREATIVE Cultural Festival<span class=\"event-item-sub\">: Game Exhibition</span>",
    event_summary_title: "💡 What I Gained from Event Experiences",
    event_summary_bubble: "To pursue fun and enjoyment!",
    event_summary_desc: "By participating in events, I observed player preferences to grasp trends,<br>brushed up games based on their reactions,<br>and gained the drive to implement improvements by the very next day!",
    
    role_label:      "Role:",
    exhibit_label:   "Exhibited:",
    play_btn:        "Play Game 🎮",
    video_btn:       "Watch Video 🎬",
    coming_soon_btn: "In Development 🚧",

    // Harvethm
    work1_tag:       "2D GAME / TEAM",
    work1_title:     "Harvethm",
    work1_role:      "Planner, Spec Writer, Gimmick Designer",
    work1_exhibit:   "GGX NEXUS JAM: GGX Games Showcase Exhibition",
    work1_desc:      "A girl who inherited her grandfather's farm meets the God of Music and signs a one-year contract. Grow crops and play music in this music x farming game!🎶 Expand your own melody with the money you earn by harvesting!",
    work1_details_summary: "My Focus & Experience",
    work1_details_content: "<div class=\"details-section-title\">💡 My Focus</div><br>Although it was a Game Jam project, we wanted to complete it as a full game, creating a voluminous experience that exceeds expectations for a Jam entry.<br>The music is our absolute pride, as our team members created it entirely from scratch.<br>We designed the gameplay to be playable on a numeric keypad to perfectly match the farming mechanics, focusing on clean game screens and the unique appeal of mixing music games with farming games.<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 Experience Gained</div><br>I improved my ability to write clear specifications, design UI layouts, and analyze how gameplay mechanics can be translated into fun features.<br>Since it was a game built for a custom rhythm machine device, I established a solid foundation for handling hardware connectivity with Unity and managing unexpected technical troubleshooting during showcase exhibitions.",

    // Yolk you
    work2_tag:       "2D GAME / TEAM",
    work2_title:     "Yolk you",
    work2_role:      "Planner, Spec Writer, Gimmick, Level Design",
    work2_exhibit:   "BitSummit Game Jam 2026: BitSummit PUNCH Exhibition",
    work2_desc:      "\"You are the egg white! Reach the destination without dropping the yolk!\" Jump out of the kitchen, go through the forest, and finally head to...! Many obstacles like crows await! A cooperative 2D jump action game full of excitement and laughter!",
    work2_details_summary: "My Focus & Experience",
    work2_details_content: "<div class=\"details-section-title\">💡 My Focus</div><br>I wanted players to move the egg white intuitively, so I made touch controls the core design instead of mouse or button inputs.<br>Since the egg white is divided into left and right parts, it can be played by either one or two players. To create excitement and anticipation, I designed the specification to climb upwards and aim for the egg to hatch.<br>I was in charge of level design and GDD (Game Design Document), focusing on letting players learn the mechanics naturally while playing.<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 Experience Gained</div><br>I learned how to write specifications that clearly communicate ideas to programmers and designers.<br>I gained experience in basic planner tasks such as assigning tasks and facilitating meetings.<br>I improved my ability to write level design documentation and convey the fun and objectives of the design.<br>Since the team consisted of students from various schools, I prioritized communication skills to make everyone feel comfortable and valued, further strengthening my interpersonal skills.",

    // Black & White
    work3_tag:       "2D GAME / SOLO",
    work3_title:     "Black & White",
    work3_role:      "Solo Developer",
    work3_exhibit:   "Game Pavilion jp 2026: BitSummit PUNCH Exhibition",
    work3_desc:      "This is a story of cubes in the front and back worlds.<br>Their movements are unified as one. While red enemies attack, use jumps and gimmicks to reach the goal!",
    work3_details_summary: "My Focus & Experience",
    work3_details_content: "<div class=\"details-section-title\">💡 My Focus</div><br>I participated in unity1week as a solo project. The theme was \"Ura\" (back/behind), and I wanted to create an idea different from others. Inspired by the transition between 2D and 3D in Super Mario Odyssey, the concept of moving both the front and back worlds simultaneously was born. If they had the same gravity, it would just be a simple synchronization. Therefore, I inverted the gravity of the back world, making it fun and engaging to play just by moving!<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 Experience Gained</div><br>Since it was my first solo project, it was a great opportunity to learn Unity features like tilemaps and effects, as well as programming in general.<br>Even after unity1week, I continued to polish the game and exhibited it. Through listening to customers' feedback, I improved my proactive drive and basic skills for further game refinement.<br><br>This project gave me a solid foundation to leverage for my next solo game development!",

    // Ox Game
    work4_tag:       "2D GAME / SOLO",
    work4_title:     "Ox Game",
    work4_role:      "Solo Developer",
    work4_exhibit:   "Web Release",
    work4_desc:      "Recalling the nostalgia of playing games on keychains on the way home...<br>Easy to play on both smartphones and PCs!<br>Now, time to test your reflexes!",
    work4_details_summary: "My Focus & Experience",
    work4_details_content: "<div class=\"details-section-title\">💡 My Focus</div><br>For my first browser game, I focused on making it easy to understand and playable immediately!<br>I valued the emotions created within a simple game, making it accessible on both smartphones and PCs.<br>For the design, I imagined a traditional game arcade and a keychain game!<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 Experience Gained</div><br>I learned how to use GitHub to publish games to the browser!<br>I realized that by keeping the rules simple and the gameplay fun, we can create a game that is truly engaging.",

    // Recoil Flight
    work5_tag:       "2D GAME / TEAM",
    work5_title:     "Recoil Flight",
    work5_role:      "Main Planner, Level Design, UI, SE: BGM",
    work5_exhibit:   "Web Release",
    work5_desc:      "Shoot bullets and move forward with the recoil!<br>Your senses and reflexes are the key!<br>You won't die even if you hit an enemy! And if you hit them with a bullet, your ammo is restored!<br><br>5 stages in total! Can you clear them all...?",
    work5_details_summary: "My Focus & Experience",
    work5_details_content: "<div class=\"details-section-title\">💡 My Focus</div><br>This project was created during a school game jam.<br>The theme was \"Launch,\" and there were many ideas to consider. Since launching something is simple, we wanted a unique spin and created a \"Recoil x Irritating Stick Game\" where players move using the recoil of their gun! The design is simple, but we paid close attention to the visual effects.<br>We aimed to deliver fun and a strong sense of achievement through learning by trial and error, accompanied by satisfying celebration effects upon reaching the goal.<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 Experience Gained</div><br>Since there were junior students on the team, I helped them brainstorm ideas to bring out the fun, which improved my mentoring and communication skills.<br><br>I learned the value of working closely with programmers, actively building a friendly atmosphere where they could reach out and discuss anything at any time.<br><br>Through tilemap-based level design, I worked under the mindset that \"there are multiple routes to the goal,\" strengthening my ability to devise and implement level designs that offer different kinds of fun and challenges.",

    // Please Raise My Child (うちの子を育ててください)
    work6_tag:       "2D GAME / TEAM",
    work6_title:     "Please Raise My Child",
    work6_role:      "Planner, Concept & Spec Writer, Game Spec, BGM, SE",
    work6_exhibit:   "Web Release",
    work6_desc:      "The protagonist works as a babysitter for 10 days in a mansion deep in the forest.<br>The one to care for is the 'White Child' who grows at an alarming speed.<br>Your choices will change the outcome after 10 days.<br><br>Horror Nurturing Adventure Game 'Please Raise My Child'<br>*May contain horror elements, uncanny expressions, or grotesque images.",
    work6_details_summary: "My Focus & Experience",
    work6_details_content: "<div class=\"details-section-title\">💡 My Focus</div><br>Created for Unity 1 week with the theme 'White'. Brainstorming led us to think of a silkworm's white cocoon, which we translated into the main theme.<br>We focused on strong visual presentation to convey as much as possible to the player within the 1-week limit.<br>To ensure the intro story is engaging, we used font choices, character sprites, and fade transitions. A skip button was also added for replayability.<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 Experience Gained</div><br>- By tackling the ADV genre, I gained skills in effective storytelling and visual direction.<br>- I learned the essential skill of clearly conveying tasks to designers, making it a very valuable learning experience.",

    // Cynical & Passionate Inspector (冷笑熱血鑑定士)
    work7_tag:       "2D GAME / SOLO",
    work7_title:     "Cynical & Passionate Inspector",
    work7_role:      "Solo Developer",
    work7_exhibit:   "Web Release",
    work7_desc:      "Is this passionate, or cynical!?<br>At first glance, passionate words! But cold irony might be hidden behind them...<br>Identify the phrases and inspect whether they are 'Passionate' or 'Cynical' within the time limit!<br>+1 sec for correct, -3 sec for wrong.<br>How many can you see through?<br><br>Voice: Dear Friend",
    work7_details_summary: "My Focus & Experience",
    work7_details_content: "<div class=\"details-section-title\">💡 My Focus</div><br>In today's internet society, I realized there weren't many games centered on internet slang, so I decided to create one. Borrowing a friend's voice made development really fun!<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 Experience Gained</div><br>Since it had been a while since my last solo development, I was able to deeply solidify my Unity fundamentals and practice maintaining strong focus and switching gears efficiently.",

    // E:den
    work8_tag:       "HD2D GAME / TEAM",
    work8_title:     "E:den",
    work8_role:      "Planner, Concept Design, Game Spec, Concept & Spec Writer",
    work8_exhibit:   "In Development",
    work8_desc:      "An HD2D horror adventure game where two players control a single protagonist to uncover the mysteries of an everyday life beginning to distort.<br><br>Explore the anomalies arising between two worlds to uncover the truth hidden in days spent with a best friend and the true nature of the world's distortion.",
    work8_details_summary: "My Focus & Experience",
    work8_details_content: "<div class=\"details-section-title\">💡 My Focus</div><br>I focused on blurring the boundary between the ordinary and the extraordinary so players gradually feel unease and dread. In particular, by having the secret base—supposed to be a safe haven—change as the story progresses, I aimed to subvert expectations and draw players deeper into the game's world.<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 Experience Gained</div><br>Through production, I developed the ability to craft story and presentation from the player's perspective. I also strengthened my planning and communication skills by exchanging ideas with team members around the core theme and turning concepts into a concrete game.",

    // Summit of Pasta (パスタの頂)
    work9_tag:       "3D GAME / TEAM",
    work9_title:     "Summit of Pasta",
    work9_role:      "Main Planner, Concept Design, Game Spec, Concept & Spec Writer",
    work9_exhibit:   "In Development",
    work9_desc:      "'Summit of Pasta' is a top-down 3D co-op action game where parents and children work together to reach the mountain peak. Playing as wheat spirits, players overcome various obstacles and gimmicks to deliver pasta to the pot volcano. Features strategies utilizing the unique traits of each pasta type and two-player cooperative gimmicks.",
    work9_details_summary: "My Focus & Experience",
    work9_details_content: "<div class=\"details-section-title\">💡 My Focus</div><br>I focused on creating an experience where parents and children naturally converse while playing. In particular, I designed gimmicks that require two-player cooperation and strategies leveraging each pasta's unique traits. To encourage players to keep trying even after failing, I also designed mechanics that aren't purely disadvantageous, but can be used to the player's advantage.<br><br><hr class=\"details-divider\"><br><div class=\"details-section-title experience-title\">🔥 Experience Gained</div><br>Through team development, I learned the importance of thinking about fun and playability from the player's perspective. At playtests with players ranging from children to adults, I gained experience identifying improvements directly from player reactions and feedback. I also experienced both the challenge and joy of sharing concepts with teammates and shaping them together.",

    // Recent Activity
    recent_title_sub: "Recent Activity",
    recent_status:   "Working hard every day!",
    recent_item3_title: "Exhibited Work Featured in Media!",
    recent_item3_desc: "Recoil Flight, exhibited at OPEN GAME FEST 2026, was featured in Game Makers' event report article!",
    recent_item3_btn:  "View Article 🔗",
    recent_item4_title: "Submitted Entry to PERACON 2026!",
    recent_item4_desc: "Submitted my entry to PERACON 2026!<br>It was a frustrating result, but I will come back stronger and get revenge next year!",
    recent_item4_btn:  "View Document 🔗",

    contact_title:   "CONTACT",
    contact_title_sub: "Get in Touch",
    contact_desc:    "Feel free to reach out via email or X (Twitter) DM for any inquiries about planning, production, or feedback on my work.",
    contact_x_btn:   "@katayama_589",
  }
};

let currentLang = 'ja';
let activeWorkCard = null;

function applyLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];

  // data-i18n属性の要素を更新
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      el.innerHTML = t[key];
    }
  });

  // html lang属性を更新
  document.documentElement.lang = lang === 'ja' ? 'ja' : 'en';

  // ボタンのハイライト切り替え
  document.body.classList.toggle('lang-ja', lang === 'ja');
  document.body.classList.toggle('lang-en', lang === 'en');

  // モーダルが開いていれば表示内容も現在の言語に再同期
  if (activeWorkCard) {
    renderWorkModal(activeWorkCard);
  }
}

// 初期状態
document.body.classList.add('lang-ja');

// ボタンのクリックイベント
document.getElementById('lang-toggle').addEventListener('click', () => {
  const next = currentLang === 'ja' ? 'en' : 'ja';
  applyLanguage(next);
});

/* ==========================================================================
   Skill Bar Animation using Intersection Observer
   ========================================================================== */
const skillSection = document.querySelector('.skills-list-compact');
const skillBars = document.querySelectorAll('.skill-bar-fill');

// 初期状態でスキルバーを0%にしておく (CSSインラインでwidthを指定しているので、一度初期化)
skillBars.forEach(bar => {
  const targetWidth = bar.style.width;
  bar.style.width = '0%';
  bar.setAttribute('data-width', targetWidth);
});

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      skillBars.forEach(bar => {
        bar.style.width = bar.getAttribute('data-width');
      });
      // 一度アニメーションしたら監視を解除
      skillObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1
});

if (skillSection) {
  skillObserver.observe(skillSection);
}

/* ==========================================================================
   Active Navigation on Scroll
   ========================================================================== */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
  let currentSectionId = '';
  const scrollPosition = window.scrollY + 200;

  sections.forEach(section => {
    if (section.offsetHeight === 0) return;
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      currentSectionId = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSectionId}`) {
      link.classList.add('active');
    }
  });
});

/* ==========================================================================
   Main Section Tabs (自己紹介 / ゲーム制作 / イベント実績)
   ========================================================================== */
const mainTabBtns = document.querySelectorAll('.main-tab-btn');
const mainTabPanels = document.querySelectorAll('.tab-panel');
const mainTabsArea = document.getElementById('main-tabs');

function switchMainTab(tabId) {
  mainTabBtns.forEach(btn => {
    const isActive = btn.dataset.tab === tabId;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });

  mainTabPanels.forEach(panel => {
    panel.classList.toggle('active', panel.id === tabId);
  });
}

function scrollToTabsArea() {
  if (!mainTabsArea) return;
  const header = document.querySelector('header');
  const headerHeight = header ? header.offsetHeight : 0;
  const top = mainTabsArea.getBoundingClientRect().top + window.scrollY - headerHeight;
  window.scrollTo({ top, behavior: 'smooth' });
}

mainTabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    switchMainTab(btn.dataset.tab);
  });
});

// タブ内セクションや個別作品へのアンカーリンク操作をタブ切り替えに連動
document.querySelectorAll('a[href^="#"]').forEach(link => {
  const targetId = link.getAttribute('href').slice(1);
  if (targetId === 'about' || targetId === 'works' || targetId === 'events' || targetId === 'daily') {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      switchMainTab(targetId);
      scrollToTabsArea();
    });
  } else if (targetId === 'hobbies' || targetId === 'recent') {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      switchMainTab('daily');
      if (targetId === 'hobbies') {
        scrollToTabsArea();
      } else {
        const el = document.getElementById(targetId);
        if (el) {
          const header = document.querySelector('header');
          const headerHeight = header ? header.offsetHeight : 0;
          const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  } else if (targetId) {
    const targetCard = document.querySelector(`.works-grid .work-card#${CSS.escape(targetId)}`);
    if (targetCard) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        switchMainTab('works');
        scrollToTabsArea();
        openWorkModal(targetCard);
      });
    }
  }
});

// URLハッシュ指定で開かれた場合も対象タブをアクティブ化
const initialHash = window.location.hash.slice(1);
if (initialHash === 'about' || initialHash === 'works' || initialHash === 'events' || initialHash === 'daily') {
  switchMainTab(initialHash);
} else if (initialHash === 'hobbies' || initialHash === 'recent') {
  switchMainTab('daily');
}

/* ==========================================================================
   Work Icon Cards & Detail Modal
   ========================================================================== */
const workModal = document.getElementById('work-modal');
const workModalBody = document.getElementById('work-modal-body');
const workModalClose = document.getElementById('work-modal-close');

function renderWorkModal(card) {
  if (!workModalBody || !card) return;

  const imgEl = card.querySelector('.work-img-wrapper img');
  const tagEl = card.querySelector('.work-tag');
  const titleEl = card.querySelector('.work-info h3');
  const roleExhibitEl = card.querySelector('.work-role-exhibit');
  const descEl = card.querySelector('.work-desc');
  const detailsContentEl = card.querySelector('.work-details-content');
  const actionEl = card.querySelector('.work-action');

  const imgHtml = imgEl
    ? `<div class="work-modal-hero"><img src="${imgEl.getAttribute('src')}" alt="${imgEl.getAttribute('alt') || ''}"></div>`
    : '';
  const tagHtml = tagEl ? `<span class="work-tag">${tagEl.innerHTML}</span>` : '';
  const titleHtml = titleEl ? `<h2 id="work-modal-title">${titleEl.innerHTML}</h2>` : '';
  const roleExhibitHtml = roleExhibitEl ? `<div class="work-role-exhibit">${roleExhibitEl.innerHTML}</div>` : '';
  const descHtml = descEl ? `<p class="work-desc">${descEl.innerHTML}</p>` : '';
  const detailsHtml = detailsContentEl
    ? `<div class="work-modal-details-box">${detailsContentEl.innerHTML}</div>`
    : '';
  const actionHtml = actionEl ? `<div class="work-action">${actionEl.innerHTML}</div>` : '';

  workModalBody.innerHTML = `
    ${imgHtml}
    <div class="work-modal-header">
      ${tagHtml}
      ${titleHtml}
    </div>
    ${roleExhibitHtml}
    ${descHtml}
    ${detailsHtml}
    ${actionHtml}
  `;
}

function openWorkModal(card) {
  if (!workModal || !card) return;
  activeWorkCard = card;
  renderWorkModal(card);
  workModal.classList.add('active');
  workModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (workModalClose) {
    workModalClose.focus();
  }
}

function closeWorkModal() {
  if (!workModal) return;
  workModal.classList.remove('active');
  workModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  const lastCard = activeWorkCard;
  activeWorkCard = null;
  if (lastCard) {
    lastCard.focus();
  }
}

document.querySelectorAll('.works-grid .work-card').forEach(card => {
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');

  const infoEl = card.querySelector('.work-info');
  if (infoEl && !infoEl.querySelector('.work-card-hint')) {
    const hint = document.createElement('span');
    hint.className = 'work-card-hint';
    hint.setAttribute('data-i18n', 'work_open_detail');
    hint.textContent = translations[currentLang].work_open_detail;
    infoEl.appendChild(hint);
  }

  card.addEventListener('click', () => {
    openWorkModal(card);
  });

  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openWorkModal(card);
    }
  });
});

if (workModalClose) {
  workModalClose.addEventListener('click', closeWorkModal);
}

if (workModal) {
  workModal.addEventListener('click', (e) => {
    if (e.target === workModal) {
      closeWorkModal();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && workModal && workModal.classList.contains('active')) {
    closeWorkModal();
  }
});

/* ==========================================================================
   Mobile Burger Menu
   ========================================================================== */
const menuToggle = document.querySelector('.menu-toggle');
const navElement = document.querySelector('nav');

if (menuToggle && navElement) {
  menuToggle.addEventListener('click', () => {
    const isMobileNavOpen = navElement.classList.toggle('active');
    if (isMobileNavOpen) {
      menuToggle.innerHTML = '<span class="material-symbols-outlined">close</span>';
    } else {
      menuToggle.innerHTML = '<span class="material-symbols-outlined">menu</span>';
    }
  });

  // メニューアイテムがクリックされたら閉じる
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        navElement.classList.remove('active');
        menuToggle.innerHTML = '<span class="material-symbols-outlined">menu</span>';
      }
    });
  });
}
