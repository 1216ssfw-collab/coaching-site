// ===== 共通データ =====
window.PORTAL_DATA = {
  articles: [
    {
      id: "a01", num: "01", cat: "self", catLabel: "自己肯定感",
      title: "「ちゃんとした母親」を降りたとき、自分に戻れた。",
      excerpt: "40代、2児の母。「いいお母さんでいなきゃ」の呪縛を手放した先にあったのは、意外にも家族との静かな対話だった。",
      client: "A.Hさん (30代)",
      coach: "菅谷 秀翔",
      coachId: "c01",
      date: "2026.03.18",
      readTime: "8 min",
      art: "rose",
      feature: true,
      tags: ["自己肯定感", "家族", "女性"]
    },
    {
      id: "a02", num: "02", cat: "career", catLabel: "働き方",
      title: "転職じゃなかった、必要だったのは「降りる勇気」。",
      excerpt: "キャリアを積むほど空虚になる感覚。肩書きを一度手放してみたら、やっと呼吸ができるようになった。",
      client: "R.Tさん (40代)", coach: "菅谷 秀翔", coachId: "c01",
      date: "2026.03.04", readTime: "12 min",
      art: "sage", tags: ["キャリア", "転職"]
    },
    {
      id: "a03", num: "03", cat: "relation", catLabel: "人間関係",
      title: "「嫌われたくない」を、やさしく手放していった半年間。",
      excerpt: "人に合わせすぎて自分が分からなくなっていた。NOを少しずつ言えるようになるまでの、対話の記録。",
      client: "M.Kさん (30代)", coach: "今村 葉子", coachId: "c02",
      date: "2026.02.22", readTime: "10 min",
      art: "warm", tags: ["人間関係", "自己肯定感"]
    },
    {
      id: "a04", num: "04", cat: "business", catLabel: "起業",
      title: "「好き」じゃなく、「許せないこと」から仕事が生まれた。",
      excerpt: "副業で悩み続けた3年間。やっと見つけた動機は「好きなこと」ではなかった、という気づき。",
      client: "Y.Sさん (40代)", coach: "吉岡 悠", coachId: "c03",
      date: "2026.02.08", readTime: "15 min",
      art: "olive", tags: ["起業", "キャリア"]
    },
    {
      id: "a05", num: "05", cat: "self", catLabel: "自己肯定感",
      title: "人生で初めて、「わたしはこれでいい」と言えた夜。",
      excerpt: "努力型で生きてきた30代会社員が、初めて自分を許すまで。その夜、静かに泣いたという話。",
      client: "K.Nさん (30代)", coach: "今村 葉子", coachId: "c02",
      date: "2026.01.28", readTime: "9 min",
      art: "cloud", tags: ["自己肯定感", "女性"]
    },
    {
      id: "a06", num: "06", cat: "relation", catLabel: "家族",
      title: "母との関係に、やっと線を引けるようになった。",
      excerpt: "「親不孝だろうか」と迷い続けた末に見つけた、やさしい距離の取り方。家族の物語。",
      client: "S.Oさん (40代)", coach: "菅谷 秀翔", coachId: "c01",
      date: "2026.01.14", readTime: "11 min",
      art: "terra", tags: ["家族", "人間関係"]
    },
    {
      id: "a07", num: "07", cat: "career", catLabel: "キャリア",
      title: "会社を辞めずに、自分の居場所を作りなおした。",
      excerpt: "辞めるか、続けるか。二択じゃなかった。いまの場所で呼吸ができるように変えていく、という選択肢。",
      client: "T.Hさん (30代)", coach: "吉岡 悠", coachId: "c03",
      date: "2025.12.28", readTime: "13 min",
      art: "mint", tags: ["キャリア", "働き方"]
    },
    {
      id: "a08", num: "08", cat: "self", catLabel: "将来の不安",
      title: "将来が不安すぎて眠れない夜に、やってみた小さなこと。",
      excerpt: "漠然とした未来への怖さを、手触りのある言葉に変えていくまで。焦らず、少しずつ。",
      client: "N.Mさん (20代)", coach: "今村 葉子", coachId: "c02",
      date: "2025.12.12", readTime: "7 min",
      art: "dusk", tags: ["将来の不安", "自己肯定感"]
    },
    {
      id: "a09", num: "09", cat: "business", catLabel: "起業",
      title: "起業したい、でも怖い。その両方を認めたら動けた。",
      excerpt: "矛盾した感情を持ったままでいい。その許可を、自分に出せるようになるまでの記録。",
      client: "J.Iさん (30代)", coach: "吉岡 悠", coachId: "c03",
      date: "2025.11.30", readTime: "10 min",
      art: "olive", tags: ["起業", "将来の不安"]
    }
  ],

  coaches: [
    {
      id: "c01", name: "菅谷 秀翔", nameEn: "Sugaya Shuto",
      role: "Life & Career Coach",
      tagline: "\"本当は、どうしたい？\" その問いに耳をすませる時間を。",
      bio: "会社員として10年働きながら自分自身と向き合ってきた経験から、いま悩みの渦中にいる方の気持ちに寄り添うコーチングを行う。",
      themes: ["自己肯定感", "キャリア", "ライフデザイン"],
      location: "東京 / オンライン",
      sessions: 240,
      years: 6,
      art: "warm",
      story: {
        title: "「がんばる」をやめたら、やっと\n自分の声が聞こえてきた。",
        excerpt: "10年の会社員生活で燃え尽きた夜、たった一人で決めた「休む」という選択。そこから生まれたコーチングへの道。",
        why: "正解を探し続けた10年間があったからこそ、いま目の前で迷っている方の隣に、静かに座っていたいと思う。",
        readTime: "9 min"
      }
    },
    {
      id: "c02", name: "今村 葉子", nameEn: "Imamura Yoko",
      role: "Emotion & Relationship Coach",
      tagline: "感情に名前をつけるところから、変化は始まる。",
      bio: "心理学の修士課程を経て、感情と人間関係に特化したコーチングを展開。女性クライアントからの支持が厚い。",
      themes: ["人間関係", "自己肯定感", "家族"],
      location: "京都 / オンライン",
      sessions: 320,
      years: 8,
      art: "rose",
      story: {
        title: "感情に名前をつけるだけで、\n世界は少しやさしくなった。",
        excerpt: "心理学の研究から臨床、そしてコーチングへ。「怒り」の奥にあったものと出会った日のこと。",
        why: "感情を抑える教育の中で育った私たちには、まず「気づく」時間が必要だと思っています。",
        readTime: "11 min"
      }
    },
    {
      id: "c03", name: "吉岡 悠", nameEn: "Yoshioka Yu",
      role: "Business & Founder Coach",
      tagline: "迷いを、戦略にする前に、まず言葉にする。",
      bio: "元起業家。3度の事業立ち上げを経て、30〜40代の独立・副業を考える方へのコーチングに注力する。",
      themes: ["起業", "キャリア", "将来の不安"],
      location: "福岡 / オンライン",
      sessions: 180,
      years: 5,
      art: "sage",
      story: {
        title: "3度の失敗で学んだ、\n「動機」を問いなおす技術。",
        excerpt: "起業家として3度の挫折。お金の話の前に、まず「なぜ」を聞くようになったのには理由がある。",
        why: "戦略は教えられる。でも、動機は自分で掘るしかない。その時間に寄り添うのが私の役割です。",
        readTime: "13 min"
      }
    },
    {
      id: "c04", name: "高瀬 なつ", nameEn: "Takase Natsu",
      role: "Wellbeing & Body Coach",
      tagline: "頭ばかりで考えないで、からだの声も聞こう。",
      bio: "ヨガインストラクターの経歴を持ち、からだと感情をつなぐアプローチを得意とする。",
      themes: ["自己肯定感", "ウェルビーイング"],
      location: "鎌倉 / オンライン",
      sessions: 150,
      years: 4,
      art: "mint",
      story: {
        title: "頭で考えすぎて動けない夜、\nからだが教えてくれたこと。",
        excerpt: "ヨガの指導を10年続けてきたからわかる、思考と感情をつなぐ「呼吸」の力について。",
        why: "からだの感覚を無視して、頭だけで決めようとすると、どこかで必ず無理がきてしまうから。",
        readTime: "8 min"
      }
    },
    {
      id: "c05", name: "藤原 慎一", nameEn: "Fujiwara Shinichi",
      role: "Executive & Leadership Coach",
      tagline: "\"リーダーらしさ\" の鎧を、一度降ろしてみる。",
      bio: "外資系企業の管理職を15年経験。リーダーの孤独と向き合うコーチングを提供。男性クライアントからの相談が多い。",
      themes: ["キャリア", "人間関係", "マネジメント"],
      location: "東京 / オンライン",
      sessions: 210,
      years: 7,
      art: "olive",
      story: {
        title: "「リーダーらしさ」の鎧が、\nいちばん重かった。",
        excerpt: "15年の管理職生活で身につけた正しさと、それを降ろしたときに見えた景色の話。",
        why: "弱さを見せてはいけない、という呪いから自由になれたとき、本当のマネジメントが始まりました。",
        readTime: "12 min"
      }
    },
    {
      id: "c07", name: "ROMI", nameEn: "Romi",
      reading: "ろみ",
      role: "Shichu-Suimei × Coaching for Moms",
      tagline: "ママが主役の人生へ導く、推命コーチ。",
      bio: "埼玉県在住、夫と息子2人と暮らすROMI。元看護師。育児と仕事の両立に悩んだ経験から、四柱推命とコーチングを組み合わせ、ママが自分らしく生きるためのサポートを行う。「ママだから」と諦めない人生設計を届けています。",
      themes: ["自己理解", "ママの働き方", "家族関係", "強み発見", "ライフデザイン"],
      location: "埼玉 / オンライン",
      sessions: 120,
      years: 3,
      art: "rose",
      photos: {
        portrait: "assets/coaches/romi/portrait-main.png",
        gallery: [
          "assets/coaches/romi/portrait-clean.png",
          "assets/coaches/romi/grid-elegant.png",
          "assets/coaches/romi/selfie-smile.png",
          "assets/coaches/romi/hands-gesture.png"
        ],
        story: [
          "assets/coaches/romi/wedding-1.jpg",
          "assets/coaches/romi/wedding-5.jpg",
          "assets/coaches/romi/wedding-2.jpg",
          "assets/coaches/romi/wedding-4.jpg",
          "assets/coaches/romi/wedding-3.jpg"
        ]
      },
      qualifications: ["四柱推命鑑定師", "ママファースト推命プロデューサー", "0-1ビジネスプロデューサー", "元看護師"],
      forWhom: [
        "「自分はこれからどうしたらいいんだろう」とモヤモヤしているママ",
        "自分の強みや本質を知り、自分らしく動き出したい人",
        "夫や子どもとの関係をもっと良くしたい人"
      ],
      values: [
        "ママ自身の幸せを真ん中に置くこと",
        "自分の本質を知り、自分を好きになること",
        "家族の違いを理解し、より大切に思える関係をつくること"
      ],
      voices: [
        { before: "自分の強みがわからず、これからどうしたらいいか迷っていた", after: "自分の本質を知ることで、やりたいことや進む方向が整理できた" },
        { before: "子どもの行動が理解できず、ついイライラしてしまっていた", after: "子どもの性質を知ることで、見守れるようになり、愛おしさが増した" },
        { before: "家族を優先しすぎて、自分の気持ちを後回しにしていた", after: "自分の望みに気づき、ママ自身の幸せも大切にしていいと思えた" }
      ],
      faq: [
        { q: "四柱推命が初めてでも大丈夫ですか？", a: "大丈夫です。専門用語を知らなくても、自分や家族の本質がわかるようにやさしくお伝えします。" },
        { q: "どんな悩みを相談できますか？", a: "自分の強み、働き方、家族との関係、子どもの理解、これからの生き方などをご相談いただけます。" },
        { q: "子どもや夫のことも見てもらえますか？", a: "はい。自分だけでなく、家族の本質を知ることで、関わり方のヒントが見つかります。" },
        { q: "コーチングと四柱推命の違いは何ですか？", a: "コーチングは心の中にある本音を引き出すもの。四柱推命は生まれ持った本質や性質を知るもの。両方を組み合わせることで、より深く自分を理解できます。" },
        { q: "どんな人に向いていますか？", a: "「ママだから」と自分を後回しにしてきた方、自分の強みを知りたい方、家族ともっと良い関係を築きたい方におすすめです。" }
      ],
      contact: {
        line: "https://lin.ee/RNNEtF8",
        instagram: "https://www.instagram.com/romi__1163",
        instagramHandle: "@romi__1163",
        ameblo: "https://ameblo.jp/110hiro-1163/entry-12804067306.html"
      },
      story: {
        title: "看護師を辞めて気づいた、\nママ自身の幸せが真ん中にある人生。",
        excerpt: "育児と仕事の両立に揺れた日々。コーチングと四柱推命に出会って、本来の自分を取り戻すまで。",
        why: "「ママだから」と諦めてきた人にこそ、自分を真ん中に置く生き方を届けたい。",
        readTime: "8 min",
        intro: "ROMIです。埼玉県で夫と息子2人と暮らしながら、四柱推命とコーチングを通して、ママが自分らしく生きるためのサポートをしています。\n\n以前は看護師として働いていましたが、育児と仕事の両立、通勤、働き方の制限に悩み、「これから自分はどうしたいのか」「自分の強みは何なのか」「家族とどう過ごしていきたいのか」とモヤモヤする時期がありました。そんなときに出会ったのが、コーチングと四柱推命です。\n\nコーチングでは自分の心と向き合い、四柱推命では自分や家族の本質を知ることで、「私は本来の自分を出せていなかったんだ」と気づきました。自分を知ることで心が軽くなり、子どもや家族への見方も変わりました。",
        whyLong: "育児や働き方に悩み、自分のこれからや強み、家族との関係についてモヤモヤしていた時期に、コーチングと四柱推命に出会ったことがきっかけです。\n\nコーチングでは心にたくさん質問を投げかけてもらい、自分の殻を破る体験をしました。四柱推命では、自分・夫・子どもの本質を知り、悩みの理由に納得できました。\n\nその経験から、同じように「自分はこれからどうしたらいい？」「強みって何？」「家族と良い関係でいたい」と感じているママをサポートしたいと思うようになりました。"
      }
    },
    {
      id: "c06", name: "川村 美由紀", nameEn: "Kawamura Miyuki",
      role: "Family & Parenting Coach",
      tagline: "母である前に、ひとりの人として。",
      bio: "子育て中の母親を中心に、家族関係と自己回復を扱うコーチング。当事者としての経験を活かしたあたたかい対話。",
      themes: ["家族", "自己肯定感", "女性"],
      location: "神戸 / オンライン",
      sessions: 260,
      years: 6,
      art: "dusk",
      story: {
        title: "「いいお母さん」の仮面を\n外した日に見えたもの。",
        excerpt: "3人の子どもを育てながら迷い続けた10年。「母である前にひとり」と気づくまでの長い道。",
        why: "お母さんが自分を大事にすることは、家族を大事にしないことではない、と伝えたいから。",
        readTime: "10 min"
      }
    }
  ],

  themes: [
    { slug: "self", label: "自己肯定感", desc: "自分を責めてしまう日々から、やさしく抜けていくためのヒント。", count: 12 },
    { slug: "career", label: "働き方・キャリア", desc: "「辞めるか、続けるか」の二択のあいだにある、第三の道を探す。", count: 9 },
    { slug: "relation", label: "人間関係", desc: "距離感・家族・恋愛。近すぎる関係を、静かにほどく対話。", count: 8 },
    { slug: "business", label: "起業・独立", desc: "動機を見つけなおす、小さくはじめる。不安と戦略の両輪で。", count: 7 },
    { slug: "future", label: "将来の不安", desc: "漠然とした怖さを、手触りのある言葉にしていく時間。", count: 6 },
    { slug: "family", label: "家族", desc: "親・子ども・パートナー。近しい関係との距離を見直す。", count: 5 }
  ]
};

