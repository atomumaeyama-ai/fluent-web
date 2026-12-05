// FLUENT 公式サイト 2026-11-17 改修：画面の文言（4言語）。en＝英語、ja＝日本語（確認用・ページ内の辞書）、zh＝簡体字、zh-Hant＝繁体字
// ここを直して `node _tools/build.mjs` を実行すると、index.html（英語）と zh-cn/・zh-tw/・ja/・ko/ が作り直される。
// 韓国語の翻訳表そのものは ko-dict.mjs（KO_T）が元。ここには韓国語のサービスの詳細とページ設定だけを置く。
// 方針：生活支援が中心。不動産は「ご希望に応じたご相談」までで、仲介を約束しない。免許番号・仲介手数料・料金は載せない。
//       法律・税務・医療・在留資格は、FLUENT が直接行わず、専門家を紹介・調整する表現にする。
const L = (en, ja, zh, hant) => ({ en, ja, zh, 'zh-Hant': hant });

export const TEXT = {
  // ---- ナビゲーション ----
  'nav.ai': L('AI Concierge', 'AIコンシェルジュ', 'AI 礼宾', 'AI 禮賓'),
  'nav.life': L('Life Support', '生活サポート', '生活支持', '生活支援'),
  'nav.concierge': L('Private Concierge', 'プライベートコンシェルジュ', '私人礼宾', '私人禮賓'),
  'nav.realestate': L('Real Estate', '不動産', '不动产', '不動產'),
  'nav.about': L('About', '概要', '关于', '關於'),
  'nav.contact': L('Contact', 'お問い合わせ', '联系我们', '聯絡我們'),
  'nav.cta': L('AI Concierge', 'AIコンシェルジュ', 'AI 礼宾', 'AI 禮賓'),

  // ---- ファーストビュー ----
  'hero.eyebrow': L('Tokyo · Relocation · Lifestyle', '東京・移住・ライフスタイル', '东京 · 移居 · 生活', '東京 · 移居 · 生活'),
  'hero.h1': L('Your Trusted Partner for Life in Japan.', '日本での暮らしに、<br>信頼できるパートナーを。', '您在日本生活的<br>可信赖伙伴。', '您在日本生活的<br>可信賴夥伴。'),
  'hero.sub': L('Private relocation and lifestyle support for international executives, families, and investors in Tokyo.',
    '東京へ赴任・移住される海外の経営者、ご家族、投資家のための、プライベートな移住・生活サポート。',
    '为来到东京的外籍企业高管、家庭与投资者，提供私人化的移居与生活支持。',
    '為來到東京的外籍企業高管、家庭與投資者，提供私人化的移居與生活支援。'),
  'hero.cta1': L('Talk to our AI Concierge', 'AIコンシェルジュに相談する', '咨询 AI 礼宾', '諮詢 AI 禮賓'),
  'hero.cta2': L('Our Services', 'サービス', '我们的服务', '我們的服務'),
  'ai.soon': L('Our AI Concierge opens soon. Until then, please write to hello@fluent.co.jp.',
    'AIコンシェルジュはまもなく公開します。それまでは hello@fluent.co.jp へご連絡ください。',
    'AI 礼宾即将开放。在此之前，请发送邮件至 hello@fluent.co.jp。',
    'AI 禮賓即將開放。在此之前，請來信 hello@fluent.co.jp。'),

  // ---- AI Concierge ----
  'ai.eyebrow': L('Fluent AI Concierge', 'Fluent AIコンシェルジュ', 'Fluent AI 礼宾', 'Fluent AI 禮賓'),
  'ai.h2': L('Begin with a quiet conversation.', 'まずは、落ち着いた対話から。', '从一次从容的对话开始。', '從一次從容的對話開始。'),
  'ai.lede': L('Tell our AI Concierge what you need, in English, Simplified or Traditional Chinese, or Japanese. It helps you sort out the steps for settling in Tokyo and suggests who to contact next.',
    '英語・中国語（簡体字・繁体字）・日本語で、AIコンシェルジュに困りごとをお話しください。東京での生活の立ち上げに必要な手順を整理し、次に相談する先をご案内します。',
    '请用英语、简体中文、繁体中文或日语，向 AI 礼宾说明您的需求。它会帮您梳理在东京安顿生活的步骤，并建议下一步应联系谁。',
    '請用英語、簡體中文、繁體中文或日語，向 AI 禮賓說明您的需求。它會協助您整理在東京安頓生活的步驟，並建議下一步應聯繫誰。'),
  'ai.p1t': L('Four languages', '4言語に対応', '支持四种语言', '支援四種語言'),
  'ai.p1d': L('English, Simplified Chinese, Traditional Chinese and Japanese.', '英語・簡体字・繁体字・日本語。', '英语、简体中文、繁体中文与日语。', '英語、簡體中文、繁體中文與日語。'),
  'ai.p2t': L('From AI to a person', 'AIから担当者へ', '从 AI 到真人', '從 AI 到真人'),
  'ai.p2d': L('When you would like to speak with someone, you can request a free 15-minute consultation with our team (daily, 10:00–20:00 Japan time).',
    '担当者と話したいときは、15分の無料相談をお申し込みいただけます（毎日10:00〜20:00・日本時間）。',
    '如需与真人沟通，可申请与我们团队进行 15 分钟免费咨询（每天 10:00–20:00，日本时间）。',
    '如需與真人溝通，可申請與我們團隊進行 15 分鐘免費諮詢（每天 10:00–20:00，日本時間）。'),
  'ai.p3t': L('Your information, only with your consent', '個人情報は同意のうえで', '个人信息仅在您同意后使用', '個人資訊僅在您同意後使用'),
  'ai.p3d': L('Your contact details are used only to respond to you. We never pass them to real estate companies or other third parties without your explicit consent.',
    '連絡先はご返信のためだけに使います。ご本人の明確な同意なく、不動産会社などの第三者へ渡すことはありません。',
    '您的联系方式仅用于回复您。未经您的明确同意，我们不会提供给不动产公司等任何第三方。',
    '您的聯絡方式僅用於回覆您。未經您的明確同意，我們不會提供給不動產公司等任何第三方。'),
  'ai.note': L('The AI Concierge offers general guidance only. It does not give legal, tax, medical or immigration advice; where needed, we introduce qualified professionals.',
    'AIコンシェルジュは一般的なご案内です。法律・税務・医療・在留資格の個別の判断は行わず、必要なときは資格を持つ専門家をご紹介します。',
    'AI 礼宾仅提供一般性指引，不提供法律、税务、医疗或签证方面的个别意见；如有需要，我们会为您介绍具备资格的专业人士。',
    'AI 禮賓僅提供一般性指引，不提供法律、稅務、醫療或簽證方面的個別意見；如有需要，我們會為您介紹具備資格的專業人士。'),
  'ai.cta': L('Open the AI Concierge', 'AIコンシェルジュを開く', '打开 AI 礼宾', '開啟 AI 禮賓'),
  'ai.soonLabel': L('Opening soon', 'まもなく公開', '即将开放', '即將開放'),

  // ---- 概要 ----
  'about.lede': L('FLUENT exists in the space between arriving and belonging. For international executives, families and investors, we coordinate the many threads of a new life in Japan, from paperwork and schooling to the daily rituals of home, so that arrival feels less like relocation and more like belonging.',
    'FLUENTは、「到着」と「なじむ」のあいだにある存在です。海外の経営者、ご家族、投資家の皆さまの日本での新しい暮らしを、手続きや学校から毎日の小さな習慣まで、一つひとつ整えます。移住が「引っ越し」ではなく「居場所」になるように。',
    'FLUENT 存在于“抵达”与“融入”之间。我们为外籍企业高管、家庭与投资者，协调在日本开启新生活的方方面面——从手续与子女教育，到居家的日常细节——让抵达不只是搬迁，而是归属。',
    'FLUENT 存在於「抵達」與「融入」之間。我們為外籍企業高管、家庭與投資者，協調在日本開啟新生活的方方面面——從手續與子女教育，到居家的日常細節——讓抵達不只是搬遷，而是歸屬。'),

  // ---- サービス ----
  'svc.lede': L('Life support first, and, if you wish, help with the home you will live in.',
    'まずは暮らしのサポートから。ご希望があれば、住まいのご相談も。',
    '以生活支持为先；如您希望，也可协助您考虑未来的住所。',
    '以生活支援為先；如您希望，也可協助您考慮未來的住所。'),
  'svc.1t': L('Relocation &amp; Life Support', '移住・生活サポート', '移居与生活支持', '移居與生活支援'),
  'svc.1d': L('Settling in, step by step: residence registration, banking, mobile, utilities, schools and access to healthcare, coordinated with you.',
    '住民登録、銀行、携帯電話、公共料金、学校、医療機関の利用まで。生活の立ち上げを、一つずつ一緒に進めます。',
    '一步一步安顿下来：住民登记、银行、手机、水电燃气、学校与就医，与您一同协调。',
    '一步一步安頓下來：住民登記、銀行、手機、水電瓦斯、學校與就醫，與您一同協調。'),
  'svc.2t': L('Private Lifestyle Concierge', 'プライベート・ライフスタイル・コンシェルジュ', '私人生活礼宾', '私人生活禮賓'),
  'svc.2d': L('Everyday support for you and your family: reservations, household arrangements, interpreting and local know-how, handled discreetly.',
    'ご本人とご家族の毎日のサポート。予約、住まいまわりの手配、通訳、地元ならではの情報まで、控えめにお手伝いします。',
    '为您与家人提供日常支持：预约、居家安排、口译与本地生活建议，低调而周到。',
    '為您與家人提供日常支援：預約、居家安排、口譯與在地生活建議，低調而周到。'),
  'svc.3t': L('Premium Leasing', '賃貸のご相談', '高端租赁咨询', '高端租賃諮詢'),
  'svc.3d': L('Guidance on renting a home in Tokyo, on request. Property introductions and lease contracts are handled by licensed real estate agents.',
    'ご希望に応じて、東京での賃貸住宅のご相談を承ります。物件の紹介と賃貸借契約は、宅地建物取引業の免許を持つ不動産会社が行います。',
    '如您希望，可为您提供东京租房方面的咨询。房源介绍与租赁合同由持有执照的不动产公司负责。',
    '如您希望，可為您提供東京租屋方面的諮詢。房源介紹與租賃契約由持有執照的不動產公司負責。'),
  'svc.4t': L('Property Acquisition', '購入のご相談', '购房咨询', '購屋諮詢'),
  'svc.4d': L('Thinking about buying in Tokyo? We can talk it through with you, on request. Brokerage and contracts are handled by licensed real estate agents.',
    '東京での住まいの購入をお考えなら、ご希望に応じてご相談を承ります。仲介と契約は、宅地建物取引業の免許を持つ不動産会社が行います。',
    '考虑在东京购房？如您希望，我们可以与您一起梳理。中介与签约由持有执照的不动产公司负责。',
    '考慮在東京購屋？如您希望，我們可以與您一起梳理。仲介與簽約由持有執照的不動產公司負責。'),
  'svc.5t': L('Professional Network', '専門家のご紹介', '专业人士网络', '專業人士網絡'),
  'svc.5d': L('For legal, tax, medical, visa and company-formation matters, we introduce qualified professionals and help you communicate with them. FLUENT does not provide these professional services itself.',
    '法律・税務・医療・在留資格・会社設立などは、資格を持つ専門家をご紹介し、やり取りをお手伝いします。FLUENTがこれらの専門業務を直接行うことはありません。',
    '法律、税务、医疗、签证及公司设立等事务，我们为您介绍具备资格的专业人士，并协助沟通。FLUENT 本身不提供这些专业服务。',
    '法律、稅務、醫療、簽證及公司設立等事務，我們為您介紹具備資格的專業人士，並協助溝通。FLUENT 本身不提供這些專業服務。'),

  // ---- プライベートコンシェルジュ（旧 Why FLUENT） ----
  'why.h2': L('Your private concierge<br>in Tokyo.', '東京での、<br>あなたのプライベートコンシェルジュ。', '您在东京的<br>私人礼宾。', '您在東京的<br>私人禮賓。'),
  'why.3d': L('Daily life, schooling, housing questions and introductions to specialists, held under a single, discreet relationship.',
    '暮らし、学校、住まいのご相談、専門家のご紹介まで。ひとつの控えめな関係の中でお引き受けします。',
    '日常生活、子女教育、住房问题与专业人士介绍，都在一段低调而专一的关系中完成。',
    '日常生活、子女教育、住房問題與專業人士介紹，都在一段低調而專一的關係中完成。'),
  'why.cP': L('Schools and education. Restaurants and reservations. The right neighbourhoods, the right people, the rhythm of the seasons. Culture, and the small courtesies that open doors.',
    '学校と教育。レストランと予約。合う街、合う人、季節のリズム。文化と、扉を開く小さな心づかい。',
    '学校与教育。餐厅与预约。合适的街区、合适的人、四季的节奏。文化，以及打开大门的细微礼节。',
    '學校與教育。餐廳與預約。合適的街區、合適的人、四季的節奏。文化，以及打開大門的細微禮節。'),
  'why.i1d': L('From nursery to IB, help finding the school that fits.', '保育園からIBまで、合う学校探しをお手伝いします。', '从幼儿园到 IB，协助寻找合适的学校。', '從幼兒園到 IB，協助尋找合適的學校。'),
  'why.i2d': L('Help with reservations at the places you would like to visit.', '行きたいお店の予約をお手伝いします。', '协助预约您想去的餐厅与场所。', '協助預約您想去的餐廳與場所。'),
  'why.i5t': L('Specialist Introductions', '専門家のご紹介', '专业人士介绍', '專業人士介紹'),
  'why.i5d': L('Lawyers, tax accountants and doctors you can trust.', '信頼できる弁護士・税理士・医師へ。', '值得信赖的律师、税理士与医生。', '值得信賴的律師、稅理士與醫師。'),
  'why.tag6': L('Specialists', '専門家', '专业人士', '專業人士'),
  'life.c3t': L('A table, thoughtfully chosen', '心をこめて選ぶ、ひとつの席', '用心挑选的一席', '用心挑選的一席'),

  // ---- チーム ----
  'team.m2d': L('Family relocation, schooling, daily life and long-term support for those settling in Tokyo.',
    'ご家族での移住、学校、日々の暮らし、そして東京に根を下ろす方への長期的なサポート。',
    '家庭迁居、子女教育、日常生活，以及为在东京安顿者提供的长期支持。',
    '家庭遷居、子女教育、日常生活，以及為在東京安頓者提供的長期支援。'),
  'team.network': L('Behind Yumi, a small FLUENT team supports you in English, Chinese and Japanese, together with a trusted network of qualified professionals.',
    'Yumiの後ろには、英語・中国語・日本語で対応するFLUENTの少人数のチームと、信頼できる有資格の専門家のネットワークがあります。',
    '在 Yumi 身后，是以英语、中文和日语为您服务的 FLUENT 小团队，以及值得信赖、具备资格的专业人士网络。',
    '在 Yumi 身後，是以英語、中文和日語為您服務的 FLUENT 小團隊，以及值得信賴、具備資格的專業人士網絡。'),

  // ---- 不動産 ----
  'prop.eyebrow': L('Real Estate', '不動産', '不动产', '不動產'),
  'prop.nh': L('Housing, when you need it.', '住まいのことも、必要なときに。', '住房问题，在您需要时。', '住房問題，在您需要時。'),
  'prop.nb': L('If you wish, we can talk through renting or buying a home in Tokyo as part of your relocation. Property brokerage and contracts are handled by licensed real estate agents; FLUENT does not act as a real estate broker. The images on this website are for illustration only and do not show properties currently available.',
    'ご希望があれば、移住のご相談の一部として、東京での賃貸・購入についてもお話を伺います。不動産の仲介と契約は宅地建物取引業の免許を持つ不動産会社が行い、FLUENTは仲介を行いません。このサイトの画像はイメージで、現在ご案内できる物件を示すものではありません。',
    '如您希望，我们可以在移居咨询中，一并与您探讨在东京租房或购房的问题。不动产中介与签约由持有执照的不动产公司负责，FLUENT 不从事不动产中介。本网站图片仅为意象，并非目前可提供的房源。',
    '如您希望，我們可以在移居諮詢中，一併與您探討在東京租屋或購屋的問題。不動產仲介與簽約由持有執照的不動產公司負責，FLUENT 不從事不動產仲介。本網站圖片僅為意象，並非目前可提供的房源。'),
  'prop.mch': L('Thinking about where to live?', '住まいのことで、お考えはありますか？', '正在考虑住在哪里？', '正在考慮住在哪裡？'),
  'prop.mcb': L('Ask our AI Concierge, or write to us.', 'AIコンシェルジュに相談するか、メールでご連絡ください。', '可咨询 AI 礼宾，或发邮件给我们。', '可諮詢 AI 禮賓，或來信與我們聯繫。'),
  'prop.mcbtn': L('Contact us', '相談する', '联系我们', '聯絡我們'),

  // ---- お問い合わせ ----
  'contact.eyebrow': L('Contact', 'お問い合わせ', '联系我们', '聯絡我們'),
  'contact.h2': L('How can we help?', 'どのようなご相談でしょうか。', '我们能为您做些什么？', '我們能為您做些什麼？'),
  'contact.lede': L('Start with our AI Concierge, or write to us directly. We reply in English, Chinese or Japanese.',
    'AIコンシェルジュから始めるか、メールで直接ご連絡ください。英語・中国語・日本語でお返事します。',
    '可先咨询 AI 礼宾，或直接发邮件给我们。我们会以英语、中文或日语回复。',
    '可先諮詢 AI 禮賓，或直接來信與我們聯繫。我們會以英語、中文或日語回覆。'),
  'contact.aiT': L('AI Concierge', 'AIコンシェルジュ', 'AI 礼宾', 'AI 禮賓'),
  'contact.aiD': L('Available in four languages. From there, you can request a free 15-minute consultation with our team.',
    '4言語に対応。そこから担当者との15分の無料相談もお申し込みいただけます。',
    '支持四种语言，并可由此申请与我们团队的 15 分钟免费咨询。',
    '支援四種語言，並可由此申請與我們團隊的 15 分鐘免費諮詢。'),
  'contact.mailT': L('Email', 'メール', '电子邮件', '電子郵件'),
  'contact.mailD': L('Write to us at any time. Please do not send passport, residence card or bank details by email.',
    'いつでもご連絡ください。パスポート・在留カード・口座の情報は、メールで送らないでください。',
    '欢迎随时来信。请勿通过邮件发送护照、在留卡或银行账户信息。',
    '歡迎隨時來信。請勿透過電子郵件傳送護照、在留卡或銀行帳戶資訊。'),
  'contact.mailBtn': L('Write to us', 'メールを書く', '写邮件', '寫郵件'),
  'contact.consent': L('We use your details only to respond to your enquiry, and never pass them to real estate companies or other third parties without your explicit consent. See our <a href="{privacy}">Privacy Policy</a>.',
    'いただいた情報は、お問い合わせへの返信のためだけに使い、ご本人の明確な同意なく不動産会社などの第三者へ渡すことはありません。詳しくは<a href="{privacy}">プライバシーポリシー</a>をご覧ください。',
    '您的信息仅用于回复您的咨询，未经您的明确同意，绝不会提供给不动产公司等任何第三方。详情请参阅<a href="{privacy}">隐私政策</a>。',
    '您的資訊僅用於回覆您的諮詢，未經您的明確同意，絕不會提供給不動產公司等任何第三方。詳情請參閱<a href="{privacy}">隱私權政策</a>。'),
  'mcta': L('AI Concierge', 'AIコンシェルジュ', 'AI 礼宾', 'AI 禮賓'),

  // ---- フッター ----
  'foot.tagline': L('Your trusted partner for life in Japan.', '日本での暮らしの、信頼できるパートナー。', '您在日本生活的可信赖伙伴。', '您在日本生活的可信賴夥伴。'),
  'foot.parent': L('FLUENT is a service brand of LEVEL U Inc. (株式会社LEVEL U).', 'FLUENTは株式会社LEVEL Uのサービスブランドです。', 'FLUENT 是株式会社LEVEL U（LEVEL U Inc.）旗下的服务品牌。', 'FLUENT 是株式會社LEVEL U（LEVEL U Inc.）旗下的服務品牌。'),
  // 株式会社LEVEL U の所在地（2026-11-17 本人確認）
  'foot.addr': L('8F Tri-Seven Roppongi, 7-7-7 Roppongi, Minato-ku, Tokyo 106-0032, Japan', '〒106-0032 東京都港区六本木7-7-7 トライセブン六本木8階', '〒106-0032 东京都港区六本木7-7-7 Tri-Seven六本木 8楼', '〒106-0032 東京都港區六本木7-7-7 Tri-Seven六本木 8樓'),
  'foot.broker': L('FLUENT and LEVEL U Inc. are not licensed real estate brokers and do not act as real estate brokers. Real estate transactions are handled by licensed real estate agents.',
    'FLUENT（株式会社LEVEL U）は宅地建物取引業者ではなく、不動産の仲介は行いません。不動産の取引は、宅地建物取引業の免許を持つ不動産会社が行います。',
    'FLUENT（株式会社LEVEL U）并非持牌不动产业者，不从事不动产中介。不动产交易由持有执照的不动产公司负责。',
    'FLUENT（株式會社LEVEL U）並非持牌不動產業者，不從事不動產仲介。不動產交易由持有執照的不動產公司負責。'),
  'foot.img': L('Photographs and images are for illustration only.', '掲載の写真・画像はイメージです。', '所载照片与图片仅供参考。', '所載照片與圖片僅供參考。'),
  'foot.e2': L('AI Concierge', 'AIコンシェルジュ', 'AI 礼宾', 'AI 禮賓'),
  'foot.e3': L('Private Concierge', 'プライベートコンシェルジュ', '私人礼宾', '私人禮賓'),
  'foot.e4': L('Real Estate', '不動産', '不动产', '不動產'),
  'foot.s1': L('Relocation &amp; Life Support', '移住・生活サポート', '移居与生活支持', '移居與生活支援'),
  'foot.s2': L('Lifestyle Concierge', 'ライフスタイル・コンシェルジュ', '生活礼宾', '生活禮賓'),
  'foot.s3': L('Leasing', '賃貸のご相談', '租赁咨询', '租賃諮詢'),
  'foot.s4': L('Acquisition', '購入のご相談', '购房咨询', '購屋諮詢'),
  'foot.s5': L('Professional Network', '専門家のご紹介', '专业人士网络', '專業人士網絡'),
  'foot.c1': L('Contact', 'お問い合わせ', '联系我们', '聯絡我們'),
  'foot.privacy': L('Privacy Policy', 'プライバシーポリシー', '隐私政策', '隱私權政策'),
  'foot.copy': L('© FLUENT · LEVEL U Inc.', '© FLUENT・株式会社LEVEL U', '© FLUENT · 株式会社LEVEL U', '© FLUENT · 株式會社LEVEL U'),
};

