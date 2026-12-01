/**
 * Studio LampKeep Official Website Scripts v2.0
 * Jointly crafted by Art Director, UI/UX Specialist, & Creative Motion Specialist
 */

// Product Details Data for Modals
const APP_DATA = {
  poc: {
    title: 'Prince of Chaos',
    subtitle: '― 混沌迷宮と呪いの公子 ―（🚧 製作中）',
    category: '本格3DダンジョンRPG × 紙芝居会話劇',
    tag: '🚧 製作中 · Android 8.0+ 予定',
    platform: 'Android 8.0+ 専用（開発中）',
    price: '基本プレイ無料（広告消し 500円・予定）',
    packageId: 'com.lampkeep.princeofchaos',
    distribution: '🚧 現在製作中（公開準備中）',
    specs: [
      { label: '日本語正式名称', value: 'Prince of Chaos ― 混沌迷宮と呪いの公子 ―' },
      { label: '開発ステータス', value: '🚧 現在製作中（公開準備中）' },
      { label: 'プラットフォーム', value: 'Android 8.0+ 専用（予定）' },
      { label: '価格方針', value: '基本プレイ無料（広告消し 500円・予定）' },
      { label: 'パッケージID', value: 'com.lampkeep.princeofchaos' },
      { label: 'ネットワーク', value: '完全オフライン動作（通信なし）' },
      { label: 'サウンド', value: '全32曲 完全オリジナル内包' },
      { label: '操作対応', value: 'タッチスライド見渡し / 十字キー / ゲームパッド' },
      { label: 'シナリオ規模', value: '全112場面 / 6大マルチエンディング' }
    ],
    description: `呪いの公子と呼ばれるリュカと、言葉を話す黒猫クロが、楔を集めて逆さ塔を目指すダークファンタジーRPG（現在製作中）。
吹き出しによるテンポ良い紙芝居会話劇（全112場面、6つのマルチエンディング）と、一人称視点の重厚な地下迷宮探索が融合。
壁・床・戦闘背景が階層ごとに変化する地下10階＋深淵回廊、精鋭モンスター、武具の付加効果・ユニーク・組装備システム、連携技バトルなど、やりこみ要素が凝縮されています。
迷宮・名称・文章・絵・全32曲のオリジナルBGMはすべて独自制作。外部データやROMは一切不要で、完全オフラインで没入できる作品として鋭意開発中です。`,
    features: [
      '吹き出しでテンポよく進む112場面の会話劇＆6つの結末（マルチエンディング）',
      '最大6人編成の隊列、技と気力、パートナーとの強力な連携技システム',
      '地下10階の踏破、その先に待ち受ける果てなき「深淵回廊」と精鋭魔獣',
      '武具の付加効果（Affixes）、ユニーク装備、セット効果、ナギの鍛冶屋での強化',
      '全32曲に及ぶ Studio LampKeep 完全オリジナル楽曲を内包',
      'タッチスライド見渡し・画面反転・Bluetooth/USBゲームパッド完全対応'
    ],
    gallery: [
      { src: 'assets/img/poc/hero.jpg', caption: 'キービジュアル：深淵の塔と呪いの公子リュカ' },
      { src: 'assets/img/poc/01_title.jpg', caption: 'タイトル画面：Prince of Chaos ― 混沌迷宮と呪いの公子 ―' },
      { src: 'assets/img/poc/story_prologue.jpg', caption: '紙芝居会話劇：序幕・呪いと運命の出会い（全112場面）' },
      { src: 'assets/img/poc/05_maze.jpg', caption: '地下迷宮探索：一人称視点3Dダンジョン＆スライド見渡し' },
      { src: 'assets/img/poc/boss.jpg', caption: '魔獣遭遇：深淵回廊の強敵ボス＆精鋭魔獣' },
      { src: 'assets/img/poc/07_battle.jpg', caption: 'コマンドバトル：隊列・気力・強力な連携技' },
      { src: 'assets/img/poc/04_status.jpg', caption: 'パーティ・ステータス管理・武具付加効果' },
      { src: 'assets/img/poc/14_inn.jpg', caption: '拠点ナギ：灯火の酒場・鍛冶屋・祈りの宮' }
    ],
    links: [
      { text: 'Prince of Chaos 紹介ページ', url: 'https://studiolampkeep.github.io/prince-of-chaos/', isExternal: true },
      { text: 'プライバシーポリシー', url: 'https://studiolampkeep.github.io/prince-of-chaos-privacy/', isExternal: true, isSecondary: true }
    ]
  },
  pochackslash: {
    title: 'Prince of Chaos: Abyssal Hack & Slash',
    subtitle: '― 蒼灯城・混沌迷宮と呪いの公子（ハクスラ版・🚧 製作中） ―',
    category: 'クォータービュー3Dリアルタイム・ハック＆スラッシュRPG',
    tag: '🚧 製作中 · 3D ARPG',
    platform: 'PC / モバイル展開検討中（Unity URP Forward+ 開発中）',
    price: '未定（鋭意製作中）',
    packageId: 'In Development',
    distribution: '🚧 現在製作中（開発ビルド検証中）',
    specs: [
      { label: '開発ステータス', value: '🚧 現在製作中（開発ビルド検証中）' },
      { label: 'ジャンル', value: 'アイソメトリック3Dリアルタイム・ハック＆スラッシュRPG' },
      { label: '描画エンジン', value: 'Unity URP Forward+（60fps PBRゴシック石造表現・リアルタイム光源）' },
      { label: '拠点・ワールド', value: '環状城塞王都ナギ（第1区画：古の転送陣広場）＆ 七つのアビス' },
      { label: '戦闘システム', value: '基本/コア/防御/機動/マスタリー/奥義スキル・緊急回避・鮮血の回復薬' },
      { label: '固有ギミック', value: 'ランタン4灯火切替（蒼の灯・黄の灯・白の灯・虚の灯）' },
      { label: '育成・エンドゲーム', value: 'スキルツリー・星詠みパラゴンボード・力の古文書＆化身刻印・ナイトメアリフト（Tier I〜V）' }
    ],
    description: `『蒼灯城 / 混沌迷宮と呪いの公子』の世界観・人物・物語・美術・音楽を完全継承しつつ、ゲームシステムをアイソメトリック視点の3Dリアルタイム・ハック＆スラッシュRPGとしてゼロから構築中の新作プロジェクトです。
環状城塞王都ナギの「古の転送陣・白大理石円形大広場」を拠点に、第1幕「紅蓮の奈落リフト」をはじめとする七つのアビスと各幕の楔へ出撃。
5段階ズーム可能なクォータービュー視点と爽快な大剣アクション、4種の灯火切替、装備トレジャーハント＆パラゴンビルド構築を融合した本格ダークファンタジーARPGとして鋭意開発中です。`,
    features: [
      '環状城塞王都ナギ：URP Forward+ で描き出されるゴシック石造建築、白大理石円形大広場と脈動する古の転送陣',
      'サンクチュアリ大陸図 ＆ ナイトメア・リフト：紅蓮の奈落（Tier I〜V）や各幕の楔・零のアビスへ挑むエンドゲーム構造',
      '本格リアルタイムARPG戦闘：基本・コア・防御（障壁/強化）・機動・マスタリー・奥義スキルと緊急回避ダッシュ',
      'ランタンの4灯火スタンス切替：「蒼の灯・黄の灯・白の灯・虚の灯」を瞬時に切り替え、戦況と敵属性に対応',
      '深いハクスラ育成要素：装備インベントリ＆ダメージバケット設計、スキルツリー、星詠みパラゴンボード、力の古文書＆秘術師ゼノスの化身刻印'
    ],
    gallery: [
      { src: 'assets/img/poc-hackslash/gameplay_hud.jpg', caption: '開発画面：環状城塞王都ナギ・古の転送陣広場とリアルタイムARPG HUD' },
      { src: 'assets/img/poc-hackslash/world_map.jpg', caption: 'サンクチュアリ大陸図：王都ナギ・紅蓮の奈落リフト（Tier I〜V）・各幕の楔' },
      { src: 'assets/img/poc-hackslash/wide_vista.jpg', caption: '広域視点（5段階カメラズーム）：白大理石円形大広場と転送ポータル' },
      { src: 'assets/img/poc-hackslash/hero_slash.jpg', caption: 'リアルタイム戦闘モーション：ブラッドナイトの大剣斬撃と石畳ディテール' },
      { src: 'assets/img/poc-hackslash/architecture.jpg', caption: 'ゴシック建築ディテール：URP Forward+ リアルタイム松明光源と石造彫刻' }
    ],
    links: []
  },
  blockdrop: {
    title: 'LampDrop：混沌迷宮の蒼き灯火',
    subtitle: 'LampDrop: Chaos Labyrinth ― 暗闇を切り裂く、蒼き刃と魔導ランタンの共鳴',
    category: '本格アーケードパズル × ダークファンタジー迷宮RPG',
    tag: 'Android 7.0+ / Google Play 公開中',
    platform: 'Android 7.0+ (Google Play 公開中)',
    price: '基本プレイ無料（買い切りプレミアムパス ¥600）',
    packageId: 'com.lampkeep.blockdrop1988',
    distribution: 'Google Play ストア公開中',
    specs: [
      { label: 'プラットフォーム', value: 'Android 7.0+（Bluetooth/USBゲームパッド対応）' },
      { label: '最新バージョン', value: 'v1.0.72 (Build 73)' },
      { label: '操作性', value: '上下2段の独立左右回転・NEXT ⇄ 2NDタップ入替・壁床キック・回転入れ' },
      { label: '難易度設計', value: '自動最適化『魔導炉（魔炎度 0.0–9.0）』＆ 全6章体験型チュートリアル道場' },
      { label: 'プレイフィールド', value: '90%透過ガラス 12×20 ワイド戦場（ランタン共鳴＆聖十字・大浄化）' },
      { label: 'カード＆戦闘', value: '全46枚フルアートカード（15大ボス＋20種モブ波状戦＋味方11）' },
      { label: 'エンドゲーム', value: 'EX深淵領域（LV60–99 / 4深度・5大深淵法則・Ω OMEGA称号）' },
      { label: '料金体系', value: 'LV0–30無料 / 買い切り¥600（LV31–60+・EX深淵・広告永久削除／LV30×30回でLV31+無料解放）' },
      { label: '対応言語', value: '全9言語（日・英・中・韓・仏・葡・泰・西・独）＆ 日英6本ボーカルMV' },
      { label: 'パッケージID', value: 'com.lampkeep.blockdrop1988' }
    ],
    description: `一列消せば、敵を両断。ブロックを積むたび、心拍数が跳ね上がる！
60fps本格アーケードパズルの操作感に、ダークファンタジー迷宮RPGカードバトルが完全融合した『LampDrop（ランプドロップ）』。
90%透過ガラスの12×20戦場で同色ランプを繋ぐ【ランタン共鳴】、装甲半減の【秘剣・回転入れ（Arcane Twist）】、ボス必殺詠唱を打ち砕く【テレグラフ破り】を駆使し、20種の迷宮モブ波状戦と15体の深淵守護者、さらにクリア後のEX深淵（LV60–99）を制覇せよ！
腕前に応じて自動最適化する『魔導炉（0.0–9.0）』、全6章体験型チュートリアル道場、日英6本ボーカルMV＆12シーンシアターまで完全収録。`,
    features: [
      '快適パズル革命：上下2段の独立左右回転・NEXT ⇄ 2NDタップ入替・誤爆防止ハードドロップ・壁床キック完全対応',
      '戦術カード戦闘：ランタン共鳴（5個連結属性魔法）・秘剣回転入れ（DEF半減）・ボス必殺テレグラフ破り（反撃＆回復）',
      '全46枚フルアートカード：20種前衛モブ波状戦・2倍HP＆15種固有登場演出ボス・進化ルーカス・歌姫ウタ手動聖歌・精霊クロ日英ボイス救援',
      'エンドゲーム『EX深淵（LV60–99）』：5層ごとに戦況が変わる5大深淵法則と覚醒ボスラッシュでΩ OMEGA称号に挑戦',
      '自動難易度『魔導炉（0.0–9.0）』＆ 全6章体験型道場：手動難易度選択不要で初心者から上級者まで最適な熱狂を提供',
      '日英6本ボーカルMV＆12シーンシアター・全15体ボス魔物図鑑（討伐時DEFEATED金箔印）・世界ランキング対応',
      '明朗課金設計：LV0–30＆CHAOS BURST＆デイリー無料。買い切りプレミアムパス（¥600）で全要素＆全広告永久削除（LV30到達30回でLV31+無料解放も対応）'
    ],
    gallery: [
      { src: 'assets/img/blockdrop/feature_graphic.png', caption: '公式グラフィック：LampDrop 混沌迷宮の蒼き灯火（Plan A 新アイコン）' },
      { src: 'assets/img/blockdrop/promo_01_battle.png', caption: '12×20透過盤面×迷宮RPGカードバトル（上下2段左右回転＆NEXT入替）' },
      { src: 'assets/img/blockdrop/promo_02_slash.png', caption: '4列【聖十字・破呪】× 必殺ブレイク × 秘剣回転入れ' },
      { src: 'assets/img/blockdrop/promo_03_bestiary.png', caption: '全46枚フルアートカード・15大ボス図鑑 ＆ 精霊クロ緊急救援' },
      { src: 'assets/img/blockdrop/promo_04_mv.png', caption: '日英6本ボーカル主題歌MV ＆ 12シーンBGMシアター' },
      { src: 'assets/img/blockdrop/promo_05_hybrid.png', caption: '多彩なゲームモード・EX深淵（LV60–99）＆ 物理ゲームパッド対応' }
    ],
    links: [
      { text: 'Google Play ストアで入手', url: 'https://play.google.com/store/apps/details?id=com.lampkeep.blockdrop1988', isExternal: true },
      { text: 'LampDrop 特設公式サイト', url: 'lampdrop/index.html', isExternal: false },
      { text: '公式PVを視聴 (YouTube)', url: 'https://www.youtube.com/watch?v=hOTzv1ojSjA', isExternal: true, isSecondary: true },
      { text: 'プライバシーポリシー', url: 'lampdrop-privacy.html', isExternal: false, isSecondary: true }
    ]
  },
  novelreader: {
    title: '源氏物語＆青空文庫AI朗読｜現代超訳・PDFも聴ける',
    subtitle: 'Genji & AI Novel PDF Reader (v1.9.3)',
    category: '『源氏物語』全54帖特別収録 × 4:1動く平安絵巻 × AI朗読ディレクター',
    tag: 'Android 8.0+ / Google Play 公開中 (v1.9.3)',
    platform: 'Android 8.0+ / Windows 10/11 (Web PWA)',
    price: '基本無料（広告非表示・AI翻訳・BG無制限プレミアム対応）',
    packageId: 'com.lampkeep.novel.aireader',
    distribution: 'Google Play ストア公開中',
    specs: [
      { label: 'プラットフォーム', value: 'Android 8.0+ / Windows PWA' },
      { label: '最新バージョン', value: 'v1.9.3' },
      { label: '特別収録', value: '紫式部『源氏物語』全54帖（100%オフライン・独自現代超訳・古典原文・10言語・8種の4:1平安絵巻）' },
      { label: '料金体系', value: '基本無料 / プレミアム買い切りアップグレード' },
      { label: '収録ボイス（クレジット）', value: 'VOICEVOX:四国めたん / VOICEVOX:ずんだもん / VOICEVOX:春日部つむぎ / VOICEVOX:雨晴はう / VOICEVOX:玄野武宏 / VOICEVOX:剣崎雌雄 / VOICEVOX:青山龍星 / VOICEVOX:もち子(cv 明日葉よもぎ) / VOICEVOX:小夜/SAYO ＆ 16+言語OS標準TTS' },
      { label: '収録・対応形式', value: '源氏物語 全54帖・青空文庫18,000作（136名作初期収録）・PDF / Word / TXT / Markdown / AI OCR' },
      { label: '超訳・多言語対応', value: '古典デフォルト現代語超訳（2段対訳）＆ 世界10言語UI（アラビア語RTL対応）・16+言語PDF朗読' },
      { label: 'バックグラウンド', value: '画面OFF連続再生 (FGS) ＆ 平安絵巻連動の大型ボタン「カーモード」・Bluetooth連携' },
      { label: '読書快適機能', value: 'v1.9.3 AI朗読ディレクター・4大テーマ（紙白/セピア/ダーク/OLED）・縦書き・環境音BGM・睡眠タイマー' },
      { label: 'パッケージID', value: 'com.lampkeep.novel.aireader' }
    ],
    description: `紫式部『源氏物語』全54帖を完全オフライン特別収録！独自の現代語超訳・古典原文（ふりがな／ローマ字）・世界10言語と、場面に応じて右から左へ流れる8種の4:1平安絵巻スクロールに対応。
さらに青空文庫の日本文学名作18,000作品（136名作初期収録）やお手持ちの16+言語PDF・Word・TXT・Markdown文書を、アプリ内蔵のVOICEVOX 9キャラクター（VOICEVOX:四国めたん / VOICEVOX:ずんだもん / VOICEVOX:春日部つむぎ / VOICEVOX:雨晴はう / VOICEVOX:玄野武宏 / VOICEVOX:剣崎雌雄 / VOICEVOX:青山龍星 / VOICEVOX:もち子(cv 明日葉よもぎ) / VOICEVOX:小夜/SAYO）とv1.9.3 AI朗読ディレクターでドラマCDのように聴ける次世代オーディオブックアプリです。アカウント登録不要・私的文書は端末内ローカル保存で安心。`,
    features: [
      '『源氏物語』全54帖を100%オフライン特別収録（APIキー不要）：独自現代語超訳・古典原文・10言語・1分音声ガイド・平安用語辞典',
      '8種の4:1超横長・平安絵巻スクロール：朗読画面＆大型カーモードの両方で場面展開に合わせて滑らかに右→左スクロール＆クロスフェード',
      'v1.9.3 AI朗読ディレクター：古典デフォルト超訳、ライブ調整ステータスカード、モデル変更時の即時再調整、ワンタップ再調整ボタンを搭載',
      'AI複数声優オート配役 ＆ VOICEVOX 9キャラ内蔵 × OS標準TTS：声色・ピッチ・話速・間合いを自在に調整',
      '青空文庫18,000作品検索 ＆ 136名作初期収録・16+言語PDF / Word / TXT / Markdown 端末ローカル朗読',
      '画面OFFバックグラウンド再生・大型ボタン「カーモード」・4大テーマ・縦書き・環境音BGM・睡眠タイマー搭載'
    ],
    gallery: [
      { src: 'assets/img/novelreader/feature_graphic.png', caption: '公式グラフィック：『源氏物語』全54帖特別収録 × 現代超訳 × 4:1動く平安絵巻' },
      { src: 'assets/img/novelreader/promo_genji_01.webp', caption: '① 『源氏物語』全54帖スペシャル ＆ ライブAI朗読調整カード' },
      { src: 'assets/img/novelreader/promo_genji_02.webp', caption: '② 8種の4:1平安絵巻スクロール ＆ 大型カーモード連動' },
      { src: 'assets/img/novelreader/promo_genji_03.webp', caption: '③ 現代語超訳・古典原文（ルビ／ローマ字）・世界10言語切替' },
      { src: 'assets/img/novelreader/promo_01.png', caption: '④ 複数声優オート配役：ナレーションとセリフを自動判別し声分け朗読' },
      { src: 'assets/img/novelreader/promo_03.png', caption: '⑤ VOICEVOX 9キャラ完全内包：キャラ別の声・ピッチ・話速を自在調整' },
      { src: 'assets/img/novelreader/promo_06.png', caption: '⑥ 16+言語 PDF/Word/TXT/MD流し込み＆AI OCR：手持ち資料をオーディオブック化' },
      { src: 'assets/img/novelreader/promo_07.png', caption: '⑦ 4大読書テーマ・縦書き・環境音BGMミキサー・おやすみタイマー' }
    ],
    links: [
      { text: 'Google Play ストアで入手', url: 'https://play.google.com/store/apps/details?id=com.lampkeep.novel.aireader', isExternal: true },
      { text: '源氏物語＆青空文庫AI朗読 特設公式サイト', url: 'novel-ai-reader/index.html', isExternal: false },
      { text: '源氏物語ショート動画 (YouTube Shorts)', url: 'https://www.youtube.com/shorts/bz6TLxuQYRQ', isExternal: true, isSecondary: true },
      { text: '公式PVを視聴 (YouTube)', url: 'https://www.youtube.com/watch?v=zmSuljL07sI', isExternal: true, isSecondary: true },
      { text: '使い方解説ガイド動画 (YouTube)', url: 'https://www.youtube.com/watch?v=WAGbbI9jg_A', isExternal: true, isSecondary: true },
      { text: '公式取扱説明書 (PDF 10P)', url: 'novel-ai-reader/小説AI朗読_全機能取扱説明書_完全マニュアル.pdf', isExternal: false, isSecondary: true },
      { text: 'プライバシーポリシー', url: 'novel-ai-reader/privacy.html', isExternal: false, isSecondary: true }
    ]
  },
  papaparking: {
    title: 'パパの駐車道場｜バック・縦列駐車シミュレーター',
    subtitle: "Papa's Parking Dojo (v1.1.0)",
    category: '駐車練習シミュレーター × 7表情パパコーチ',
    tag: 'Android 8.0+ / クローズドテスト配信中 (v1.1.0)',
    platform: 'Android 8.0+',
    price: '基本無料 / 免許皆伝プレミアムパス ¥480（1回限り買い切り）',
    packageId: 'com.lampkeep.parkingdojo',
    distribution: 'Google Play クローズドテスト配信中',
    specs: [
      { label: 'プラットフォーム', value: 'Android 8.0+ (API 26+)' },
      { label: '最新バージョン', value: 'v1.1.0' },
      { label: '収録ステージ', value: '全8ステージ（無料5コース＋EX3コース：立体P・コインP・雨の夜）' },
      { label: '車種サイズ / 愛車', value: '3車種サイズ（軽・普通・大型ミニバンEX）＆ 全5種の愛車スキン（ゴールド免許号含む）' },
      { label: '学習機能', value: 'リアルタイムタイヤ軌道予測・外輪差ガイド・自動お手本デモ・1手戻す・全10種の「パパの虎の巻」' },
      { label: '料金体系', value: '基本無料（運転中広告なし） / 買い切りプレミアムパス ¥480（全広告非表示＆EX全解放）' },
      { label: 'パッケージID', value: 'com.lampkeep.parkingdojo' }
    ],
    description: `「バック駐車ってハンドルをどっちに切るの？」「縦列駐車や立体駐車場が怖い…」を笑顔で克服する2D駐車練習シミュレーター。
リアルタイムのタイヤ軌道予測と外輪差ガイド、軽・普通・大型ミニバン（EX）の3車種サイズ切替、自動お手本デモ、1手戻す機能、7表情パパコーチの実況ツッコミ＆全10種の「パパの虎の巻」図鑑を収録。アカウント登録不要・オフライン練習OKです。`,
    features: [
      '全8ステージ収録（無料5＋EX3）：方向変換（左・右）・縦列駐車・コンビニ・実家の狭い車庫から、立体駐車場・コインP・雨の夜まで',
      'リアルタイム軌道予測＆外輪差ガイド：後輪の軌跡とフロントの膨らみを目で見て直感的に理解',
      '3車種サイズ＆全5種の愛車スキン：軽自動車・普通車・大型ミニバン（EX）、限定「ゴールド免許号」まで収録',
      '全10種の「パパの虎の巻」＆自動お手本デモ：駐車の4大鉄則・黄金45度・切り返し4大公式をいつでも復習可能',
      '基本無料＆1回限り買い切りプレミアムパス（¥480）：運転中の広告表示なし。買い切りで全広告非表示＆EX全解放'
    ],
    gallery: [
      { src: 'assets/img/papa-parking-dojo/feature_graphic.png', caption: '公式キービジュアル：パパの駐車道場（全8ステージ・3車種サイズ）' },
      { src: 'assets/img/papa-parking-dojo/screen_01_title.png', caption: '① タイトル＆全8ステージ・3車種サイズ選択' },
      { src: 'assets/img/papa-parking-dojo/screen_02_back_parking.png', caption: '② バック駐車：リアルタイムタイヤ軌道予測＆目印ピン' },
      { src: 'assets/img/papa-parking-dojo/screen_03_parallel_parking.png', caption: '③ 縦列駐車：黄金45度＆ドアミラー目印ガイド' },
      { src: 'assets/img/papa-parking-dojo/screen_04_papa_coach.png', caption: '④ 雨の夜EX＆7表情パパコーチの愛情ツッコミ' },
      { src: 'assets/img/papa-parking-dojo/screen_05_techniques.png', caption: '⑤ 全10種の「パパの虎の巻（駐車テク図鑑）」' },
      { src: 'assets/img/papa-parking-dojo/screen_06_result_skins.png', caption: '⑥ 免許証風リザルト＆限定「ゴールド免許号」含む全5種愛車' }
    ],
    links: [
      { text: 'Google Play ストアで入手', url: 'https://play.google.com/store/apps/details?id=com.lampkeep.parkingdojo', isExternal: true },
      { text: 'パパの駐車道場 特設ページ', url: 'papa-parking-dojo/index.html', isExternal: false },
      { text: '公式YouTube (@StudioLampkeep)', url: 'https://www.youtube.com/@StudioLampkeep', isExternal: true, isSecondary: true },
      { text: 'プライバシーポリシー', url: 'papa-parking-dojo-privacy.html', isExternal: false, isSecondary: true }
    ]
  }
};