// ===== Abstract wide placeholder (for 16:9-ish feature thumbs) =====
window.wideSceneSvg = function(type) {
  const palettes = {
    rose:  ["#f0dfd3", "#d9b9a5", "#a9836e", "#4a3a32"],
    sage:  ["#dfe5d9", "#9fae95", "#5f6e58", "#2f3a33"],
    warm:  ["#eadcc3", "#d0b48f", "#8a7356", "#2e2a24"],
    olive: ["#ddd6c7", "#a39982", "#6e6654", "#2e2a24"],
    cloud: ["#ece7dd", "#c1b7a3", "#837a6a", "#3a3530"],
    terra: ["#ecd2bb", "#ca8f6f", "#8a5a45", "#3d2a22"],
    mint:  ["#dce5d7", "#9cae95", "#5d7560", "#2e3a30"],
    dusk:  ["#ddd0d7", "#a38fa0", "#6c5a6b", "#322831"]
  };
  const p = palettes[type] || palettes.warm;
  const uid = "w" + Math.random().toString(36).slice(2, 8);
  return `
  <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sky_${uid}" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stop-color="${p[0]}"/>
        <stop offset="100%" stop-color="${p[1]}"/>
      </linearGradient>
      <linearGradient id="earth_${uid}" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stop-color="${p[2]}"/>
        <stop offset="100%" stop-color="${p[3]}"/>
      </linearGradient>
      <radialGradient id="sun_${uid}" cx="0.7" cy="0.28">
        <stop offset="0%" stop-color="rgba(255,240,210,0.7)"/>
        <stop offset="60%" stop-color="rgba(255,240,210,0.1)"/>
        <stop offset="100%" stop-color="rgba(255,240,210,0)"/>
      </radialGradient>
    </defs>
    <!-- sky -->
    <rect width="1600" height="900" fill="url(#sky_${uid})"/>
    <!-- sun / glow -->
    <rect width="1600" height="900" fill="url(#sun_${uid})"/>
    <!-- distant hills -->
    <path d="M 0 620 Q 200 540 400 580 Q 600 620 800 560 Q 1000 500 1200 550 Q 1400 600 1600 540 L 1600 900 L 0 900 Z" fill="${p[1]}" opacity="0.6"/>
    <path d="M 0 700 Q 250 640 500 680 Q 750 720 1000 660 Q 1250 600 1600 680 L 1600 900 L 0 900 Z" fill="${p[2]}" opacity="0.75"/>
    <!-- near ground -->
    <path d="M 0 780 Q 400 750 800 780 Q 1200 810 1600 770 L 1600 900 L 0 900 Z" fill="url(#earth_${uid})"/>
    <!-- solitary figure silhouette -->
    <g transform="translate(1100, 620)">
      <ellipse cx="0" cy="-10" rx="18" ry="22" fill="${p[3]}"/>
      <path d="M -25 100 Q -25 20 0 8 Q 25 20 25 100 Z" fill="${p[3]}"/>
    </g>
    <!-- tree silhouette -->
    <g transform="translate(220, 580)">
      <path d="M 0 200 L 0 40" stroke="${p[3]}" stroke-width="3" opacity="0.85"/>
      <ellipse cx="0" cy="20" rx="42" ry="50" fill="${p[3]}" opacity="0.85"/>
    </g>
    <!-- subtle grain lines -->
    <g opacity="0.08" stroke="${p[3]}" stroke-width="1">
      <line x1="0" y1="820" x2="1600" y2="820"/>
      <line x1="0" y1="850" x2="1600" y2="850"/>
    </g>
  </svg>`;
};