// 使わなくなったキー（8つあったサービスの6〜8、旧フッターの文、旧ナビ）
export const REMOVE = ['svc.6t', 'svc.6d', 'svc.7t', 'svc.7d', 'svc.8t', 'svc.8d', 'nav.services', 'nav.why', 'nav.team', 'nav.tokyo', 'nav.enquire', 'prop.forsale', 'prop.forlease', 'prop.enquire', 'prop.lede'];

// サービスの詳細（クリックで開く窓）
const D = (lead, list) => ({ lead, list });
export const SVC_DETAIL = {
  en: { labels: { included: 'What’s included', cta: 'Ask about this', close: 'Close' }, items: {
    1: D('Our team helps you through your first weeks and months in Tokyo, coordinating appointments and paperwork with you, in your language.', ['Residence registration and My Number procedures, together with you at the ward office', 'Bank account, mobile phone and utilities', 'Schools and childcare: research and visits', 'Finding clinics and hospitals that suit you']),
    2: D('Discreet, everyday help for you and your family, so that life in Tokyo runs smoothly.', ['Restaurant and event reservations', 'Housekeeping, cleaning and other home arrangements', 'Interpreting for appointments and daily errands', 'Local know-how: neighbourhoods, culture and seasons']),
    3: D('If you are planning to rent, we can help you think through areas, budget and timing. Property introductions and lease contracts are handled by licensed real estate agents; FLUENT does not act as a real estate broker.', ['Areas that suit your family and commute', 'Typical move-in costs and documents', 'How guarantor companies work', 'Planning your move-in']),
    4: D('Buying a home in Japan has its own steps. We can help you understand the process and prepare. Brokerage and contracts are handled by licensed real estate agents; FLUENT does not act as a real estate broker.', ['An overview of the buying process in Japan', 'Preparing questions for agents and professionals', 'Introductions to tax and legal professionals', 'Planning life around your new home']),
    5: D('Some matters require a licensed professional. We introduce qualified professionals and help with communication. Their services and fees are agreed directly between you and them.', ['Lawyers', 'Tax accountants', 'Doctors and dentists', 'Visa and company-formation specialists (where available)']) } },
  ja: { labels: { included: '内容', cta: 'このサービスについて相談する', close: '閉じる' }, items: {
    1: D('東京での最初の数週間・数か月を、担当者があなたの言語でサポートします。手続きや予約を一緒に整理し、進めます。', ['区役所での住民登録・マイナンバーの手続き（ご本人と一緒に）', '銀行口座・携帯電話・公共料金', '学校・保育の情報収集と見学', 'ご希望に合う医療機関探し']),
    2: D('ご本人とご家族の毎日が、東京でなめらかに回るよう、控えめにお手伝いします。', ['レストラン・イベントの予約', '家事代行・清掃など住まいまわりの手配', '手続きや日常の用事での通訳', '地域・文化・季節の暮らし方の情報']),
    3: D('賃貸をお考えなら、エリア・ご予算・時期の整理をお手伝いします。物件の紹介と賃貸借契約は宅地建物取引業の免許を持つ不動産会社が行い、FLUENTは仲介を行いません。', ['ご家族や通勤に合うエリアの整理', '入居時の一般的な費用と必要書類', '保証会社の仕組み', '入居までの段取り']),
    4: D('日本での住まいの購入には、独自の手順があります。流れの理解と準備をお手伝いします。仲介と契約は宅地建物取引業の免許を持つ不動産会社が行い、FLUENTは仲介を行いません。', ['日本での購入の流れの概要', '不動産会社や専門家への質問の準備', '税務・法律の専門家のご紹介', '新しい住まいを中心にした暮らしの準備']),
    5: D('専門の資格が必要なことは、専門家をご紹介し、やり取りをお手伝いします。業務の内容と費用は、ご本人と専門家の間で直接決まります。', ['弁護士', '税理士', '医師・歯科医師', '在留資格・会社設立の専門家（ご紹介できる場合）']) } },
  zh: { labels: { included: '服务内容', cta: '咨询此服务', close: '关闭' }, items: {
    1: D('我们的团队以您的语言，协助您度过在东京的最初几周与几个月，与您一同整理并推进各项手续与预约。', ['在区役所办理住民登记与个人编号手续（陪同您本人）', '银行账户、手机与水电燃气', '学校与托育的信息收集与参观', '寻找适合您的诊所与医院']),
    2: D('低调而贴心地为您与家人提供日常协助，让东京的生活顺畅运转。', ['餐厅与活动预约', '家政、清洁等居家安排', '手续办理与日常事务的口译', '街区、文化与四季的本地生活信息']),
    3: D('如您计划租房，我们可协助您梳理区域、预算与时间安排。房源介绍与租赁合同由持有执照的不动产公司负责，FLUENT 不从事不动产中介。', ['适合家庭与通勤的区域', '入住时的一般费用与所需文件', '担保公司的运作方式', '入住前的安排']),
    4: D('在日本购房有其特有的流程。我们协助您了解流程并做好准备。中介与签约由持有执照的不动产公司负责，FLUENT 不从事不动产中介。', ['日本购房流程概览', '准备向不动产公司与专业人士提出的问题', '介绍税务与法律专业人士', '围绕新居的生活准备']),
    5: D('需要专业资格的事务，我们为您介绍具备资格的专业人士，并协助沟通。服务内容与费用由您与专业人士直接约定。', ['律师', '税理士（税务师）', '医生与牙医', '签证与公司设立专业人士（视情况而定）']) } },
  'zh-Hant': { labels: { included: '服務內容', cta: '諮詢此服務', close: '關閉' }, items: {
    1: D('我們的團隊以您的語言，協助您度過在東京的最初幾週與幾個月，與您一同整理並推進各項手續與預約。', ['在區役所辦理住民登記與個人編號手續（陪同您本人）', '銀行帳戶、手機與水電瓦斯', '學校與托育的資訊收集與參觀', '尋找適合您的診所與醫院']),
    2: D('低調而貼心地為您與家人提供日常協助，讓東京的生活順暢運轉。', ['餐廳與活動預約', '家事、清潔等居家安排', '手續辦理與日常事務的口譯', '街區、文化與四季的在地生活資訊']),
    3: D('如您計劃租屋，我們可協助您整理區域、預算與時間安排。房源介紹與租賃契約由持有執照的不動產公司負責，FLUENT 不從事不動產仲介。', ['適合家庭與通勤的區域', '入住時的一般費用與所需文件', '保證公司的運作方式', '入住前的安排']),
    4: D('在日本購屋有其特有的流程。我們協助您了解流程並做好準備。仲介與簽約由持有執照的不動產公司負責，FLUENT 不從事不動產仲介。', ['日本購屋流程概覽', '準備向不動產公司與專業人士提出的問題', '介紹稅務與法律專業人士', '圍繞新居的生活準備']),
    5: D('需要專業資格的事務，我們為您介紹具備資格的專業人士，並協助溝通。服務內容與費用由您與專業人士直接約定。', ['律師', '稅理士（稅務師）', '醫師與牙醫', '簽證與公司設立專業人士（視情況而定）']) } },
  ko: {
    "labels": {
      "included": "포함 내용",
      "cta": "이 서비스 문의하기",
      "close": "닫기"
    },
    "items": {
      "1": {
        "lead": "저희 팀이 고객님의 언어로, 도쿄에서의 처음 몇 주와 몇 달을 함께하며 예약과 서류 절차를 고객님과 함께 조율합니다.",
        "list": [
          "구청에서의 주민 등록과 마이넘버 절차(고객님과 함께 동행)",
          "은행 계좌, 휴대전화, 공과금",
          "학교와 보육: 정보 수집과 방문",
          "고객님께 맞는 진료소와 병원 찾기"
        ]
      },
      "2": {
        "lead": "도쿄에서의 생활이 원활하게 흘러가도록, 고객님과 가족을 위한 정중하고 일상적인 도움을 드립니다.",
        "list": [
          "레스토랑과 이벤트 예약",
          "가사·청소 등 주거 관련 준비",
          "약속과 일상 용무를 위한 통역",
          "지역 정보: 동네, 문화, 계절"
        ]
      },
      "3": {
        "lead": "임대를 계획 중이시라면, 지역과 예산, 시기를 함께 정리해 드릴 수 있습니다. 매물 소개와 임대차 계약은 면허를 보유한 부동산 회사가 담당하며, FLUENT는 부동산 중개를 하지 않습니다.",
        "list": [
          "가족과 통근에 맞는 지역",
          "일반적인 입주 비용과 필요 서류",
          "보증 회사 제도의 이해",
          "입주 준비 계획"
        ]
      },
      "4": {
        "lead": "일본에서 집을 구입하는 데에는 고유한 절차가 있습니다. 그 과정을 이해하고 준비하실 수 있도록 도와드립니다. 중개와 계약은 면허를 보유한 부동산 회사가 담당하며, FLUENT는 부동산 중개를 하지 않습니다.",
        "list": [
          "일본의 매입 절차 개요",
          "부동산 회사와 전문가에게 할 질문 준비",
          "세무·법률 전문가 소개",
          "새 집을 중심으로 한 생활 준비"
        ]
      },
      "5": {
        "lead": "어떤 사항은 자격을 갖춘 전문가가 필요합니다. 자격 보유 전문가를 소개하고 소통을 도와드립니다. 서비스와 비용은 고객님과 전문가가 직접 정합니다.",
        "list": [
          "변호사",
          "세무사",
          "의사와 치과의사",
          "비자·회사 설립 전문가(소개 가능한 경우)"
        ]
      }
    }
  }
};

