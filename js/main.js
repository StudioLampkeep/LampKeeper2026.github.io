/**
 * Studio LampKeep Official Website Scripts v3.0
 * High-Performance Particle Engine, Lite YouTube Facades, & Rich Modal Lightbox
 */

const APP_DATA = {
  taskbarsmartclock: {
    title: 'Taskbar Smart Clock｜Windows 11/10 タスクバー時計オーバーレイ',
    subtitle: 'Taskbar Smart Clock v1.0.1（7日間無料試用 / 買い切り ¥120 · Microsoft Store 公開中）',
    category: '全28種ウォッチフェイス × GPU VRAM監視 × 鳩時計＆からくり時計',
    specs: [
      { label: '最新バージョン / 対応OS', value: 'v1.0.1 / Windows 11・Windows 10 (64-bit)' },
      { label: '料金・配布ストア', value: '7日間 全機能無料試用 → 一回購入（買い切り ¥120 / $0.99・サブスクなし / Microsoft Store ID: 9P5S5MQSX4DQ）' },
      { label: '収録ウォッチフェイス', value: '全28種（7カテゴリ：シンプル4・年月日/和暦/カレンダー6・タクティカル計器6・鳩＆からくり4・計測/世界時計2・アナログ/レトロ6）' },
      { label: 'システム＆VRAM監視', value: 'CPU / RAM / GPU 専用 VRAM（NVIDIA / AMD / Intel・PDH取得・管理者権限不要）/ 通信速度 / バッテリー' },
      { label: 'タスクバー＆表示対応', value: '下・上・左縦・右縦タスクバー・背景色自動ブレンド・マルチモニター・PerMonitorV2高DPI・フルスクリーン自動非表示' },
      { label: 'プライバシー＆安心設計', value: '広告ゼロ・トラッキングゼロ・外部送信ゼロ・UAC管理者権限不要・100%ローカル完結' }
    ],
    description: `Windows 11 / Windows 10 のタスクバー標準時計にそのままオーバーラップして、お好みのウォッチフェイスを表示する軽量常駐デスクトップアプリです。
シンプルな時刻・秒表示・西暦／和暦（令和）・日めくりカレンダーから、円形ゲージ付きタクティカル計器、管理者権限不要のリアルタイム GPU VRAM / CPU / RAM モニター、11都市対応の世界時計、小鳩が飛び出す「鳩時計」、観音扉と歯車が動く「からくり時計・24時間天体儀」まで、全28種をライブサムネイル付きギャラリーからワンクリックで切り替えられます。
最初の一週間（7日間）はすべての機能を無料でお試しいただけ、継続利用時も買い切り ¥120（$0.99）で安心です。`,
    features: [
      '全28種（7カテゴリ）のウォッチフェイスをライブサムネイル付き設定ギャラリー＆リアルタイム拡大プレビューからワンクリック切替',
      '管理者権限・外部ツール不要のリアルタイム GPU VRAM 監視（% / GB）：NVIDIA / AMD / Intel 対応で生成AI・3Dゲーム中も安心',
      '鳩時計＆からくり時計の本格アニメーション（毎正時・毎時30分・毎分デモ・手動テスト・任意の時報サウンドは既定OFF）',
      'タスクバー周辺の背景色を自動サンプリングしてダーク／ライト／アクセントカラーに自然にブレンド（縦・横・マルチモニター・高DPI対応）',
      '左クリックで Windows 標準の通知センター＆カレンダーを起動（クリック透過切替可）、フルスクリーン自動非表示、詳細ホバーツールチップ',
      'v1.0.1 で Studio LampKeep 公式起動ロゴスプラッシュを搭載（クリックで即スキップ・設定でOFF可）・広告＆外部送信ゼロ'
    ],
    gallery: [
      { src: 'assets/img/optimized/taskbar-smart-clock/feature_graphic.webp', thumb: 'assets/img/optimized/taskbar-smart-clock/feature_graphic_thumb.webp', caption: '公式キービジュアル：Taskbar Smart Clock（全28種・GPU VRAM監視・鳩＆からくり時計）' },
      { src: 'assets/img/optimized/taskbar-smart-clock/screen_01_all28.webp', thumb: 'assets/img/optimized/taskbar-smart-clock/screen_01_all28_thumb.webp', caption: '① 全28種（7カテゴリ）ウォッチフェイス一覧' },
      { src: 'assets/img/optimized/taskbar-smart-clock/screen_06_real_taskbar.webp', thumb: 'assets/img/optimized/taskbar-smart-clock/screen_06_real_taskbar_thumb.webp', caption: '② Windows 11 左縦タスクバー実機装着例（日めくりカレンダー）' },
      { src: 'assets/img/optimized/taskbar-smart-clock/screen_02_cuckoo_karakuri.webp', thumb: 'assets/img/optimized/taskbar-smart-clock/screen_02_cuckoo_karakuri_thumb.webp', caption: '③ 鳩時計・からくり時計（通常表示 vs アニメーション演出時）' },
      { src: 'assets/img/optimized/taskbar-smart-clock/screen_03_tactical_vram.webp', thumb: 'assets/img/optimized/taskbar-smart-clock/screen_03_tactical_vram_thumb.webp', caption: '④ タクティカル計器・GPU VRAM リアルタイムモニター・世界時計' },
      { src: 'assets/img/optimized/taskbar-smart-clock/screen_04_simple_date_retro.webp', thumb: 'assets/img/optimized/taskbar-smart-clock/screen_04_simple_date_retro_thumb.webp', caption: '⑤ シンプル・年月日・和暦（令和）・アナログ・7セグ液晶' },
      { src: 'assets/img/optimized/taskbar-smart-clock/screen_05_taskbar_fit.webp', thumb: 'assets/img/optimized/taskbar-smart-clock/screen_05_taskbar_fit_thumb.webp', caption: '⑥ 縦・横タスクバー・ライトテーマ自動適応＆ホバーツールチップ' },
      { src: 'assets/img/optimized/taskbar-smart-clock/screen_07_settings_gallery.webp', thumb: 'assets/img/optimized/taskbar-smart-clock/screen_07_settings_gallery_thumb.webp', caption: '⑦ ライブ設定ギャラリー＆ Studio LampKeep 公式起動スプラッシュ' }
    ],
    links: [
      { text: 'Microsoft Store で入手 (7日間無料試用)', url: 'https://apps.microsoft.com/detail/9P5S5MQSX4DQ', isExternal: true },
      { text: 'Taskbar Smart Clock 特設公式サイト', url: 'taskbar-smart-clock/index.html', isExternal: false },
      { text: '公式24秒ショート動画を視聴 (YouTube)', url: 'https://www.youtube.com/shorts/ycLk16GjI_o', isExternal: true, isSecondary: true },
      { text: 'Taskbar Smart Clock 再生リスト (YouTube)', url: 'https://www.youtube.com/playlist?list=PLR0M4sX2K2U8', isExternal: true, isSecondary: true },
      { text: 'プライバシーポリシー・利用規約', url: 'taskbar-smart-clock-privacy.html', isExternal: false, isSecondary: true }
    ]
  },

  lampvoice: {
    title: 'LampVoice｜100%ローカルAI音声入力',
    subtitle: 'LampVoice v2.5.0 (2026/12/31まで無制限 → 2027年〜体験版 週50回 / LampVoice Pro 買い切り ¥1,980 · Windows 11/10)',
    category: '期間限定アーリーアクセス・100%ローカルAI音声入力 × Faster-Whisper GPU × 内蔵ローカルLLM',
    specs: [
      { label: '最新バージョン / 対応OS', value: 'v2.5.0 / Windows 11・Windows 10 (64-bit)' },
      { label: '提供形態・エディション', value: '無料／体験版（Microsoft Store 公開中 · 〜2026/12/31 無制限 → 2027/1/1〜 週50回・Store ID: 9PGCH9P5Q8Z0） / 買い切り版 LampVoice Pro（¥1,980・回数無制限・Store ID: 9PD4P5TJWDNK）' },
      { label: 'ローカルAIエンジン', value: 'Faster-Whisper GPU ＋ 内蔵ローカルLLM (Qwen3-4B 等 / llama.cpp) 標準内包' },
      { label: 'GPU / CPU対応', value: 'NVIDIA CUDA (RTX)・AMD Radeon / Intel Arc (Vulkan)・CPU 自動最適化＆待機時VRAM 0MB' },
      { label: '主要ショートカット', value: 'Right Alt (音声入力) / Right Alt+Q (AI質問・解析) / Right Alt+Space (音声編集) / Right Alt+T (翻訳) / Right Alt+G (Web検索) / Ctrl+K (横断検索)' },
      { label: 'プライバシー＆配布', value: '音声送信ゼロ (127.0.0.1完結・シークレット遮断) / Microsoft Store 公式 MSIX 公開中 (Store ID: 9PGCH9P5Q8Z0 · SmartScreen 警告なし・Store 自動アップデート)' }
    ],
    description: `毎日の入力作業と思考を支える、PC内完結のWindows向けローカルAI音声入力ユーティリティです。現バージョン（v2.5.0）は 2026年12月31日までアカウント登録・課金不要で全機能・回数無制限でお試しいただけ、2027年1月1日以降は体験版（週50回・毎週月曜0時リセット）へ自動移行します。回数制限なく継続利用したい方向けに、買い切り有料版『LampVoice Pro』（¥1,980・サブスクなし・Microsoft Store ID: 9PD4P5TJWDNK・設定＆履歴の自動引き継ぎ対応）もご用意しています。
Faster-Whisper GPU と内蔵ローカルLLM（Qwen3-4B 等）を標準内包し、言い淀み・言い直し補正、AI 質問・解析 専用ダイアログ（Right Alt + Q）、音声編集コマンド（Right Alt + Space）、リアルタイム翻訳（Right Alt + T）、音声Web検索（Right Alt + G）＆ Ctrl+K 横断検索まで PC 内で完結。
v2.5.0 ではトレイ常駐中のショートカット無反応バグを根治（Raw Input 状態残留修正＋3分ごとの待機時フック＆Raw Input定期リフレッシュ＋設定保存時リフレッシュ）しました。`,
    features: [
      '【v2.5.0 根治】トレイ常駐中のショートカット無反応を解消：Raw Input 状態残留の修正に加え、待機時 3 分ごとの定期リフレッシュ＆設定保存時リフレッシュで長時間常駐も安定動作',
      '2026/12/31まで全機能・回数無制限 → 2027/1/1以降は体験版（週50回・月曜0時リセット）：上限到達後も履歴・辞書・スニペット・設定閲覧およびアップデート確認が継続可能',
      '買い切り有料版『LampVoice Pro』（¥1,980・回数無制限・サブスクなし）：Microsoft Store（9PD4P5TJWDNK）独立パッケージで初回起動時に設定・履歴を自動引き継ぎ',
      'AI 質問・解析 専用ダイアログ (Right Alt + Q)：選択中のコードや文章をローカルLLM（Qwen3-4B）で即時解析し、Markdown／コード表示・追加質問・ワンクリックで元のアプリへ挿入',
      '日本語音声認識＆ローカルAI整形の高精度処理：WASAPI 優先・CUDA float16・音韻誤認識修正・数字スペース最適化・文脈混入防止＆待機時VRAM 0MB自動スリープ',
      '3層バイナリ保護＆Microsoft Store 公式 MSIX 公開中（9PGCH9P5Q8Z0 / 買い切り Pro 9PD4P5TJWDNK）：Microsoft 公式署名・SmartScreen 警告なし・Microsoft Store 自動アップデート対応'
    ],
    gallery: [
      { src: 'assets/img/optimized/lampvoice/feature_graphic.webp', thumb: 'assets/img/optimized/lampvoice/feature_graphic_thumb.webp', caption: '公式キービジュアル：LampVoice v2.5.0（2026/12/31まで無制限 / Pro買い切り ¥1,980）' },
      { src: 'assets/img/optimized/lampvoice/screen_02_ai_ask_dialog.webp', thumb: 'assets/img/optimized/lampvoice/screen_02_ai_ask_dialog_thumb.webp', caption: '① AI 質問・解析 専用ダイアログ（Right Alt + Q・VS Code選択コードのローカル解析＆元のアプリへ挿入）' },
      { src: 'assets/img/optimized/lampvoice/screen_01_home.webp', thumb: 'assets/img/optimized/lampvoice/screen_01_home_thumb.webp', caption: '② ホームダッシュボード：入力統計・Right Alt + Q 含むクイックショートカット・90日アクティビティ' },
      { src: 'assets/img/optimized/lampvoice/screen_03_ai_playground.webp', thumb: 'assets/img/optimized/lampvoice/screen_03_ai_playground_thumb.webp', caption: '③ ライブ AI プレイグラウンド＆ローカルモデル管理（Whisper large-v3-turbo ＋ Qwen3-4B AI質問・解析）' },
      { src: 'assets/img/optimized/lampvoice/screen_04_global_search.webp', thumb: 'assets/img/optimized/lampvoice/screen_04_global_search_thumb.webp', caption: '④ Ctrl+K 横断検索パレット：AI質問履歴・音声入力履歴・個人辞書・Web検索を一瞬で横断' },
      { src: 'assets/img/optimized/lampvoice/screen_05_settings_store.webp', thumb: 'assets/img/optimized/lampvoice/screen_05_settings_store_thumb.webp', caption: '⑤ 設定：期間限定アーリーアクセス＆Microsoft Store 管理（Store ID: 9PGCH9P5Q8Z0 / Pro 9PD4P5TJWDNK）' }
    ],
    links: [
      { text: 'Microsoft Store で無料入手 (v2.5.0)', url: 'https://apps.microsoft.com/detail/9PGCH9P5Q8Z0', isExternal: true },
      { text: 'LampVoice 特設公式サイト（エディション比較・機能詳細）', url: 'lampvoice/index.html', isExternal: false },
      { text: '公式PV (44秒) を視聴 (YouTube)', url: 'https://www.youtube.com/watch?v=g_JrTTCUU2o', isExternal: true, isSecondary: true },
      { text: 'English Official PV (44s) (YouTube)', url: 'https://www.youtube.com/watch?v=NcwFhNb160g', isExternal: true, isSecondary: true },
      { text: '日本語30秒ショートを視聴 (YouTube)', url: 'https://www.youtube.com/shorts/DXWtavFuiDM', isExternal: true, isSecondary: true },
      { text: 'English 30s Short (YouTube)', url: 'https://www.youtube.com/shorts/wYc5bQrJb14', isExternal: true, isSecondary: true },
      { text: 'Microsoft Store 製品ページ (9PGCH9P5Q8Z0)', url: 'https://apps.microsoft.com/detail/9PGCH9P5Q8Z0', isExternal: true, isSecondary: true },
      { text: 'プライバシーポリシー・利用規約', url: 'lampvoice-privacy.html', isExternal: false, isSecondary: true }
    ]
  },

  blockdrop: {
    title: 'LampDrop：混沌迷宮の蒼き灯火',
    subtitle: 'LampDrop: Chaos Labyrinth ― 暗闇を切り裂く、蒼き刃と魔導ランタンの共鳴',
    category: '本格アーケードパズル × ダークファンタジー迷宮RPG',
    specs: [
      { label: '対応環境', value: 'Android（Google Play 公開中 / ゲームパッド対応）' },
      { label: '操作性', value: '左右独立回転・NEXT ⇄ 2NDタップ入替・壁際回転入れ対応' },
      { label: '難易度設計', value: '自動最適化『魔導炉』＆ 全6章の体験型道場' },
      { label: '盤面・戦闘', value: '透過ガラス12×20戦場（ランタン共鳴＆聖十字・大浄化）' },
      { label: '収録カード', value: '全46枚フルアートカード（15大ボス＋20種モブ＋味方11）' },
      { label: 'エンドゲーム', value: 'EX深淵領域（LV60–99 / 5大深淵法則・Ω OMEGA称号）' },
      { label: '料金', value: '基本無料 / 買い切りプレミアムパス ¥600（全要素＆広告非表示）' },
      { label: '対応言語・映像', value: '全9言語対応 ＆ 日英6本ボーカル主題歌MV収録' }
    ],
    description: `一列消せば、敵を両断。ブロックを積むたび、心拍数が跳ね上がる！
滑らかでキレのある本格アーケードパズルの操作感に、ダークファンタジー迷宮RPGカードバトルが完全融合した『LampDrop（ランプドロップ）』。
透き通るガラスの12×20戦場で同色ランプを繋ぐ【ランタン共鳴】、装甲を貫く【秘剣・回転入れ】、ボス必殺詠唱を打ち砕く【テレグラフ破り】を駆使し、20種の迷宮モブ波状戦と15体の深淵守護者、さらにクリア後のEX深淵（LV60–99）を制覇せよ！
腕前に応じて自動最適化する『魔導炉』、全6章の体験型道場、日英6本ボーカルMV＆12シーンシアターまで完全収録。`,
    features: [
      '直感操作の快適パズル：左右独立回転・NEXT ⇄ 2NDタップ入替・誤爆防止ドロップ・壁際回転入れ対応',
      '戦術カード戦闘：ランタン共鳴（同色連結の属性魔法）・秘剣回転入れ（装甲貫通）・ボス必殺テレグラフ破り',
      '全46枚フルアートカード：20種前衛モブ波状戦・15種固有登場演出ボス・進化ルーカス・歌姫ウタ聖歌・精霊クロ救援',
      'エンドゲーム『EX深淵（LV60–99）』：5層ごとに戦況が変わる5大深淵法則と覚醒ボスラッシュ',
      '日英6本ボーカルMV＆12シーンシアター・全15体ボス魔物図鑑・世界ランキング対応',
      '明朗な料金体系：買い切りプレミアムパス（¥600）で全要素＆全広告を永久削除'
    ],
    gallery: [
      { src: 'assets/img/optimized/blockdrop/feature_graphic.webp', thumb: 'assets/img/optimized/blockdrop/feature_graphic_thumb.webp', caption: '公式キービジュアル：LampDrop 混沌迷宮の蒼き灯火' },
      { src: 'assets/img/optimized/blockdrop/promo_01_battle.webp', thumb: 'assets/img/optimized/blockdrop/promo_01_battle_thumb.webp', caption: '12×20透過盤面×迷宮RPGカードバトル' },
      { src: 'assets/img/optimized/blockdrop/promo_02_slash.webp', thumb: 'assets/img/optimized/blockdrop/promo_02_slash_thumb.webp', caption: '4列【聖十字・破呪】× 必殺ブレイク × 秘剣回転入れ' },
      { src: 'assets/img/optimized/blockdrop/promo_03_bestiary.webp', thumb: 'assets/img/optimized/blockdrop/promo_03_bestiary_thumb.webp', caption: '全46枚フルアートカード・15大ボス図鑑 ＆ 精霊クロ緊急救援' },
      { src: 'assets/img/optimized/blockdrop/promo_04_mv.webp', thumb: 'assets/img/optimized/blockdrop/promo_04_mv_thumb.webp', caption: '日英6本ボーカル主題歌MV ＆ 12シーンBGMシアター' },
      { src: 'assets/img/optimized/blockdrop/promo_05_hybrid.webp', thumb: 'assets/img/optimized/blockdrop/promo_05_hybrid_thumb.webp', caption: '多彩なゲームモード・EX深淵（LV60–99）＆ ゲームパッド対応' }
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
    subtitle: 'Genji & AI Novel PDF Reader (v1.9.17)',
    category: '3大古典スペシャル（源氏54帖・竹取10段・平家12章）× 事前収録AI音声 × 4:1動く絵巻',
    specs: [
      { label: '最新バージョン / 対応', value: 'v1.9.17 / Android 8.0+（Google Play 公開中）' },
      { label: '3大古典特別収録', value: '『平家物語』全12章（16配役/240音声/8絵巻）・『竹取物語』全10段（12配役/200音声/6絵巻）・『源氏物語』全54帖（18配役/648音声/8絵巻）— 100%オフライン' },
      { label: '収録AI音声 / クレジット', value: '特別収録: Irodori-TTS v4.1-Small（MIT・事前生成合成音声、実在人物クローンなし）＋ 同梱VOICEVOX 9キャラ/28スタイル ＋ 16+言語OS音声' },
      { label: 'ローカルAI / 誤朗読抑止', value: '0MB内蔵文脈AI v2＋任意Apache 2.0 Qwen3/3.5 GGUF＋任意BYOK/PCローカルAPI・青空文庫3段階誤朗読抑止（私的文書は除外）' },
      { label: '収録・対応文書', value: '3大古典スペシャル・青空文庫18,000作（136名作初期収録）・PDF / Word / TXT / Markdown（端末内ローカル抽出）' },
      { label: '料金 / ながら聴き', value: '基本無料 / プレミアム買い切り（画面OFF無制限BG再生・全画面/動画広告非表示［下部バナー除く］）・絵巻連動カーモード' }
    ],
    description: `新登場『平家物語』全12章・『竹取物語』全10段・『源氏物語』全54帖の3大古典スペシャルを、計1,088件の事前収録スタジオAI音声（Irodori-TTS v4.1-Small MIT・実在人物クローンなし）と計22種の4:1動く絵巻付きで完全オフライン特別収録！
さらに青空文庫の3段階・誤朗読抑止AI、2層ローカルAI、VOICEVOX 9キャラ/28スタイル、お手持ちの16+言語PDF・Word・テキスト文書の端末内ローカル朗読に対応。アカウント登録不要・私的文書は端末ローカル完結で安心です。`,
    features: [
      '【NEW】『平家物語』全12章・全4部スペシャル：祇園精舎〜那須与一〜壇ノ浦〜灌頂巻・16配役・v2明瞭スタジオAI音声240件・8種4:1絵巻・和歌13首・10言語',
      '【NEW】『竹取物語』全10段・全3篇スペシャル（かぐや姫）：12配役・スタジオAI音声200件・6種4:1平安絵巻・和歌15首・10言語',
      '『源氏物語』全54帖スペシャル：18配役・スタジオAI音声648件・8種4:1平安絵巻・10言語・ワンタップ「標準に戻す」',
      '青空文庫 3段階・誤朗読抑止システム＆2層ローカルAI（0MB内蔵AI v2＋任意Apache 2.0 Qwen3/3.5 GGUF、私的文書は厳格除外）',
      'VOICEVOX 9キャラ/28スタイル動的感情配役 ＆ 16+言語PDF/Word/TXT端末ローカル朗読',
      '画面OFFバックグラウンド再生・絵巻連動「カーモード」・4大テーマ・縦書き・環境音BGM・睡眠タイマー'
    ],
    gallery: [
      { src: 'assets/img/optimized/novelreader/heike_hero.webp', thumb: 'assets/img/optimized/novelreader/heike_hero_thumb.webp', caption: '【NEW】『平家物語』全12章スペシャル — 16配役・240スタジオAI音声・8種4:1戦絵巻' },
      { src: 'assets/img/optimized/novelreader/heike_arc3_elegy.webp', thumb: 'assets/img/optimized/novelreader/heike_arc3_elegy_thumb.webp', caption: '【NEW】『平家物語』— 忠度・敦盛・屋島（那須与一）・壇ノ浦の叙事詩' },
      { src: 'assets/img/optimized/novelreader/taketori_hero.webp', thumb: 'assets/img/optimized/novelreader/taketori_hero_thumb.webp', caption: '【NEW】『竹取物語』全10段スペシャル（かぐや姫）— 12配役・200音声・6種平安絵巻' },
      { src: 'assets/img/optimized/novelreader/feature_graphic.webp', thumb: 'assets/img/optimized/novelreader/feature_graphic_thumb.webp', caption: '公式キービジュアル：『源氏物語』全54帖特別収録 × 現代超訳 × 4:1動く平安絵巻' },
      { src: 'assets/img/optimized/novelreader/promo_genji_01.webp', thumb: 'assets/img/optimized/novelreader/promo_genji_01_thumb.webp', caption: '『源氏物語』全54帖スペシャル ＆ ライブAI朗読調整カード' },
      { src: 'assets/img/optimized/novelreader/promo_genji_02.webp', thumb: 'assets/img/optimized/novelreader/promo_genji_02_thumb.webp', caption: '4:1動く絵巻スクロール ＆ 大型カーモード連動' },
      { src: 'assets/img/optimized/novelreader/promo_01.webp', thumb: 'assets/img/optimized/novelreader/promo_01_thumb.webp', caption: 'VOICEVOX 9キャラ/28スタイル複数声優オート配役' },
      { src: 'assets/img/optimized/novelreader/promo_06.webp', thumb: 'assets/img/optimized/novelreader/promo_06_thumb.webp', caption: '16+言語 PDF・Word・テキスト文書の端末ローカル取り込み' }
    ],
    links: [
      { text: 'Google Play ストアで入手', url: 'https://play.google.com/store/apps/details?id=com.lampkeep.novel.aireader', isExternal: true },
      { text: '特設公式サイト', url: 'novel-ai-reader/index.html', isExternal: false },
      { text: '平家物語ショート (YouTube)', url: 'https://www.youtube.com/shorts/FofmspwfbOU', isExternal: true, isSecondary: true },
      { text: '竹取物語ショート (YouTube)', url: 'https://www.youtube.com/shorts/53_4UoPLXSg', isExternal: true, isSecondary: true },
      { text: '源氏物語ショート (YouTube)', url: 'https://www.youtube.com/shorts/bz6TLxuQYRQ', isExternal: true, isSecondary: true },
      { text: '公式PVを視聴 (YouTube)', url: 'https://www.youtube.com/watch?v=zmSuljL07sI', isExternal: true, isSecondary: true },
      { text: '最新Webマニュアル', url: 'novel-ai-reader/manual.html', isExternal: false, isSecondary: true },
      { text: 'プライバシーポリシー', url: 'novel-ai-reader/privacy.html', isExternal: false, isSecondary: true }
    ]
  },

  bussekai: {
    title: '仏世界周遊記 (Bussekai Shuyuki)',
    subtitle: '― 和風3D/2.5D PBR仏教ファンタジーアクション（Google Play クローズドテスト v2.5.8 配信中・12言語） ―',
    category: '五重塔・日本画パララックス × 立体3D PBR × 神渦浄化アクション',
    specs: [
      { label: '最新バージョン / 状態', value: '✦ v2.5.8（Google Play クローズドテスト配信中 / 12言語OS自動判別・90/120Hz滑らか補間対応）' },
      { label: '主人公・神渦浄化', value: '渦皇子・蓮（神渦貫通・浄化型）＆ 渦巫女・桜花（神渦追尾・弾浄化型）— 立体「不浄核」破壊＆リアルタイム神渦浄化・初期2段ジャンプ・4属性・3D揺れ物理' },
      { label: '学問帳・遊び方ガイド', value: '仏教世界学問帳（5分類24項目辞典＆星蛍が貰える15問四択クイズ「仏道問答」・パッド操作対応）＋ポーズ画面4タブ「遊び方ガイド（強化・低下・操作・HUD図鑑）」' },
      { label: '3D PBR・見得演出・水中', value: '世界地図3D旅人モデル・筆文字名乗りの和風決戦見得カットイン・五重塔＆3D苔石壁・穢れ武器瘴気発光・立体回転寛永通宝・水中酸素ゲージ＆4種画面フィルター' },
      { label: '全61幕・修行堂・収集', value: '全61幕（本編21幕＋修行堂専用40幕：全国47都道府県・273札所・千日回峰1000日・大仏10工程）＋壁紙8枚＋全16種ホログラム高精細3Dボスブロマイド' },
      { label: '協力プレイ・安心設計', value: '完全オフライン1人＆ローカルBluetooth 2P協力（5分無料／買い切り完全版 ¥450 で全広告削除＋2P無制限）・誤爆防止タッチ＆ゲームパッド対応・セーブ二重保護' }
    ],
    description: `高精細な五重塔・日本画パララックス背景とリアルタイム3D PBR演出が融合した完全オリジナル和風仏教アクション。
最新 v2.5.8 では、世界地図のリアルタイム3D旅人モデルや操作不要で始まる筆文字名乗りの和風決戦見得カットインに加え、道中の立体結晶「不浄核」破壊と敵弾吸収で世界を清浄な光へ変える「神渦浄化」、全24辞典＆15問クイズ収録「仏教世界学問帳（ゲームパッド操作対応）」、全16種ホログラム3Dボスブロマイド、90/120Hzゼロアロケーション高速描画、マルチタッチ誤爆防止、イヤホン抜去時自動ポーズ＆セーブ二重保護まで徹底進化しています。`,
    features: [
      '【v2.5.8 最新】世界地図3D旅人モデル＆操作不要の和風決戦見得カットイン、3D半透明合成＆穢れ武器瘴気発光、90/120Hzゼロアロケーション高速描画',
      '【快適操作＆安心保護】マルチタッチ誤爆防止、ゲームパッド重複入力防止＆「仏道問答」4択パッド操作、21:9超ワイド画面、イヤホン抜去自動ポーズ＆二重セーブ保護',
      '【神渦浄化＆仏教世界学問帳】立体不浄核の破壊＆敵弾吸収によるリアルタイム世界浄化、5カテゴリ全24項目の仏教用語辞典＋星蛍を獲得できる15問四択クイズ＆4タブ図鑑',
      '【全61幕・4大修行堂＆全16種3Dブロマイド】本編21幕＋修行堂40幕（47都道府県・273札所・千日回峰・大仏10工程）＋特製壁紙8枚＋ホログラム箔押し3Dボスブロマイド',
      '【防御2倍「初級」・12言語＆2P協力】腕前自動難易度昇格/緩和＆落下「光輪」復帰、12言語対応、完全オフライン1人＆Bluetooth 2人協力（5分無料／¥450完全版で全広告削除＆2P無制限）'
    ],
    gallery: [
      { src: 'assets/img/bussekai/feature_ja.webp', thumb: 'assets/img/bussekai/feature_ja_thumb.webp', caption: '公式キービジュアル：仏世界周遊記 (v2.5.8)' },
      { src: 'assets/img/bussekai/v25_pbr_stage1.webp', thumb: 'assets/img/bussekai/v25_pbr_stage1_thumb.webp', caption: '【実機】立体3D PBR世界：五重塔・3D苔石壁・朱塗り橋脚・ボーダーレス神渦浄化HUD＆誤爆防止シンプル丸ボタン' },
      { src: 'assets/img/bussekai/v25_impurity_core.webp', thumb: 'assets/img/bussekai/v25_impurity_core_thumb.webp', caption: '【実機】立体結晶「不浄核」・穢れ瘴気を纏う「業火の火車鬼」＆水中アクション（酸素ゲージ・3D蛟・河童）' },
      { src: 'assets/img/bussekai/v25_study_glossary.webp', thumb: 'assets/img/bussekai/v25_study_glossary_thumb.webp', caption: '【実機】「仏教世界学問帳」：5カテゴリ全24項目の仏教用語辞典（梵語由来＆本作リンク付き）' },
      { src: 'assets/img/bussekai/v25_study_quiz.webp', thumb: 'assets/img/bussekai/v25_study_quiz_thumb.webp', caption: '【実機】四択クイズ「仏道問答」（全15問・タッチ＆ゲームパッド対応）：初正解ごとに星蛍+1を獲得！' },
      { src: 'assets/img/bussekai/v25_guide_hud.webp', thumb: 'assets/img/bussekai/v25_guide_hud_thumb.webp', caption: '【実機】4タブ「遊び方ガイド（強化・低下・操作・HUD図鑑）」：すべてのアイコンと仕様を一目で確認' },
      { src: 'assets/img/bussekai/v25_boss_bromides.webp', thumb: 'assets/img/bussekai/v25_boss_bromides_thumb.webp', caption: '全16種 ホログラム高精細3Dボスブロマイド：被ダメ1♥以内で銀箔・無傷撃破で金箔解放！' },
      { src: 'assets/img/bussekai/v25_title.webp', thumb: 'assets/img/bussekai/v25_title_thumb.webp', caption: '【実機】タイトル画面：渦皇子・蓮＆渦巫女・桜花切替、2P同時プレイ、学問帳＆防御2倍「初級」選択' },
      { src: 'assets/img/bussekai/v24_shop_miko.webp', thumb: 'assets/img/bussekai/v24_shop_miko_thumb.webp', caption: '【実機】山庵ショップ（12言語対応）：左1/3アニメ調 巫女「桜花」誇示演出＆拡大アイコン・おみくじ' },
      { src: 'assets/img/bussekai/v24_hud_boss_bubble.webp', thumb: 'assets/img/bussekai/v24_hud_boss_bubble_thumb.webp', caption: '【実機】シームレス和風決戦見得から突入する5ハート(1/4刻み)ボス決戦' },
      { src: 'assets/img/bussekai/screen_03.webp', thumb: 'assets/img/bussekai/screen_03_thumb.webp', caption: '本編21幕 和風絵巻ワールドマップ（v2.5.8 リアルタイム3D旅人モデル対応）' },
      { src: 'assets/img/bussekai/screen_05.webp', thumb: 'assets/img/bussekai/screen_05_thumb.webp', caption: '極みエンドコンテンツ「修行堂」：専用40幕・47都道府県・273札所・千日回峰・大仏建立10工程' }
    ],
    links: [
      { text: '公式特設サイト (v2.5.8) を見る', url: 'bussekai/index.html', isExternal: false },
      { text: 'Google Play ストア掲載ページ', url: 'https://play.google.com/store/apps/details?id=com.lampkeep.bussekai', isExternal: true },
      { text: '実機ロングPVを観る (YouTube)', url: 'https://www.youtube.com/watch?v=a8AoBHYia5E', isExternal: true, isSecondary: true },
      { text: '実機ショートPVを観る (#Shorts)', url: 'https://www.youtube.com/shorts/MT8HlBqMRiA', isExternal: true, isSecondary: true },
      { text: '仏世界周遊記 公式再生リスト', url: 'https://www.youtube.com/playlist?list=PLXRntyIF5fWk', isExternal: true, isSecondary: true },
      { text: 'プライバシーポリシー', url: 'bussekai-privacy.html', isExternal: false, isSecondary: true }
    ]
  },

  pochackslash: {
    title: 'Prince of Chaos: Hack & Slash',
    subtitle: '― 紅蓮の王都ナギと深淵リフト（Android クローズドテスト v1.0.0） ―',
    category: '見下ろし型3Dリアルタイム・ハック＆スラッシュRPG',
    specs: [
      { label: 'ステータス', value: '🧪 Android クローズドテスト配信中 (v1.0.0)' },
      { label: '対応環境', value: 'Android 8.0+ / オフライン完結・ゲームパッド対応' },
      { label: '拠点・舞台', value: '環状城塞王都ナギ ＆ 紅蓮の奈落リフト（Tier I–V）' },
      { label: '戦闘アクション', value: '血槍・旋風・審判スキル連撃・緊急回避・鮮血の秘薬・深淵ボス「マルゴス」' },
      { label: '育成・ハクスラ', value: 'ランダム特性装備厳選・ワンタップ一括分解・4星系の星詠みスキルボード' },
      { label: 'サウンド', value: '全62音源（4曲シームレスBGM・3層環境音・55種物理モデリングSE）' }
    ],
    description: `深淵を斬り裂く、本格見下ろし型3Dダークファンタジー・ハック＆スラッシュRPG。
環状城塞「王都ナギ」を拠点に、難易度 Tier I–V の「紅蓮の奈落リフト」へ出撃し、爽快なリアルタイムスキル連撃・ランダム特性の装備厳選・いつでも振り直し可能な4星系の星詠みスキルボードで自分だけの最強ビルドを極めます。
全62音源の重厚な立体音響を搭載し、アカウント不要・完全オフラインで楽しめる新作として Android クローズドテスト配信中です。`,
    features: [
      '紅蓮の奈落リフト（Tier I–V）と深淵ボス「マルゴス」：血槍・旋風・審判の爽快連撃＆緊急回避アクション',
      'トレジャーハント＆装備厳選：ランダム特性の比較・強化・ワンタップ一括分解で快適な周回サイクル',
      '4星系の星詠みスキルボード：ノードを繋いでビルドを自在に構築、いつでも無料振り直し対応',
      '環状城塞「王都ナギ」とサンクチュアリ大陸図：重厚なゴシック建築と揺らめく灯火の光影',
      '全62音源の立体音響：4曲シームレスBGM・3層環境音・55種物理モデリングSE収録、ゲームパッド対応'
    ],
    gallery: [
      { src: 'assets/img/optimized/poc-hackslash/feature_graphic.webp', thumb: 'assets/img/optimized/poc-hackslash/feature_graphic_thumb.webp', caption: '公式キービジュアル：Prince of Chaos: Hack & Slash' },
      { src: 'assets/img/optimized/poc-hackslash/screen_01_combat.webp', thumb: 'assets/img/optimized/poc-hackslash/screen_01_combat_thumb.webp', caption: '① 紅蓮の奈落リフト：爽快3Dリアルタイム・スキル連撃戦闘' },
      { src: 'assets/img/optimized/poc-hackslash/screen_02_loot.webp', thumb: 'assets/img/optimized/poc-hackslash/screen_02_loot_thumb.webp', caption: '② トレジャーハント：ランダム特性比較＆ワンタップ一括分解' },
      { src: 'assets/img/optimized/poc-hackslash/screen_03_skillboard.webp', thumb: 'assets/img/optimized/poc-hackslash/screen_03_skillboard_thumb.webp', caption: '③ 星詠みスキルボード：4星系による自由な星座ビルド構築' },
      { src: 'assets/img/optimized/poc-hackslash/screen_04_town.webp', thumb: 'assets/img/optimized/poc-hackslash/screen_04_town_thumb.webp', caption: '④ 拠点・環状城塞王都ナギ：鍛冶・秘術・転送陣広場' },
      { src: 'assets/img/optimized/poc-hackslash/screen_05_worldmap.webp', thumb: 'assets/img/optimized/poc-hackslash/screen_05_worldmap_thumb.webp', caption: '⑤ サンクチュアリ大陸図：各リフト・深淵ステージへ出撃' },
      { src: 'assets/img/optimized/poc-hackslash/screen_06_title.webp', thumb: 'assets/img/optimized/poc-hackslash/screen_06_title_thumb.webp', caption: '⑥ タイトル画面：全62音源の重厚サウンド＆ゲームパッド対応' }
    ],
    links: [
      { text: '特設公式サイトを見る', url: 'prince-of-chaos-hackslash/index.html', isExternal: false },
      { text: 'Google Play (クローズドテスト)', url: 'https://play.google.com/store/apps/details?id=com.lampkeep.princeofchaos.hackslash', isExternal: true, isSecondary: true },
      { text: 'プライバシーポリシー', url: 'prince-of-chaos-hackslash-privacy.html', isExternal: false, isSecondary: true }
    ]
  },

  papaparking: {
    title: 'パパの駐車道場｜運転席3Dバック・縦列駐車',
    subtitle: "Papa's Parking Dojo 3D (Android クローズドテスト v2.0.0)",
    category: '横画面3D運転席シミュレーター × ライブ左右サイドミラー',
    specs: [
      { label: 'ステータス', value: '🧪 Android クローズドテスト配信中 (v2.0.0)' },
      { label: '対応環境・操作', value: 'Android 8.0+ / ジャイロ傾け操舵・タッチ・USB/Bluetoothゲームパッド対応' },
      { label: 'コックピット', value: '右ハンドル3D運転席（娘＋助手席パパ）・ライブ左右ミラー・切替式バックモニター（OFFで+30%）' },
      { label: '収録ステージ', value: '全12ステージ（無料8［回転寿司・天空屋上含む］＋EX4［立体柱・雨夜・月面0.35G・巨大恐竜］）' },
      { label: 'スピード・車種', value: 'アクセルのみ4段階一定速（初級×1.0〜鬼×2.8）・3車種サイズ・全5種愛車・全11枚「虎の巻」' },
      { label: '料金体系', value: '基本無料（運転中広告なし・オフラインOK） / 買い切りプレミアムパス ¥480' }
    ],
    description: `横画面一人称3D運転席視点へ完全進化！右ハンドル運転席の娘の背中越しに、フロントガラス・左右ライブサイドミラー・ON/OFF切替式バックモニター（OFFで+30%リスクボーナス）を見ながら挑むコミカル3D駐車シミュレーターです。
Androidジャイロ傾け操作＆USB/Bluetoothゲームパッドに対応し、ブレーキなしの4段階一定速と紙一重コンボ、画面を邪魔しない「声と字幕だけ」の後部座席ギャラリーを搭載。回転寿司・天空屋上・月面0.35G・巨大恐竜まで全12ステージを収録しています。`,
    features: [
      '横画面一人称3D運転席＆ライブ左右サイドミラー：右下に運転席の娘、左下に助手席パパ。バックモニターOFFでリスクボーナス×1.30',
      'Androidジャイロ＆USB/Bluetoothゲームパッド対応：スマホ傾け操舵（ワンタップ水平補正付き）＆タッチ操作フォールバック',
      'アクセルのみ（ブレーキなし！）＆4段階一定速：初級×1.0〜鬼×2.8の惰性停止＋紙一重コンボ＆ヒットストップ演出',
      '全12ステージ収録（無料8＋EX4）：教習所・コンビニ・狭い車庫・45°斜め・回転寿司・天空屋上＋EX立体柱・雨夜・月面0.35G・巨大恐竜',
      'オプション後部座席ギャラリー（声と字幕のみ）＆全11枚「パパの虎の巻」・3車種サイズ・全5種愛車（限定ゴールド免許号）収録'
    ],
    gallery: [
      { src: 'assets/img/optimized/papa-parking-dojo/feature_graphic.webp', thumb: 'assets/img/optimized/papa-parking-dojo/feature_graphic_thumb.webp', caption: '公式キービジュアル：パパの駐車道場 v2.0.0（横画面3D運転席・全12ステージ）' },
      { src: 'assets/img/optimized/papa-parking-dojo/screen_01_title.webp', thumb: 'assets/img/optimized/papa-parking-dojo/screen_01_title_thumb.webp', caption: '① 全12ステージ（無料8＋EX4）＆4段階スピード・3車種サイズ選択' },
      { src: 'assets/img/optimized/papa-parking-dojo/screen_02_back_parking.webp', thumb: 'assets/img/optimized/papa-parking-dojo/screen_02_back_parking_thumb.webp', caption: '② 右ハンドル運転席3D視点＆左右ライブサイドミラー・バックモニター' },
      { src: 'assets/img/optimized/papa-parking-dojo/screen_03_parallel_parking.webp', thumb: 'assets/img/optimized/papa-parking-dojo/screen_03_parallel_parking_thumb.webp', caption: '③ バックモニターOFF（+30%ボーナス）＆ノーブレーキ惰性・紙一重コンボ' },
      { src: 'assets/img/optimized/papa-parking-dojo/screen_04_papa_coach.webp', thumb: 'assets/img/optimized/papa-parking-dojo/screen_04_papa_coach_thumb.webp', caption: '④ 回転寿司レーン駐車＆声と字幕だけの後部座席ギャラリー' },
      { src: 'assets/img/optimized/papa-parking-dojo/screen_05_techniques.webp', thumb: 'assets/img/optimized/papa-parking-dojo/screen_05_techniques_thumb.webp', caption: '⑤ 月面クレーター0.35G EX＆全11枚「パパの虎の巻」図鑑' },
      { src: 'assets/img/optimized/papa-parking-dojo/screen_06_result_skins.webp', thumb: 'assets/img/optimized/papa-parking-dojo/screen_06_result_skins_thumb.webp', caption: '⑥ リスク＆リワードSランク認定証＆限定「ゴールド免許号」含む全5種愛車' }
    ],
    links: [
      { text: 'パパの駐車道場 特設ページ', url: 'papa-parking-dojo/index.html', isExternal: false },
      { text: 'Google Play (クローズドテスト)', url: 'https://play.google.com/store/apps/details?id=com.lampkeep.parkingdojo', isExternal: true, isSecondary: true },
      { text: 'プライバシーポリシー', url: 'papa-parking-dojo-privacy.html', isExternal: false, isSecondary: true }
    ]
  },

  poc: {
    title: 'Prince of Chaos',
    subtitle: '― 混沌迷宮と呪いの公子 ―（🚧 鋭意製作中）',
    category: '本格3DダンジョンRPG × 紙芝居会話劇',
    specs: [
      { label: '日本語タイトル', value: 'Prince of Chaos ― 混沌迷宮と呪いの公子 ―' },
      { label: 'ステータス', value: '🚧 現在製作中（公開準備中）' },
      { label: '対応環境', value: 'Android（予定） / オフライン完結' },
      { label: '料金', value: '基本プレイ無料（広告非表示 500円・予定）' },
      { label: 'サウンド', value: '全32曲 オリジナル楽曲収録' },
      { label: 'シナリオ', value: '全112場面 / 6つのマルチエンディング' }
    ],
    description: `呪いの公子と呼ばれるリュカと、言葉を話す黒猫クロが、楔を集めて逆さ塔を目指すダークファンタジーRPG（現在製作中）。
吹き出しによるテンポ良い紙芝居会話劇（全112場面、6つのマルチエンディング）と、一人称視点の重厚な地下迷宮探索が融合。
壁・床・戦闘背景が階層ごとに変化する地下10階＋深淵回廊、精鋭モンスター、武具の付加効果・ユニーク・組装備、連携技バトルなど、やりこみ要素が凝縮されています。`,
    features: [
      '吹き出しでテンポよく進む112場面の会話劇＆6つの結末（マルチエンディング）',
      '最大6人編成の隊列、技と気力、パートナーとの強力な連携技バトル',
      '地下10階の踏破、その先に待ち受ける果てなき「深淵回廊」と精鋭魔獣',
      '武具の付加効果、ユニーク装備、セット効果、ナギの鍛冶屋での強化',
      '全32曲に及ぶ Studio LampKeep オリジナル楽曲を収録・ゲームパッド対応'
    ],
    gallery: [
      { src: 'assets/img/optimized/poc/hero.webp', thumb: 'assets/img/optimized/poc/hero_thumb.webp', caption: 'キービジュアル：深淵の塔と呪いの公子リュカ' },
      { src: 'assets/img/optimized/poc/01_title.webp', thumb: 'assets/img/optimized/poc/01_title_thumb.webp', caption: 'タイトル画面：Prince of Chaos ― 混沌迷宮と呪いの公子 ―' },
      { src: 'assets/img/optimized/poc/story_prologue.webp', thumb: 'assets/img/optimized/poc/story_prologue_thumb.webp', caption: '紙芝居会話劇：序幕・呪いと運命の出会い（全112場面）' },
      { src: 'assets/img/optimized/poc/05_maze.webp', thumb: 'assets/img/optimized/poc/05_maze_thumb.webp', caption: '地下迷宮探索：一人称視点3Dダンジョン＆スライド見渡し' },
      { src: 'assets/img/optimized/poc/boss.webp', thumb: 'assets/img/optimized/poc/boss_thumb.webp', caption: '魔獣遭遇：深淵回廊の強敵ボス＆精鋭魔獣' },
      { src: 'assets/img/optimized/poc/07_battle.webp', thumb: 'assets/img/optimized/poc/07_battle_thumb.webp', caption: 'コマンドバトル：隊列・気力・強力な連携技' },
      { src: 'assets/img/optimized/poc/04_status.webp', thumb: 'assets/img/optimized/poc/04_status_thumb.webp', caption: 'パーティ・ステータス管理・武具付加効果' },
      { src: 'assets/img/optimized/poc/14_inn.webp', thumb: 'assets/img/optimized/poc/14_inn_thumb.webp', caption: '拠点ナギ：灯火の酒場・鍛冶屋・祈りの宮' }
    ],
    links: [
      { text: 'Prince of Chaos 紹介ページ', url: 'https://studiolampkeep.github.io/prince-of-chaos/', isExternal: true },
      { text: 'プライバシーポリシー', url: 'https://studiolampkeep.github.io/prince-of-chaos-privacy/', isExternal: true, isSecondary: true }
    ]
  }
};

let currentModalApp = null;
let currentModalGalleryIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
  new LanternParticleEngine('lantern-canvas');
  initCardGlow();
  initNavbar();
  initFilter();
  initThumbnailSwitching();
  initYoutubeFacades();
  initModals();
  initCopyButtons();
  initScrollSpy();
  initScrollReveal();
});

