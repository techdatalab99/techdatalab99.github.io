window.SALES_USE = [
 {id:'training',name:'新人教育・研修',n:'01',title:'新人が来るたび、同じ説明。',desc:'初日ルール・接客手順・作業の流れを事前に共有。',examples:'飲食店／スポットバイト／物流／人事',sample:'07s'},
 {id:'customer',name:'お客様への案内',n:'02',title:'契約・来店のたび、同じ案内。',desc:'入居手続きや店舗利用の共通説明を動画へ。',examples:'不動産／飲食店／ホテル／会員制サービス',sample:'08s'},
 {id:'sales',name:'営業・事業説明',n:'03',title:'商談のたび、資料を読み上げる。',desc:'サービスの仕組みや事業概要を事前に理解してもらう。',examples:'法人営業／代理店／事業紹介／資金調達の概要説明',sample:'05'},
 {id:'product',name:'商品・操作説明',n:'04',title:'購入後、使い方の質問が続く。',desc:'操作や利用手順を映像で伝え、問い合わせを減らす。',examples:'メーカー／EC／アプリ／システム',sample:'01'}
];
// 既存公開サイトのファイル名・再生時間・音声名を維持。順序のみ営業用途を優先。
window.SALES_VIDEOS = [
 {id:'07s',group:'training',style:'写真',title:'飲食店・新人スタッフ初日ガイド',desc:'出勤から身支度、基本業務まで。',audience:'新人・スポットバイト',when:'初回勤務時の案内・研修',benefit:'店長が毎回行う共通説明を短縮し、個別指導へ集中。',seconds:100.5,voice:'四国めたん'},
 {id:'08s',group:'customer',style:'写真',title:'不動産会社・入居までの手続き案内',desc:'必要書類、ライフライン、鍵の受け取りを説明。',audience:'入居予定のお客様',when:'契約後、入居前のLINE等で案内',benefit:'共通の手続き案内を動画化し、電話や個別メッセージの負担を軽減。',seconds:101,voice:'玄野武宏'},
 {id:'09s',group:'customer',style:'写真',title:'飲食店・食べ放題の利用案内',desc:'制限時間、注文方法、ラストオーダーを説明。',audience:'来店したお客様',when:'テーブルのQRや店頭端末で視聴',benefit:'スタッフが毎回行うコース説明を補助。',seconds:89.9,voice:'四国めたん'},
 {id:'05',group:'sales',style:'図解',title:'業務改善サービスの提案',desc:'課題と解決方法を約1分で整理。',audience:'商談相手・取引先',when:'商談前・提案資料と一緒に送付',benefit:'毎回のサービス概要説明を短縮し、具体的な相談へ。',seconds:68.8,voice:'玄野武宏'},
 {id:'01',group:'product',style:'図解',title:'予約管理アプリの使い方',desc:'予約の確認・変更・共有の手順。',audience:'アプリ導入企業・利用者',when:'初回利用時やヘルプページ',benefit:'基本操作の問い合わせや初期説明を軽減。',seconds:76.7,voice:'四国めたん'},
 {id:'04',group:'training',style:'図解',title:'商品の発送フロー',desc:'注文確認から出荷までを手順化。',audience:'EC・物流の担当スタッフ',when:'新人研修・業務手順の確認',benefit:'担当者ごとの説明のばらつきを抑える。',seconds:73.6,voice:'玄野武宏'},
 {id:'03',group:'customer',style:'図解',title:'カフェのモバイル注文',desc:'スマホからの注文方法を案内。',audience:'初回来店のお客様',when:'店頭QR・注文ページ',benefit:'注文方法の質問への対応を補助。',seconds:74.2,voice:'四国めたん'},
 {id:'02',group:'training',style:'図解',title:'新人研修マニュアル',desc:'初出勤の流れを短い動画で説明。',audience:'新入社員',when:'初日のオリエンテーション',benefit:'人事・教育担当者の共通説明を効率化。',seconds:69,voice:'玄野武宏'},
 {id:'06',group:'sales',style:'図解',title:'社内AIナレッジ検索',desc:'AI検索の特徴や情報活用を紹介。',audience:'導入検討者・社内担当者',when:'サービス紹介・導入説明時',benefit:'機能や利用イメージを短時間で共有。',seconds:74.2,voice:'四国めたん'}
];