// ページごとの設定（頭の情報・言語・プライバシーポリシーの場所）
export const PAGES = {
  en: { dir: '', dictLang: 'en', htmlLang: 'en', ogLocale: 'en_US', conciergeLang: 'en', privacy: '/privacy/',
    title: 'FLUENT | Relocation & Lifestyle Concierge in Tokyo',
    desc: 'Private relocation and lifestyle support for international executives, families and investors in Tokyo, in English, Chinese and Japanese. Start with the Fluent AI Concierge.',
    keywords: 'Tokyo relocation, relocation support Tokyo, moving to Tokyo, expat life support Japan, lifestyle concierge Tokyo, Tokyo concierge for executives, settling in Tokyo' },
  'zh-cn': { dir: 'zh-cn/', dictLang: 'zh', htmlLang: 'zh-Hans', ogLocale: 'zh_CN', conciergeLang: 'hans', privacy: '/zh-cn/privacy/',
    title: 'FLUENT | 东京移居与生活礼宾服务',
    desc: '为来到东京的外籍企业高管、家庭与投资者，提供私人化的移居与生活支持。支持英语、中文与日语，可先咨询 FLUENT AI 礼宾。',
    keywords: '东京 移居, 日本 生活支持, 东京 生活礼宾, 外派 东京, 移居日本 手续, 东京 安家' },
  'zh-tw': { dir: 'zh-tw/', dictLang: 'zh-Hant', htmlLang: 'zh-Hant', ogLocale: 'zh_TW', conciergeLang: 'hant', privacy: '/zh-tw/privacy/',
    title: 'FLUENT | 東京移居與生活禮賓服務',
    desc: '為來到東京的外籍企業高管、家庭與投資者，提供私人化的移居與生活支援。支援英語、中文與日語，可先諮詢 FLUENT AI 禮賓。',
    keywords: '東京 移居, 日本 生活支援, 東京 生活禮賓, 外派 東京, 移居日本 手續, 東京 安家' },
  ja: { dir: 'ja/', dictLang: 'ja', htmlLang: 'ja', ogLocale: 'ja_JP', conciergeLang: 'ja', privacy: '/ja/privacy/',
    title: 'FLUENT | 東京での移住・生活コンシェルジュ',
    desc: '東京へ赴任・移住される海外の経営者、ご家族、投資家のための、プライベートな移住・生活サポート。英語・中国語・日本語で対応し、まずは FLUENT AI コンシェルジュにご相談いただけます。',
    keywords: '東京 移住, 移住サポート 東京, 日本 生活サポート, 東京 生活コンシェルジュ, 東京 コンシェルジュ 経営者, 東京での新生活' },
  ko: { dir: 'ko/', dictLang: 'ko', htmlLang: 'ko', ogLocale: 'ko_KR', conciergeLang: 'en', privacy: '/ko/privacy/',
    title: 'FLUENT | 도쿄 이주·생활 컨시어지',
    desc: '도쿄로 이주하는 해외 경영자, 가족, 투자자를 위한 프라이빗 이주·생활 지원입니다. 영어, 중국어, 일본어로 제공되며, 먼저 FLUENT AI 컨시어지에게 상담하실 수 있습니다.',
    keywords: '도쿄 이주, 이주 지원 도쿄, 일본 생활 지원, 도쿄 생활 컨시어지, 도쿄 컨시어지 경영자, 도쿄 정착' },
};

