window.SALES_USE = [
 {id:'training',name:'新人教育・研修',n:'01',title:'新人が来るたび、同じ説明。',desc:'初日ルール・接客手順・作業の流れを事前に共有。',examples:'飲食店／スポットバイト／物流／人事',sample:'07s'},
 {id:'customer',name:'お客様への案内',n:'02',title:'契約・来店のたび、同じ案内。',desc:'入居手続きや店舗利用の共通説明を動画へ。',examples:'不動産／飲食店／ホテル／会員制サービス',sample:'08s'},
 {id:'sales',name:'営業・事業説明',n:'03',title:'商談のたび、資料を読み上げる。',desc:'サービスの仕組みや事業概要を事前に理解してもらう。',examples:'法人営業／代理店／事業紹介／資金調達の概要説明',sample:'11s'},
 {id:'product',name:'商品・操作説明',n:'04',title:'購入後、使い方の質問が続く。',desc:'操作や利用手順を映像で伝え、問い合わせを減らす。',examples:'メーカー／EC／アプリ／システム',sample:'10s'}
];
// 既存公開サイトのファイル名・再生時間・音声名を維持。順序のみ営業用途を優先。
window.SALES_VIDEOS = [
 {id:'07s',group:'training',style:'写真',title:'飲食店・新人スタッフ初日ガイド',desc:'出勤から身支度、基本業務まで。',audience:'新人・スポットバイト',when:'初回勤務時の案内・研修',benefit:'店長が毎回行う共通説明を短縮し、個別指導へ集中。',seconds:100.5,voice:'四国めたん'},
 {id:'08s',group:'customer',style:'写真',title:'不動産会社・入居までの手続き案内',desc:'必要書類、ライフライン、鍵の受け取りを説明。',audience:'入居予定のお客様',when:'契約後、入居前のLINE等で案内',benefit:'共通の手続き案内を動画化し、電話や個別メッセージの負担を軽減。',seconds:101,voice:'玄野武宏'},
 {id:'09s',group:'customer',style:'写真',title:'飲食店・食べ放題の利用案内',desc:'制限時間、注文方法、ラストオーダーを説明。',audience:'来店したお客様',when:'テーブルのQRや店頭端末で視聴',benefit:'スタッフが毎回行うコース説明を補助。',seconds:89.9,voice:'四国めたん'},
 {id:'10s',group:'product',style:'写真',title:'物販・卓上ライトの初回セットアップ',desc:'開封から設置、明るさ調整、困ったときの確認まで。',audience:'商品を購入したお客様',when:'商品同梱のQRや購入後メールで案内',benefit:'使い方の質問や問い合わせを減らし、購入後の不安を解消。',seconds:88.3,voice:'四国めたん'},
 {id:'11s',group:'sales',style:'写真',title:'営業・予約システムの商談前ガイド',desc:'課題、仕組み、導入の流れを商談前に共有。',audience:'商談前の見込み客',when:'商談の日程確定後、事前資料と一緒に送付',benefit:'毎回のサービス概要説明を省き、商談を具体的な相談から始める。',seconds:89.2,voice:'玄野武宏'},
 {id:'12s',group:'sales',style:'写真',title:'事業構想の概要説明',desc:'事業の背景、計画、進め方を整理して共有。',audience:'取引先・協力会社・社内の関係者',when:'打ち合わせ前の共有や説明会の補足',benefit:'事業概要の説明を揃え、打ち合わせを質疑と具体化に使える。',seconds:100.6,voice:'四国めたん'},
 {id:'05',group:'sales',style:'図解',title:'業務改善サービスの提案',desc:'課題と解決方法を約1分で整理。',audience:'商談相手・取引先',when:'商談前・提案資料と一緒に送付',benefit:'毎回のサービス概要説明を短縮し、具体的な相談へ。',seconds:68.8,voice:'玄野武宏'},
 {id:'01',group:'product',style:'図解',title:'予約管理アプリの使い方',desc:'予約の確認・変更・共有の手順。',audience:'アプリ導入企業・利用者',when:'初回利用時やヘルプページ',benefit:'基本操作の問い合わせや初期説明を軽減。',seconds:76.7,voice:'四国めたん'},
 {id:'04',group:'training',style:'図解',title:'商品の発送フロー',desc:'注文確認から出荷までを手順化。',audience:'EC・物流の担当スタッフ',when:'新人研修・業務手順の確認',benefit:'担当者ごとの説明のばらつきを抑える。',seconds:73.6,voice:'玄野武宏'},
 {id:'03',group:'customer',style:'図解',title:'カフェのモバイル注文',desc:'スマホからの注文方法を案内。',audience:'初回来店のお客様',when:'店頭QR・注文ページ',benefit:'注文方法の質問への対応を補助。',seconds:74.2,voice:'四国めたん'},
 {id:'02',group:'training',style:'図解',title:'新人研修マニュアル',desc:'初出勤の流れを短い動画で説明。',audience:'新入社員',when:'初日のオリエンテーション',benefit:'人事・教育担当者の共通説明を効率化。',seconds:69,voice:'玄野武宏'},
 {id:'06',group:'sales',style:'図解',title:'社内AIナレッジ検索',desc:'AI検索の特徴や情報活用を紹介。',audience:'導入検討者・社内担当者',when:'サービス紹介・導入説明時',benefit:'機能や利用イメージを短時間で共有。',seconds:74.2,voice:'四国めたん'}
];