// Global State
let currentModalApp = null;
let currentModalGalleryIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
  // 1. Creative Motion: Canvas Particles
  new LanternParticleEngine('lantern-canvas');

  // 2. Creative Motion: Mouse-tracking Glow & 3D Tilt
  initCardTiltAndGlow();

  // 3. UI/UX: Navbar & Mobile Drawer
  initNavbar();

  // 4. UI/UX: Works Filter
  initFilter();

  // 5. UI/UX: Card Thumbnails Switcher
  initThumbnailSwitching();

  // 6. UI/UX: Rich Modal Lightbox
  initModals();

  // 7. UI/UX: Copy Buttons
  initCopyButtons();

  // 8. UI/UX: Bottom Bar Scroll Spy
  initScrollSpy();
});

/* ==========================================================================
   1. Canvas Lantern Particle Engine (60fps, Zero-Dep, Responsive)
   ========================================================================== */
class LanternParticleEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d', { alpha: true });
    
    this.particles = [];
    this.mouse = { x: -1000, y: -1000, radius: 120 };
    this.isRunning = false;
    this.animationFrameId = null;

    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.isMobile = window.innerWidth <= 768;
    this.particleCount = this.isMobile ? 26 : 56;

    this.init();
  }

  init() {
    this.resize();
    this.createParticles();
    this.bindEvents();
    this.start();
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.ctx.scale(this.dpr, this.dpr);
  }

  createParticles() {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push(this.spawnParticle(true));
    }
  }

  spawnParticle(randomY = false) {
    const isGold = Math.random() < 0.18; // 18%は真鍮ゴールド
    return {
      x: Math.random() * this.width,
      y: randomY ? Math.random() * this.height : this.height + 20,
      radius: Math.random() * (isGold ? 1.6 : 2.4) + 0.8,
      speedY: Math.random() * 0.45 + 0.22,
      swaySpeed: Math.random() * 0.02 + 0.008,
      swayDistance: Math.random() * 1.6 + 0.6,
      swayOffset: Math.random() * Math.PI * 2,
      baseAlpha: Math.random() * 0.45 + 0.35,
      pulseSpeed: Math.random() * 0.028 + 0.015,
      pulseOffset: Math.random() * Math.PI * 2,
      color: isGold ? { r: 212, g: 175, b: 55 } : { r: 0, g: 240, b: 255 }
    };
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.isMobile = window.innerWidth <= 768;
      this.particleCount = this.isMobile ? 26 : 56;
      this.resize();
    }, { passive: true });

    window.addEventListener('pointermove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
    }, { passive: true });

    window.addEventListener('pointerleave', () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.start();
        } else {
          this.stop();
        }
      });
    }, { threshold: 0.05 });
    observer.observe(this.canvas);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.stop();
      } else {
        this.start();
      }
    });
  }

  update() {
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      p.y -= p.speedY;
      p.swayOffset += p.swaySpeed;
      p.pulseOffset += p.pulseSpeed;

      p.x += Math.sin(p.swayOffset) * p.swayDistance * 0.3;

      const dx = p.x - this.mouse.x;
      const dy = p.y - this.mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < this.mouse.radius) {
        const force = (1 - dist / this.mouse.radius) * 1.5;
        p.x += (dx / dist) * force;
        p.y += (dy / dist) * force * 0.5;
      }

      if (p.y < -20 || p.x < -20 || p.x > this.width + 20) {
        this.particles[i] = this.spawnParticle(false);
      }
    }
  }

  draw() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (const p of this.particles) {
      const pulseAlpha = Math.max(0.12, p.baseAlpha + Math.sin(p.pulseOffset) * 0.25);
      const { r, g, b } = p.color;

      const grad = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.6);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${pulseAlpha})`);
      grad.addColorStop(0.35, `rgba(${r}, ${g}, ${b}, ${pulseAlpha * 0.45})`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

      this.ctx.fillStyle = grad;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius * 3.6, 0, Math.PI * 2);
      this.ctx.fill();

      // White Hot Core
      this.ctx.fillStyle = `rgba(255, 255, 255, ${pulseAlpha * 0.85})`;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius * 0.6, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  loop() {
    if (!this.isRunning) return;
    this.update();
    this.draw();
    this.animationFrameId = requestAnimationFrame(() => this.loop());
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.loop();
  }

  stop() {
    this.isRunning = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }
}

/* ==========================================================================
   2. Mouse-tracking Glow & 3D Tilt
   ========================================================================== */
function initCardTiltAndGlow() {
  if (window.matchMedia('(hover: none)').matches) return;

  const cards = document.querySelectorAll('.work-card');

  cards.forEach(card => {
    let bounds = card.getBoundingClientRect();
    let rAFId = null;

    const onPointerMove = (e) => {
      if (rAFId) return;
      rAFId = requestAnimationFrame(() => {
        bounds = card.getBoundingClientRect();
        const x = e.clientX - bounds.left;
        const y = e.clientY - bounds.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);

        const centerX = bounds.width / 2;
        const centerY = bounds.height / 2;
        const rotateX = ((y - centerY) / centerY) * -3.2;
        const rotateY = ((x - centerX) / centerX) * 3.2;

        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
        rAFId = null;
      });
    };

    const onPointerLeave = () => {
      if (rAFId) cancelAnimationFrame(rAFId);
      rAFId = null;
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    };

    card.addEventListener('pointermove', onPointerMove, { passive: true });
    card.addEventListener('pointerleave', onPointerLeave, { passive: true });
  });
}

/* ==========================================================================
   3. Navbar & Mobile Drawer
   ========================================================================== */
function initNavbar() {
  const header = document.querySelector('.site-header');
  const toggleBtn = document.querySelector('.mobile-menu-toggle');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      header.classList.toggle('mobile-open');
    });

    document.querySelectorAll('.nav-link, .nav-btn').forEach(link => {
      link.addEventListener('click', () => {
        header.classList.remove('mobile-open');
      });
    });
  }
}

/* ==========================================================================
   4. Category Filter
   ========================================================================== */
function initFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.work-card');
  const groupLabels = document.querySelectorAll('.works-group-label');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const categories = (card.getAttribute('data-category') || '').split(/\s+/);
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'grid';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });

      groupLabels.forEach(label => {
        const group = label.getAttribute('data-group');
        const hasVisible = Array.from(cards).some(card => {
          const cats = (card.getAttribute('data-category') || '').split(/\s+/);
          return cats.includes(group) && (filter === 'all' || cats.includes(filter));
        });
        label.style.display = hasVisible ? 'flex' : 'none';
      });
    });
  });
}

/* ==========================================================================
   5. Card Thumbnails Image Switcher
   ========================================================================== */
function initThumbnailSwitching() {
  document.querySelectorAll('.work-visual-thumbs').forEach(thumbContainer => {
    const parentVisual = thumbContainer.closest('.work-visual');
    const mainImg = parentVisual.querySelector('.work-visual-main');

    thumbContainer.querySelectorAll('img').forEach(thumb => {
      thumb.addEventListener('click', (e) => {
        e.stopPropagation();
        const newSrc = thumb.getAttribute('data-src') || thumb.getAttribute('src');
        
        mainImg.style.opacity = '0.5';
        setTimeout(() => {
          mainImg.src = newSrc;
          mainImg.style.opacity = '1';
        }, 120);

        thumbContainer.querySelectorAll('img').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
      });
    });
  });
}

/* ==========================================================================
   6. Rich Modal Lightbox & Navigation
   ========================================================================== */
function initModals() {
  const modalBackdrop = document.getElementById('details-modal');
  if (!modalBackdrop) return;

  const closeBtn = modalBackdrop.querySelector('.modal-close-btn');

  // Open modal
  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const appId = btn.getAttribute('data-open-modal');
      openModal(appId);
    });
  });

  const closeModal = () => {
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  closeBtn.addEventListener('click', closeModal);

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeModal();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!modalBackdrop.classList.contains('open')) return;

    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      stepModalGallery(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      stepModalGallery(-1);
    }
  });
}

function openModal(appId) {
  currentModalApp = appId;
  currentModalGalleryIndex = 0;
  renderModalContent(appId);
  const modalBackdrop = document.getElementById('details-modal');
  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function stepModalGallery(direction) {
  if (!currentModalApp) return;
  const data = APP_DATA[currentModalApp];
  if (!data) return;

  currentModalGalleryIndex = (currentModalGalleryIndex + direction + data.gallery.length) % data.gallery.length;
  updateModalGalleryView(data.gallery[currentModalGalleryIndex]);
}

function updateModalGalleryView(item) {
  const mainImg = document.getElementById('modal-main-image');
  const captionEl = document.getElementById('modal-image-caption');
  if (mainImg) {
    mainImg.style.opacity = '0.4';
    setTimeout(() => {
      mainImg.src = item.src;
      mainImg.style.opacity = '1';
    }, 100);
  }
  if (captionEl) captionEl.textContent = item.caption;

  document.querySelectorAll('.modal-gallery-thumbs img').forEach((el, idx) => {
    if (idx === currentModalGalleryIndex) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
}

function renderModalContent(appId) {
  const data = APP_DATA[appId];
  if (!data) return;

  const container = document.getElementById('modal-content-area');
  
  let thumbsHtml = '';
  data.gallery.forEach((item, index) => {
    thumbsHtml += `
      <img src="${item.src}" alt="${item.caption}" class="${index === 0 ? 'active' : ''}" onclick="selectModalGalleryIndex(${index})" />
    `;
  });

  let featuresHtml = '';
  data.features.forEach(feat => {
    featuresHtml += `<li><span style="color:var(--lamp-cyan-core); font-weight:bold; margin-right:8px;">✦</span> ${feat}</li>`;
  });

  let specsHtml = '';
  data.specs.forEach(spec => {
    specsHtml += `
      <div class="spec-card">
        <div class="spec-card-label">${spec.label}</div>
        <div class="spec-card-value">${spec.value}</div>
      </div>
    `;
  });

  let linksHtml = '';
  data.links.forEach(link => {
    const btnClass = link.isSecondary ? 'btn-card-action btn-card-secondary' : 'btn-card-action btn-card-primary';
    linksHtml += `
      <a href="${link.url}" class="${btnClass}" ${link.isExternal ? 'target="_blank" rel="noopener"' : ''}>
        ${link.text} ↗
      </a>
    `;
  });

  container.innerHTML = `
    <div class="modal-gallery">
      <div class="modal-gallery-viewport">
        <button class="gallery-nav-btn prev" aria-label="Previous" onclick="stepModalGallery(-1)">❮</button>
        <img id="modal-main-image" src="${data.gallery[0].src}" alt="${data.gallery[0].caption}" class="modal-gallery-main" />
        <button class="gallery-nav-btn next" aria-label="Next" onclick="stepModalGallery(1)">❯</button>
      </div>
      <p id="modal-image-caption" style="text-align:center; font-size:0.88rem; color:var(--text-silver); margin-top:10px;">${data.gallery[0].caption}</p>
      <div class="modal-gallery-thumbs">
        ${thumbsHtml}
      </div>
    </div>

    <div class="work-category" style="margin-top:18px;">${data.category}</div>
    <h2 style="font-family:var(--font-serif-gothic); font-size:1.9rem; font-weight:700; margin-bottom:6px; color:#fff;">${data.title}</h2>
    <p style="font-family:var(--font-heading-mincho); color:var(--lamp-cyan-core); font-size:1rem; margin-bottom:22px; font-weight:500;">${data.subtitle}</p>

    <div style="font-size:0.96rem; line-height:1.8; color:var(--text-silver); margin-bottom:28px; white-space:pre-line;">${data.description}</div>

    <h4 style="font-family:var(--font-heading-mincho); font-size:1.15rem; margin-bottom:14px; color:#fff;">主な特徴・システム</h4>
    <ul style="list-style:none; display:flex; flex-direction:column; gap:10px; margin-bottom:30px; font-size:0.92rem; color:var(--text-pure);">
      ${featuresHtml}
    </ul>

    <h4 style="font-family:var(--font-heading-mincho); font-size:1.15rem; margin-bottom:14px; color:#fff;">仕様・スペック</h4>
    <div class="modal-specs-grid">
      ${specsHtml}
    </div>

    <div style="display:flex; gap:14px; flex-wrap:wrap; margin-top:32px; padding-top:20px; border-top:1px solid rgba(255,255,255,0.08);">
      ${linksHtml}
    </div>
  `;
}

window.selectModalGalleryIndex = function(index) {
  if (!currentModalApp) return;
  const data = APP_DATA[currentModalApp];
  if (!data || !data.gallery[index]) return;

  currentModalGalleryIndex = index;
  updateModalGalleryView(data.gallery[index]);
};

window.stepModalGallery = stepModalGallery;

/* ==========================================================================
   7. Copy Email & Toast Feedback
   ========================================================================== */
function initCopyButtons() {
  document.querySelectorAll('[data-copy-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy-target');
      navigator.clipboard.writeText(text).then(() => {
        const originalText = btn.textContent;
        btn.textContent = 'コピーしました！ ✓';
        btn.style.background = 'var(--lamp-cyan-core)';
        btn.style.color = '#030509';
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.style.color = '';
        }, 2200);
      });
    });
  });
}

/* ==========================================================================
   8. Mobile Bottom Bar ScrollSpy
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const bottomItems = document.querySelectorAll('.mobile-bottom-item');
  if (!bottomItems.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        bottomItems.forEach(item => {
          if (item.getAttribute('href') === `#${id}`) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));
}