// AI Concierge の入口。公開を承認するまでは open:false（ボタンは「まもなく公開」の案内になる）
export const CONCIERGE = { url: 'https://concierge.fluent.co.jp/', open: false };

// 日本語（確認用）の見出し：言葉の途中で改行しないよう、まとまりごとに区切る（.nw は折り返さない）
export const JA_PHRASED = {
 "hero.h1": "<span class=\"nw\">日本での</span><span class=\"nw\">暮らしに、</span><br><span class=\"nw\">信頼できる</span><span class=\"nw\">パートナーを。</span>",
 "ai.h2": "<span class=\"nw\">まずは、</span><span class=\"nw\">落ち着いた</span><span class=\"nw\">対話から。</span>",
 "svc.h2": "<span class=\"nw\">一つのパートナーが、</span><span class=\"nw\">すべての</span><span class=\"nw\">節目に。</span>",
 "band.t1": "<span class=\"nw\">知る者にこそ、</span><span class=\"nw\">東京は</span><span class=\"nw\">応える。</span>",
 "why.h2": "<span class=\"nw\">東京での、</span><br><span class=\"nw\">あなたの</span><span class=\"nw\">プライベート</span><span class=\"nw\">コンシェルジュ。</span>",
 "why.cH3": "<span class=\"nw\">住民が知るすべてを、</span><br><span class=\"nw\">到着したその日に、</span><span class=\"nw\">あなたへ。</span>",
 "life.h2": "<span class=\"nw\">住民が</span><span class=\"nw\">読み解く、</span><span class=\"nw\">この街。</span>",
 "prop.h2": "<span class=\"nw\">東京での</span><span class=\"nw\">暮らしの</span><span class=\"nw\">情景</span>",
 "about.h2": "<span class=\"nw\">不慣れな国での</span><span class=\"nw\">歩みに、</span><br><span class=\"nw\">ただ一つの、</span><span class=\"nw\">確かな手を。</span>",
 "team.h2": "<span class=\"nw\">人が、</span><span class=\"nw\">すべての</span><span class=\"nw\">始まり。</span>",
 "band.t2": "<span class=\"nw\">住む人の</span><span class=\"nw\">視点から、</span><span class=\"nw\">始める。</span>",
 "contact.h2": "<span class=\"nw\">どのような</span><span class=\"nw\">ご相談でしょうか。</span>",
 "svc.2t": "<span class=\"nw\">プライベート・</span><span class=\"nw\">ライフスタイル・</span><span class=\"nw\">コンシェルジュ</span>"
};