// ===== 共通SVG肖像 (art type) =====
window.portraitSvg = function(type) {
  const palettes = {
    rose:  ["#e8d5cc", "#c9a088", "#8a6a5c", "#3a2e27"],
    sage:  ["#d4ddd3", "#8d9b80", "#4e5a50", "#2f3a33"],
    warm:  ["#eadabf", "#c9a888", "#8a7a5c", "#2e2a24"],
    olive: ["#d6d0c4", "#9a9182", "#6b6355", "#2e2a24"],
    cloud: ["#ebe6de", "#bfb5a3", "#837a6a", "#3a3530"],
    terra: ["#e8cdb8", "#c78d6c", "#8a5a45", "#3d2a22"],
    mint:  ["#d5e0d4", "#9aaf9a", "#5d7560", "#2e3a30"],
    dusk:  ["#d9cfd7", "#a38fa0", "#6c5a6b", "#322831"]
  };
  const p = palettes[type] || palettes.warm;
  const uid = "uid" + Math.random().toString(36).slice(2, 8);
  return `
  <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg_${uid}" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stop-color="${p[0]}"/>
        <stop offset="100%" stop-color="${p[1]}"/>
      </linearGradient>
      <radialGradient id="glow_${uid}" cx="0.65" cy="0.3">
        <stop offset="0%" stop-color="rgba(255,245,220,0.55)"/>
        <stop offset="100%" stop-color="rgba(255,245,220,0)"/>
      </radialGradient>
    </defs>
    <rect width="400" height="500" fill="url(#bg_${uid})"/>
    <ellipse cx="200" cy="210" rx="108" ry="122" fill="${p[3]}" opacity="0.85"/>
    <ellipse cx="200" cy="222" rx="80" ry="95" fill="${p[0]}"/>
    <path d="M 120 170 Q 150 115 200 110 Q 265 115 285 175 Q 255 150 210 150 Q 170 150 140 185 Z" fill="${p[3]}"/>
    <path d="M 55 500 Q 55 365 200 335 Q 345 365 345 500 Z" fill="${p[2]}"/>
    <path d="M 200 335 L 180 385 L 200 410 L 220 385 Z" fill="${p[0]}" opacity="0.4"/>
    <rect width="400" height="500" fill="url(#glow_${uid})"/>
  </svg>`;
};