/* ==========================================================================
   1. Ultra-Lightweight Viewport-Locked Particle Engine (Sprite Cached)
   ========================================================================== */
class LanternParticleEngine {
  constructor(canvasId) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d', { alpha: true });
    if (!this.ctx) return;

    this.particles = [];
    this.isRunning = false;
    this.rafId = null;
    this.lastFrameTime = 0;
    this.frameInterval = 1000 / 30; // Smooth & ultra-low CPU/GPU footprint

    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.sprites = {
      cyan: this.createSprite(34, 230, 255),
      gold: this.createSprite(212, 175, 55)
    };

    this.resize();
    this.createParticles();
    this.bindEvents();
    this.start();
  }

  createSprite(r, g, b) {
    const size = 32;
    const half = size / 2;
    const off = document.createElement('canvas');
    off.width = size;
    off.height = size;
    const octx = off.getContext('2d');
    const grad = octx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    grad.addColorStop(0.22, `rgba(${r}, ${g}, ${b}, 0.8)`);
    grad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, 0.22)`);
    grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    octx.fillStyle = grad;
    octx.fillRect(0, 0, size, size);
    return off;
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.particleCount = this.width <= 768 ? 14 : 28;
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  createParticles() {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push(this.spawnParticle(true));
    }
  }

  spawnParticle(randomY = false) {
    const isGold = Math.random() < 0.22;
    return {
      x: Math.random() * this.width,
      y: randomY ? Math.random() * this.height : this.height + 16,
      size: Math.random() * (isGold ? 11 : 15) + 8,
      speedY: Math.random() * 0.55 + 0.25,
      swaySpeed: Math.random() * 0.025 + 0.01,
      swayDist: Math.random() * 0.45 + 0.15,
      phase: Math.random() * Math.PI * 2,
      baseAlpha: Math.random() * 0.35 + 0.25,
      sprite: isGold ? this.sprites.gold : this.sprites.cyan
    };
  }

  bindEvents() {
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        this.resize();
        if (this.particles.length !== this.particleCount) {
          this.createParticles();
        }
      }, 150);
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.stop();
      else this.start();
    });
  }

  tick(now) {
    if (!this.isRunning) return;
    this.rafId = requestAnimationFrame((t) => this.tick(t));
    if (now - this.lastFrameTime < this.frameInterval) return;
    this.lastFrameTime = now;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.y -= p.speedY;
      p.phase += p.swaySpeed;
      p.x += Math.sin(p.phase) * p.swayDist;

      if (p.y < -24 || p.x < -24 || p.x > this.width + 24) {
        this.particles[i] = this.spawnParticle(false);
        continue;
      }

      const alpha = p.baseAlpha + Math.sin(p.phase * 1.4) * 0.18;
      ctx.globalAlpha = alpha < 0.08 ? 0.08 : alpha;
      const half = p.size * 0.5;
      ctx.drawImage(p.sprite, p.x - half, p.y - half, p.size, p.size);
    }
    ctx.globalAlpha = 1;
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastFrameTime = performance.now();
    this.rafId = requestAnimationFrame((t) => this.tick(t));
  }

  stop() {
    this.isRunning = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}

/* ==========================================================================
   2. Lightweight Card Spotlight Glow (Cached Rect, Zero Layout Thrashing)
   ========================================================================== */
function initCardGlow() {
  if (window.matchMedia('(hover: none)').matches) return;
  const cards = document.querySelectorAll('.work-card');
  const rectCache = new WeakMap();

  window.addEventListener('scroll', () => {
    cards.forEach(c => rectCache.delete(c));
  }, { passive: true });

  cards.forEach(card => {
    let rafId = null;

    card.addEventListener('pointerenter', () => {
      rectCache.set(card, card.getBoundingClientRect());
    }, { passive: true });

    card.addEventListener('pointermove', (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        let rect = rectCache.get(card);
        if (!rect) {
          rect = card.getBoundingClientRect();
          rectCache.set(card, rect);
        }
        card.style.setProperty('--mouse-x', `${(e.clientX - rect.left).toFixed(0)}px`);
        card.style.setProperty('--mouse-y', `${(e.clientY - rect.top).toFixed(0)}px`);
        rafId = null;
      });
    }, { passive: true });

    card.addEventListener('pointerleave', () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    }, { passive: true });
  });
}

/* ==========================================================================
   3. Navbar & Mobile Drawer
   ========================================================================== */
function initNavbar() {
  const header = document.querySelector('.site-header');
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  if (!header) return;

  let scrolled = false;
  window.addEventListener('scroll', () => {
    const next = window.scrollY > 36;
    if (next !== scrolled) {
      scrolled = next;
      header.classList.toggle('scrolled', scrolled);
    }
  }, { passive: true });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const open = header.classList.toggle('mobile-open');
      toggleBtn.setAttribute('aria-expanded', String(open));
    });

    document.querySelectorAll('.nav-link, .nav-btn').forEach(link => {
      link.addEventListener('click', () => {
        header.classList.remove('mobile-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* ==========================================================================
   4. Race-Free Category Filter
   ========================================================================== */
function initFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.work-card');
  const groupLabels = document.querySelectorAll('.works-group-label');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const categories = (card.getAttribute('data-category') || '').split(/\s+/);
        const visible = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !visible);
        if (visible) card.classList.add('is-visible');
      });

      groupLabels.forEach(label => {
        const group = label.getAttribute('data-group');
        const hasVisible = Array.from(cards).some(card => {
          if (card.classList.contains('is-hidden')) return false;
          const cats = (card.getAttribute('data-category') || '').split(/\s+/);
          return cats.includes(group);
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
    const mainImg = parentVisual && parentVisual.querySelector('.work-visual-main');
    if (!mainImg) return;

    thumbContainer.querySelectorAll('img').forEach(thumb => {
      thumb.addEventListener('click', (e) => {
        e.stopPropagation();
        const newSrc = thumb.getAttribute('data-src') || thumb.getAttribute('src');
        if (!newSrc || mainImg.getAttribute('src') === newSrc) return;

        mainImg.style.opacity = '0.55';
        const loader = new Image();
        loader.onload = () => {
          mainImg.src = newSrc;
          mainImg.style.opacity = '1';
        };
        loader.onerror = () => {
          mainImg.src = newSrc;
          mainImg.style.opacity = '1';
        };
        loader.src = newSrc;

        thumbContainer.querySelectorAll('img').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
      });
    });
  });
}

/* ==========================================================================
   6. Lite YouTube Facades (Load Iframe Only On Click)
   ========================================================================== */
function initYoutubeFacades() {
  document.querySelectorAll('.yt-facade').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-yt-id');
      const title = btn.getAttribute('data-yt-title') || 'YouTube Video';
      if (!id) return;

      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
      iframe.title = title;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;

      btn.replaceWith(iframe);
    }, { once: true });
  });
}

/* ==========================================================================
   7. Rich Modal Lightbox & Navigation
   ========================================================================== */
function initModals() {
  const modalBackdrop = document.getElementById('details-modal');
  if (!modalBackdrop) return;
  const closeBtn = modalBackdrop.querySelector('.modal-close-btn');

  document.querySelectorAll('[data-open-modal]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const appId = trigger.getAttribute('data-open-modal');
      openModal(appId);
    });
  });

  const closeModal = () => {
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!modalBackdrop.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    else if (e.key === 'ArrowRight') stepModalGallery(1);
    else if (e.key === 'ArrowLeft') stepModalGallery(-1);
  });
}

function openModal(appId) {
  if (!APP_DATA[appId]) return;
  currentModalApp = appId;
  currentModalGalleryIndex = 0;
  renderModalContent(appId);
  const modalBackdrop = document.getElementById('details-modal');
  modalBackdrop.classList.add('open');
  modalBackdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function stepModalGallery(direction) {
  if (!currentModalApp) return;
  const data = APP_DATA[currentModalApp];
  if (!data || !data.gallery.length) return;
  currentModalGalleryIndex = (currentModalGalleryIndex + direction + data.gallery.length) % data.gallery.length;
  updateModalGalleryView(data.gallery[currentModalGalleryIndex]);
}

function updateModalGalleryView(item) {
  const mainImg = document.getElementById('modal-main-image');
  const captionEl = document.getElementById('modal-image-caption');
  if (mainImg) {
    mainImg.style.opacity = '0.45';
    const pre = new Image();
    pre.onload = () => {
      mainImg.src = item.src;
      mainImg.alt = item.caption;
      mainImg.style.opacity = '1';
    };
    pre.onerror = () => {
      mainImg.src = item.src;
      mainImg.style.opacity = '1';
    };
    pre.src = item.src;
  }
  if (captionEl) captionEl.textContent = item.caption;

  document.querySelectorAll('.modal-gallery-thumbs img').forEach((el, idx) => {
    el.classList.toggle('active', idx === currentModalGalleryIndex);
  });
}

function renderModalContent(appId) {
  const data = APP_DATA[appId];
  if (!data) return;

  const container = document.getElementById('modal-content-area');

  const thumbsHtml = data.gallery.map((item, index) => `
    <img src="${item.thumb || item.src}" alt="${item.caption}" class="${index === 0 ? 'active' : ''}" loading="lazy" decoding="async" onclick="selectModalGalleryIndex(${index})" />
  `).join('');

  const featuresHtml = data.features.map(feat =>
    `<li><span style="color:var(--lamp-cyan-core); font-weight:bold; margin-right:8px;">✦</span>${feat}</li>`
  ).join('');

  const specsHtml = data.specs.map(spec => `
    <div class="spec-card">
      <div class="spec-card-label">${spec.label}</div>
      <div class="spec-card-value">${spec.value}</div>
    </div>
  `).join('');

  const linksHtml = data.links.map(link => {
    const btnClass = link.isSecondary ? 'btn-card-action btn-card-secondary' : 'btn-card-action btn-card-primary';
    return `<a href="${link.url}" class="${btnClass}" ${link.isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''}>${link.text} ↗</a>`;
  }).join('');

  container.innerHTML = `
    <div class="modal-gallery">
      <div class="modal-gallery-viewport">
        <button class="gallery-nav-btn prev" type="button" aria-label="前の画像" onclick="stepModalGallery(-1)">❮</button>
        <img id="modal-main-image" src="${data.gallery[0].src}" alt="${data.gallery[0].caption}" class="modal-gallery-main" decoding="async" />
        <button class="gallery-nav-btn next" type="button" aria-label="次の画像" onclick="stepModalGallery(1)">❯</button>
      </div>
      <p id="modal-image-caption" style="text-align:center; font-size:0.86rem; color:var(--text-silver); margin-top:10px;">${data.gallery[0].caption}</p>
      <div class="modal-gallery-thumbs">${thumbsHtml}</div>
    </div>

    <div class="work-category" style="margin-top:14px; color:var(--lamp-cyan-core);">${data.category}</div>
    <h2 style="font-family:var(--font-serif-gothic); font-size:1.75rem; font-weight:700; margin-bottom:6px; color:#fff;">${data.title}</h2>
    <p style="font-family:var(--font-heading-mincho); color:var(--text-muted); font-size:0.95rem; margin-bottom:18px;">${data.subtitle}</p>

    <div style="font-size:0.94rem; line-height:1.8; color:var(--text-silver); margin-bottom:24px; white-space:pre-line;">${data.description}</div>

    <h4 style="font-family:var(--font-heading-mincho); font-size:1.1rem; margin-bottom:12px; color:#fff;">見どころ・特徴</h4>
    <ul style="list-style:none; display:flex; flex-direction:column; gap:9px; margin-bottom:26px; font-size:0.9rem; color:var(--text-pure);">
      ${featuresHtml}
    </ul>

    <h4 style="font-family:var(--font-heading-mincho); font-size:1.1rem; margin-bottom:12px; color:#fff;">作品情報</h4>
    <div class="modal-specs-grid">${specsHtml}</div>

    ${linksHtml ? `<div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:26px; padding-top:18px; border-top:1px solid rgba(255,255,255,0.08);">${linksHtml}</div>` : ''}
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
   8. Copy Email Feedback
   ========================================================================== */
function initCopyButtons() {
  document.querySelectorAll('[data-copy-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy-target');
      if (!text || !navigator.clipboard) return;
      navigator.clipboard.writeText(text).then(() => {
        const originalText = btn.textContent;
        btn.textContent = 'コピーしました ✓';
        btn.style.background = 'var(--lamp-cyan-core)';
        btn.style.color = '#04070e';
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.style.color = '';
        }, 2000);
      });
    });
  });
}

/* ==========================================================================
   9. Mobile Bottom Bar ScrollSpy
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const bottomItems = document.querySelectorAll('.mobile-bottom-item');
  if (!bottomItems.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        bottomItems.forEach(item => {
          item.classList.toggle('active', item.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.25 });

  sections.forEach(s => observer.observe(s));
}

/* ==========================================================================
   10. Lightweight Scroll Reveal
   ========================================================================== */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  targets.forEach(el => observer.observe(el));
}