// 2026-11-18 瑛成さんの英語の修正（20項目・英語だけ。日本語・中国語は変えない）。見出しの改行（<br>）と about.statement の <em>home</em> は元の見た目どおり残す
export const EN_EISEI_20261118 = {
 "why.cEyebrow": "Local Expertise",
 "why.cH3": "Local insight to help you<br>feel at home from day one.",
 "why.1d": "Minato and Shibuya aren't just areas we serve. They're places we know firsthand. Our guidance comes from lived experience, not just property listings.",
 "why.2d": "We speak English, Japanese, and Chinese—and understand the local customs, etiquette, and unspoken rules that shape daily life in Tokyo.",
 "why.3d": "From daily life and schooling to housing questions and introductions to specialists, we coordinate everything through one trusted point of contact.",
 "why.4d": "Our clients value privacy. We handle introductions discreetly and respect your privacy at every step.",
 "why.i1d": "From nursery schools to International Baccalaureate (IB) programmes, we help you explore options that suit your family.",
 "why.i4d": "Introductions to international communities in Tokyo.",
 "why.i5d": "Introductions to qualified legal, tax, and medical professionals.",
 "why.i6d": "Traditions and seasonal events that shape life in Tokyo.",
 "life.h2": "Tokyo Through a Resident's Eyes",
 "life.lede": "Life in Tokyo is more than an address. It's shaped by everyday routines, changing seasons, and neighbourhood places known to those who live here.",
 "life.c2t": "Tokyo Through the Seasons",
 "about.h2": "Thoughtful Support for<br>Your New Life in Japan.",
 "about.statement": "Moving to Tokyo is more than a transaction. It's the beginning of a new chapter—one that shapes family life, work, education, and the everyday routines that make a place feel like <em>home</em>.",
 "team.lede": "We keep our team small by design, so you have a consistent point of contact from your first message onward.",
 "team.network": "Yumi works with a small FLUENT team that supports clients in English, Chinese, and Japanese, alongside a trusted network of qualified professionals.",
 "band.t2": "Your New Life in Tokyo Starts Here.",
 "contact.mailD": "Write to us at any time. Please don't send copies of your passport or residence card, or any bank account details, by email.",
 "foot.img": "Images are for illustrative purposes only."
};