// ===== 共通コンポーネント注入 =====
window.renderPortalNav = function(activeHref) {
  const items = [
    { href: "index.html", label: "Home" },
    { href: "articles.html", label: "Interviews" },
    { href: "coaches.html", label: "Coaches" },
    { href: "articles.html#themes", label: "Themes" },
    { href: "#faq", label: "FAQ" }
  ];
  const ul = items.map(it => {
    const act = activeHref === it.href ? 'class="active"' : '';
    return `<li><a href="${it.href}" ${act}>${it.label}</a></li>`;
  }).join('');
  return `
  <nav class="portal-nav">
    <div class="portal-nav-inner">
      <a href="index.html" class="portal-brand">
        くうしる
        <small>KUU-SHIRU · COACHING MAGAZINE</small>
      </a>
      <ul>${ul}</ul>
      <div class="nav-right">
        <button class="search-btn" aria-label="Search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
        </button>
        <a href="#contact" class="nav-cta">無料相談</a>
      </div>
    </div>
  </nav>`;
};

window.renderPortalFooter = function() {
  return `
  <footer class="portal-footer">
    <div class="container wide">
      <div class="foot-grid">
        <div>
          <div class="foot-brand">くうしる</div>
          <p class="foot-tag">コーチングの「その先」を、静かに聞く。インタビューから始まる、対話のポータル。</p>
        </div>
        <div>
          <h5>Read</h5>
          <ul>
            <li><a href="articles.html">インタビュー</a></li>
            <li><a href="#">コラム</a></li>
            <li><a href="#">体験談</a></li>
          </ul>
        </div>
        <div>
          <h5>Discover</h5>
          <ul>
            <li><a href="coaches.html">コーチ一覧</a></li>
            <li><a href="#">テーマ別ガイド</a></li>
            <li><a href="#">Q&A</a></li>
          </ul>
        </div>
        <div>
          <h5>Contact</h5>
          <ul>
            <li><a href="#">お問い合わせ</a></li>
            <li><a href="#">掲載について</a></li>
            <li><a href="#">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div class="foot-bottom">
        <span>© 2026 KUU-SHIRU Magazine</span>
        <span>Privacy · Terms · Cookie</span>
      </div>
    </div>
  </footer>`;
};

// ===== ヘルパー =====
window.initReveal = function() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('shown'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
};

window.findArticle = id => window.PORTAL_DATA.articles.find(a => a.id === id);
window.findCoach = id => window.PORTAL_DATA.coaches.find(c => c.id === id);
