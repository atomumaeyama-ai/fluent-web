// 生活ガイドの元データ（唯一の元）。サイトの /guides/・index.json と、アプリの完了画面の一覧（app/scripts/sync-guides.mjs）はここから作る。
// 言語：en・zh（簡体字）・zh-Hant（繁体字）・ja（日本語・検索に載せない）。
// 公式情報で確かめた日（checked）は、内容を確かめ直したときだけ更新する。
// 2026-11-26 作成（MUSE版の文章を公式情報で直したもの）。2026-11-27 瑛成さんの英語の訂正6件・カテゴリの追加（銀行・携帯を admin にも）を反映。
// 2026-11-27 作業環境の入れ替わりで元のファイルが失われたため、公開前の完成品（スマホ確認用ページ）から内容を取り出して作り直した。
export const GUIDES_UPDATED = "2026-11-26";

export const GUIDE_UI = {
  "indexTitle": {
    "en": "Life in Japan guides",
    "zh": "日本生活指南",
    "zh-Hant": "日本生活指南",
    "ja": "日本の暮らしガイド"
  },
  "indexIntro": {
    "en": "Short, practical guides for people starting life in Japan, checked against official sources. Free to read and share.",
    "zh": "为在日本开始生活的人准备的简短实用指南，已对照官方信息核实。欢迎免费阅读和分享。",
    "zh-Hant": "為在日本開始生活的人準備的簡短實用指南，已對照官方資訊核實。歡迎免費閱讀和分享。",
    "ja": "日本で暮らし始める人のための、短く実用的なガイドです。公式情報で確認しています。自由に読んで、共有してください。"
  },
  "steps": {
    "en": "Next steps",
    "zh": "下一步",
    "zh-Hant": "下一步",
    "ja": "次にやること"
  },
  "sources": {
    "en": "Official sources",
    "zh": "官方信息来源",
    "zh-Hant": "官方資訊來源",
    "ja": "確認した公式情報"
  },
  "checked": {
    "en": "Last checked against official sources",
    "zh": "最后一次对照官方信息核实",
    "zh-Hant": "最後一次對照官方資訊核實",
    "ja": "公式情報で最後に確認した日"
  },
  "disclaimer": {
    "en": "General information only. Procedures and requirements vary by municipality, provider and your situation. This is not legal, tax, medical, or immigration advice for your individual situation; for decisions specific to you, consult a qualified specialist or the official office.",
    "zh": "以上为一般信息。手续和所需材料因自治体、服务商和个人情况而异，并非针对个人的法律、税务、医疗或签证建议。如需针对您个人的判断，请咨询有资质的专业人士或官方窗口。",
    "zh-Hant": "以上為一般資訊。手續和所需材料因自治體、服務商和個人情況而異，並非針對個人的法律、稅務、醫療或簽證建議。如需針對您個人的判斷，請諮詢有資質的專業人士或官方視窗。",
    "ja": "これは一般的な情報です。手続きや必要なものは、自治体・事業者・ご状況によって異なります。個別の法律・税金・医療・在留資格の助言ではありません。ご自身の判断が必要なときは、資格のある専門家や公的な窓口に相談してください。"
  },
  "ctaTitle": {
    "en": "Want a hand with this?",
    "zh": "需要帮忙吗？",
    "zh-Hant": "需要幫忙嗎？",
    "ja": "お手伝いが必要なら"
  },
  "ctaText": {
    "en": "FLUENT is a Tokyo team that helps international residents settle in: paperwork, appointments, and anything that requires Japanese. Tell us what you need in a 2-minute survey (no name or email needed). When you finish, you can request a free 15-minute online consultation: one per person, online only, no obligation.",
    "zh": "FLUENT是帮助外国居民在东京安顿生活的团队：手续、预约以及一切需要日语的事情。请通过约2分钟的问卷（无需姓名和邮箱）告诉我们您的需求。完成后可申请15分钟免费在线咨询：每人一次、仅限在线、无购买义务。",
    "zh-Hant": "FLUENT是幫助外國居民在東京安頓生活的團隊：手續、預約以及一切需要日語的事情。請透過約2分鐘的問卷（無需姓名和郵箱）告訴我們您的需求。完成後可申請15分鐘免費線上諮詢：每人一次、僅限線上、無購買義務。",
    "ja": "FLUENT は、日本で暮らす外国人の生活の立ち上げを支える東京のチームです。手続き・予約・日本語が必要なことを手伝います。約2分のアンケート（氏名・メール不要）で必要なことを教えてください。回答を終えた方は、15分の無料オンライン相談を申し込めます（お一人1回・オンラインのみ・購入の義務なし）。"
  },
  "ctaButton": {
    "en": "Take the 2-minute survey",
    "zh": "填写2分钟问卷",
    "zh-Hant": "填寫2分鐘問卷",
    "ja": "約2分のアンケートに答える"
  },
  "related": {
    "en": "Related guides",
    "zh": "相关指南",
    "zh-Hant": "相關指南",
    "ja": "関連するガイド"
  },
  "all": {
    "en": "All guides",
    "zh": "全部指南",
    "zh-Hant": "全部指南",
    "ja": "ガイドの一覧"
  },
  "home": {
    "en": "FLUENT home",
    "zh": "FLUENT 首页",
    "zh-Hant": "FLUENT 首頁",
    "ja": "FLUENT のトップ"
  },
  "appTitle": {
    "ja": "あなたへの無料生活ガイド",
    "en": "Your free guides",
    "zh": "为您准备的免费生活指南",
    "zh-Hant": "為您準備的免費生活指南"
  },
  "appLead": {
    "ja": "選んだ内容に合わせた短いガイドです。fluent.co.jp で開きます。",
    "en": "Based on what you chose, these short guides may help. They open on fluent.co.jp.",
    "zh": "根据您的选择，以下简短指南可能对您有帮助。将在 fluent.co.jp 打开。",
    "zh-Hant": "根據您的選擇，以下簡短指南可能對您有幫助。將在 fluent.co.jp 開啟。"
  },
  "appOpen": {
    "ja": "ガイドを読む",
    "en": "Read the guide",
    "zh": "阅读指南",
    "zh-Hant": "閱讀指南"
  },
  "unsure": {
    "ja": "まだ決めかねている方へ：まずは無料相談で話してみることもできます。",
    "en": "Not sure yet? You can talk it through first in the free consultation.",
    "zh": "还没决定？可以先通过免费咨询聊一聊。",
    "zh-Hant": "還沒決定？可以先透過免費諮詢聊一聊。"
  }
};

export const GUIDES = [
  {
    "slug": "first-14-days",
    "cats": [
      "relocation",
      "admin"
    ],
    "title": {
      "en": "Your first 14 days in Japan: address registration and health insurance",
      "zh": "来日后的前14天：住址登记与健康保险",
      "zh-Hant": "來日後的前14天：住址登記與健康保險",
      "ja": "来日して最初の14日間：住所の届出と健康保険"
    },
    "intro": {
      "en": "The first procedures after you move in have a 14-day deadline. Do them early — most other things depend on them.",
      "zh": "入住后最先要办的手续有14天的期限。很多其他手续都以此为前提，请尽早办理。",
      "zh-Hant": "入住後最先要辦的手續有14天的期限。很多其他手續都以此為前提，請儘早辦理。",
      "ja": "住み始めてから最初に行う手続きには、14日以内という期限があります。ほかの多くの手続きの前提になるので、早めに済ませましょう。"
    },
    "steps": [
      {
        "en": "Within 14 days of moving in, file a moving-in notification (tennyu todoke) at the city or ward office for your new address. Bring your residence card (or your passport if the card was not issued at the airport).",
        "zh": "入住后14天内，到新住址所在的市区町村政府办理迁入登记（转入届）。请携带在留卡（如在机场未领取在留卡，则携带护照）。",
        "zh-Hant": "入住後14天內，到新住址所在的市區町村政府辦理遷入登記（轉入屆）。請攜帶在留卡（如在機場未領取在留卡，則攜帶護照）。",
        "ja": "住み始めてから14日以内に、新しい住所の市区町村の役所へ転入届を出します。在留カード（空港で交付されなかった場合はパスポート）を持参します。"
      },
      {
        "en": "If you are not covered by your employer's health insurance, join National Health Insurance at the same office, also within 14 days. Ask about the National Pension at the same visit.",
        "zh": "如果不加入工作单位的健康保险，请在同一政府窗口加入国民健康保险（同样在14天内）。可在同一天一并咨询国民年金。",
        "zh-Hant": "如果不加入工作單位的健康保險，請在同一政府視窗加入國民健康保險（同樣在14天內）。可在同一天一併諮詢國民年金。",
        "ja": "勤務先の健康保険に入らない人は、同じ役所で国民健康保険に加入します（これも14日以内）。国民年金についても同じ日に確認しましょう。"
      },
      {
        "en": "Your My Number (individual number) is not given to you at the counter. A notice is sent later by registered mail that cannot be forwarded, so make sure your name is on your mailbox.",
        "zh": "个人编号（My Number）不会在窗口当场交给您。之后会以不可转寄的挂号信寄出通知书，请在信箱上写好姓名。",
        "zh-Hant": "個人編號（My Number）不會在視窗當場交給您。之後會以不可轉寄的掛號信寄出通知書，請在信箱上寫好姓名。",
        "ja": "マイナンバー（個人番号）は窓口では渡されません。後日、転送されない簡易書留で通知書が届くので、郵便受けに名前を出しておきましょう。"
      },
      {
        "en": "Ask for a copy of your certificate of residence (juminhyo) if you need one for a bank, phone or work procedure.",
        "zh": "如银行、手机或工作单位的手续需要，请领取住民票复印件。",
        "zh-Hant": "如銀行、手機或工作單位的手續需要，請領取住民票影印件。",
        "ja": "銀行・携帯電話・勤務先の手続きで必要なら、住民票の写しを取っておきましょう。"
      },
      {
        "en": "If you move again within Japan, file a move-out notice at your old office first (with a My Number card you can do this online), then register at the new office within 14 days.",
        "zh": "在日本国内搬家时，先在原住址政府办理迁出（持有个人编号卡可在线办理），再在14天内到新住址政府办理迁入。",
        "zh-Hant": "在日本國內搬家時，先在原住址政府辦理遷出（持有個人編號卡可線上辦理），再在14天內到新住址政府辦理遷入。",
        "ja": "国内で引っ越すときは、先に前の役所で転出届を出し（マイナンバーカードがあればオンラインでも可）、新しい役所で14日以内に転入届を出します。"
      }
    ],
    "sources": [
      {
        "name": {
          "en": "Ministry of Internal Affairs and Communications: Move in / Move out",
          "zh": "总务省：迁入／迁出（外国居民）",
          "zh-Hant": "總務省：遷入／遷出（外國居民）",
          "ja": "総務省「転入・転出」（外国人住民）"
        },
        "url": "https://www.soumu.go.jp/main_sosiki/jichi_gyousei/c-gyousei/zairyu/english/move-in_move-out.html"
      },
      {
        "name": {
          "en": "Immigration Services Agency: notification of place of residence",
          "zh": "出入国在留管理厅：住所申报",
          "zh-Hant": "出入國在留管理廳：住所申報",
          "ja": "出入国在留管理庁「住居地の届出」"
        },
        "url": "https://www.moj.go.jp/isa/content/001450969.pdf"
      },
      {
        "name": {
          "en": "Toshima City: National Health Insurance",
          "zh": "丰岛区：国民健康保险",
          "zh-Hant": "豐島區：國民健康保險",
          "ja": "豊島区「国民健康保険」"
        },
        "url": "https://www.city.toshima.lg.jp/info/en/insurance.html"
      },
      {
        "name": {
          "en": "Ministry of Internal Affairs and Communications: My Number notice",
          "zh": "总务省：个人编号通知书",
          "zh-Hant": "總務省：個人編號通知書",
          "ja": "総務省「個人番号通知書」"
        },
        "url": "https://www.soumu.go.jp/kojinbango_card/kojin_tsutisho.html"
      },
      {
        "name": {
          "en": "Digital Agency: online moving procedures",
          "zh": "数字厅：在线搬家手续",
          "zh-Hant": "數字廳：線上搬家手續",
          "ja": "デジタル庁「引越し手続オンラインサービス」"
        },
        "url": "https://www.digital.go.jp/policies/posts/moving_onestop_service"
      }
    ],
    "checked": "2026-11-26"
  },
  {
    "slug": "bank-account",
    "cats": [
      "relocation",
      "admin"
    ],
    "title": {
      "en": "Opening a bank account in Japan",
      "zh": "在日本开设银行账户",
      "zh-Hant": "在日本開設銀行賬戶",
      "ja": "日本で銀行口座を開く"
    },
    "intro": {
      "en": "Being refused by a bank in your first months is common. It's usually about how long you've lived here, nothing personal.",
      "zh": "刚来日本的几个月里被银行拒绝很常见。原因通常不是您本人，而是您在日本居住的时间。",
      "zh-Hant": "剛來日本的幾個月裡被銀行拒絕很常見。原因通常不是您本人，而是您在日本居住的時間。",
      "ja": "来日して最初の数か月に銀行で断られるのはよくあることです。理由はたいてい、あなた自身ではなく日本に住んでいる期間です。"
    },
    "steps": [
      {
        "en": "Most banks ask for your residence card with your current address, a Japanese phone number, and sometimes proof of work or school.",
        "zh": "大多数银行需要：记载现住址的在留卡、日本的电话号码，有时还需要工作或在学证明。",
        "zh-Hant": "大多數銀行需要：記載現住址的在留卡、日本的電話號碼，有時還需要工作或在學證明。",
        "ja": "多くの銀行では、今の住所が書かれた在留カード、日本の電話番号、場合によって勤務先や学校の証明を求められます。"
      },
      {
        "en": "People who have lived in Japan for less than six months are generally treated as non-residents for banking, so some banks will not open an account yet.",
        "zh": "在日本居住未满6个月的人，在银行手续上一般被视为\"非居民\"，部分银行暂时不能开户。",
        "zh-Hant": "在日本居住未滿6個月的人，在銀行手續上一般被視為\"非居民\"，部分銀行暫時不能開戶。",
        "ja": "日本に住んで6か月未満の人は、銀行の手続き上「非居住者」として扱われるのが一般的で、口座を作れない銀行もあります。"
      },
      {
        "en": "Japan Post Bank does not require six months of residence, but your period of stay must have more than three months left. You can apply in its app in English, Simplified Chinese or Vietnamese.",
        "zh": "邮政银行（ゆうちょ銀行）不要求居住满6个月，但在留期间必须还剩3个月以上。可通过其应用程序用英语、简体中文或越南语申请。",
        "zh-Hant": "郵政銀行（ゆうちょ銀行）不要求居住滿6個月，但在留期間必須還剩3個月以上。可透過其應用程式用英語、簡體中文或越南語申請。",
        "ja": "ゆうちょ銀行は6か月の居住を条件にしていませんが、在留期間の満了まで3か月より長く残っている必要があります。アプリで英語・中国語（簡体字）・ベトナム語の申込みができます。"
      },
      {
        "en": "State a clear purpose for the account, such as receiving your salary or paying rent. An unclear purpose is a common reason for refusal.",
        "zh": "请明确说明开户目的（如领取工资、支付房租）。目的不明确是被拒绝的常见原因之一。",
        "zh-Hant": "請明確說明開戶目的（如領取工資、支付房租）。目的不明確是被拒絕的常見原因之一。",
        "ja": "口座を作る目的（給与の受け取り、家賃の支払いなど）をはっきり伝えましょう。目的があいまいなことは、断られるよくある理由の一つです。"
      },
      {
        "en": "Banks may ask for your My Number for overseas transfers. After six months in Japan, ask to change an account opened as non-resident to resident.",
        "zh": "办理海外汇款时可能需要提供个人编号。来日满6个月后，请申请将以\"非居民\"身份开设的账户变更为\"居民\"。",
        "zh-Hant": "辦理海外匯款時可能需要提供個人編號。來日滿6個月後，請申請將以\"非居民\"身份開設的賬戶變更為\"居民\"。",
        "ja": "海外送金ではマイナンバーを求められることがあります。日本に来て6か月たったら、非居住者として作った口座を「居住者」に変更するよう申し出ましょう。"
      }
    ],
    "sources": [
      {
        "name": {
          "en": "Japan Post Bank: application flow for foreign nationals",
          "zh": "邮政银行：外国籍人士办理流程",
          "zh-Hant": "郵政銀行：外國籍人士辦理流程",
          "ja": "ゆうちょ銀行「手続きの流れ（外国籍の方）」"
        },
        "url": "https://www.jp-bank.japanpost.jp/app/tetsuzuki/app_tz_en-flow.html"
      },
      {
        "name": {
          "en": "Japan Post Bank: Yucho Tetsuzuki App",
          "zh": "邮政银行：手续应用程序",
          "zh-Hant": "郵政銀行：手續應用程式",
          "ja": "ゆうちょ銀行「ゆうちょ手続きアプリ」"
        },
        "url": "https://www.jp-bank.japanpost.jp/app/tetsuzuki/app_tz_en.html"
      },
      {
        "name": {
          "en": "Japan Post Bank: common reasons for declining an account",
          "zh": "邮政银行：拒绝开户的主要原因",
          "zh-Hant": "郵政銀行：拒絕開戶的主要原因",
          "ja": "ゆうちょ銀行「口座開設をお断りした主な理由」"
        },
        "url": "https://www.jp-bank.japanpost.jp/app/tetsuzuki/pdf/app_tz_en-caution-reasons.pdf"
      },
      {
        "name": {
          "en": "Immigration Services Agency: Guidebook on Living and Working",
          "zh": "出入国在留管理厅《生活·就业指南》",
          "zh-Hant": "出入國在留管理廳《生活·就業指南》",
          "ja": "出入国在留管理庁「生活・就労ガイドブック」"
        },
        "url": "https://www.moj.go.jp/isa/support/portal/guidebook_all.html"
      }
    ],
    "checked": "2026-11-26"
  },
  {
    "slug": "health-insurance-tax-pension",
    "cats": [
      "admin"
    ],
    "title": {
      "en": "Health insurance, pension and tax: the basics",
      "zh": "健康保险、养老金与税金的基础",
      "zh-Hant": "健康保險、養老金與稅金的基礎",
      "ja": "健康保険・年金・税金の基本"
    },
    "intro": {
      "en": "Most residents enroll in public health insurance and the public pension system and pay income tax and resident tax. Here is how it usually works.",
      "zh": "在日本居住的人大多要加入公共健康保险和养老金制度。以下是一般的运作方式。",
      "zh-Hant": "在日本居住的人大多要加入公共健康保險和養老金制度。以下是一般的運作方式。",
      "ja": "日本に住む人の多くは、公的な健康保険と年金に加入します。一般的な仕組みを説明します。"
    },
    "steps": [
      {
        "en": "Everyone living in Japan for more than three months must join public health insurance: either your employer's plan or National Health Insurance at the city office.",
        "zh": "在日本居住超过3个月的人必须加入公共健康保险：工作单位的保险，或市区町村的国民健康保险。",
        "zh-Hant": "在日本居住超過3個月的人必須加入公共健康保險：工作單位的保險，或市區町村的國民健康保險。",
        "ja": "日本に3か月を超えて住む人は、公的な健康保険に加入する必要があります。勤務先の保険か、市区町村の国民健康保険のどちらかです。"
      },
      {
        "en": "Since 2 December 2025, you see a doctor with a My Number card registered for health insurance, or a certificate of eligibility (shikaku kakuninsho) from your insurer. Old paper insurance cards can no longer be used.",
        "zh": "自2025年12月2日起，就医时需出示已登记为健康保险证的个人编号卡，或保险方寄送的资格确认书。以前的纸质保险证已不能使用。",
        "zh-Hant": "自2025年12月2日起，就醫時需出示已登記為健康保險證的個人編號卡，或保險方寄送的資格確認書。以前的紙質保險證已不能使用。",
        "ja": "2025年12月2日からは、健康保険証として登録したマイナンバーカード（マイナ保険証）か、保険者から届く資格確認書で受診します。従来の健康保険証は使えません。"
      },
      {
        "en": "Residents aged 20 to 59 are generally covered by the public pension: employees through their employer, others through the National Pension. Payment slips arrive by mail.",
        "zh": "20至59岁的居民原则上要加入公共养老金：公司职员通过工作单位加入，其他人加入国民年金。缴费单会邮寄到家。",
        "zh-Hant": "20至59歲的居民原則上要加入公共養老金：公司職員透過工作單位加入，其他人加入國民年金。繳費單會郵寄到家。",
        "ja": "20歳から59歳の人は、原則として公的年金に加入します。会社員は勤務先を通じて、それ以外の人は国民年金です。納付書は郵送で届きます。"
      },
      {
        "en": "Income tax is usually withheld from your salary. If you need to file a tax return, the period is normally 16 February to 15 March.",
        "zh": "所得税通常从工资中预扣。如需进行确定申告（报税），期间原则上为2月16日至3月15日。",
        "zh-Hant": "所得稅通常從工資中預扣。如需進行確定申告（報稅），期間原則上為2月16日至3月15日。",
        "ja": "所得税は、ふつう給与から差し引かれます。確定申告が必要な場合、期間は原則2月16日から3月15日です。"
      },
      {
        "en": "Open every letter from the city office or tax office and note the deadline. For your own situation, ask the tax office or a licensed tax accountant (zeirishi).",
        "zh": "市政府或税务署寄来的信件请务必拆阅并记下期限。涉及个人具体情况，请咨询税务署或税理士。",
        "zh-Hant": "市政府或稅務署寄來的信件請務必拆閱並記下期限。涉及個人具體情況，請諮詢稅務署或稅理士。",
        "ja": "役所や税務署からの郵便は必ず開けて、期限を書き留めましょう。ご自身の状況については、税務署か税理士に相談してください。"
      }
    ],
    "sources": [
      {
        "name": {
          "en": "Digital Agency: using your My Number card as a health insurance card",
          "zh": "数字厅：个人编号卡作为健康保险证使用",
          "zh-Hant": "數字廳：個人編號卡作為健康保險證使用",
          "ja": "デジタル庁「マイナンバーカードの健康保険証利用」"
        },
        "url": "https://www.digital.go.jp/policies/mynumber/insurance-card"
      },
      {
        "name": {
          "en": "Digital Agency: certificate of eligibility",
          "zh": "数字厅：资格确认书",
          "zh-Hant": "數字廳：資格確認書",
          "ja": "デジタル庁「資格確認書」"
        },
        "url": "https://www.digital.go.jp/policies/mynumber/insurance-card/optional-insured-status"
      },
      {
        "name": {
          "en": "Toshima City: National Health Insurance",
          "zh": "丰岛区：国民健康保险",
          "zh-Hant": "豐島區：國民健康保險",
          "ja": "豊島区「国民健康保険」"
        },
        "url": "https://www.city.toshima.lg.jp/info/en/insurance.html"
      },
      {
        "name": {
          "en": "National Tax Agency: information for individuals (English)",
          "zh": "国税厅（英语）",
          "zh-Hant": "國稅廳（英語）",
          "ja": "国税庁（英語）"
        },
        "url": "https://www.nta.go.jp/english/taxes/individual/index.htm"
      },
      {
        "name": {
          "en": "Immigration Services Agency: Guidebook on Living and Working",
          "zh": "出入国在留管理厅《生活·就业指南》",
          "zh-Hant": "出入國在留管理廳《生活·就業指南》",
          "ja": "出入国在留管理庁「生活・就労ガイドブック」"
        },
        "url": "https://www.moj.go.jp/isa/support/portal/guidebook_all.html"
      }
    ],
    "checked": "2026-11-26"
  },
  {
    "slug": "medical-care",
    "cats": [
      "medical"
    ],
    "title": {
      "en": "Getting medical care in Tokyo: what to bring and who to call",
      "zh": "在东京就医：携带物品与咨询电话",
      "zh-Hant": "在東京就醫：攜帶物品與諮詢電話",
      "ja": "東京で医療を受ける：持ち物と電話番号"
    },
    "intro": {
      "en": "Save these numbers and steps now, before you need them.",
      "zh": "请在需要之前，先保存这些电话号码和步骤。",
      "zh-Hant": "請在需要之前，先儲存這些電話號碼和步驟。",
      "ja": "必要になる前に、この番号と手順を保存しておきましょう。"
    },
    "steps": [
      {
        "en": "In an emergency, call 119 for an ambulance (free). In Tokyo, if you are not sure whether you need one, call #7119 (24 hours).",
        "zh": "紧急情况下拨打119叫救护车（免费）。在东京，如不确定是否需要救护车，可拨打#7119（24小时）咨询。",
        "zh-Hant": "緊急情況下撥打119叫救護車（免費）。在東京，如不確定是否需要救護車，可撥打#7119（24小時）諮詢。",
        "ja": "緊急のときは119番で救急車を呼べます（無料）。東京で救急車を呼ぶか迷ったときは、#7119（24時間）に相談できます。"
      },
      {
        "en": "To find a clinic that speaks your language in Tokyo, call the Tokyo Medical Information Service for Foreign Patients: 03-5285-8181 (every day 9:00–20:00; English, Chinese, Korean, Thai, Spanish).",
        "zh": "在东京寻找能用您的语言沟通的医疗机构，可拨打东京都外国人医疗信息服务：03-5285-8181（每天9:00–20:00，英语、中文、韩语、泰语、西班牙语）。",
        "zh-Hant": "在東京尋找能用您的語言溝通的醫療機構，可撥打東京都外國人醫療資訊服務：03-5285-8181（每天9:00–20:00，英語、中文、韓語、泰語、西班牙語）。",
        "ja": "東京で自分の言葉が通じる医療機関を探すときは、東京都の外国人向け医療情報サービス 03-5285-8181（毎日9時〜20時、英語・中国語・韓国語・タイ語・スペイン語）へ。"
      },
      {
        "en": "Bring your My Number card registered for health insurance, or your certificate of eligibility. With public insurance, most people pay 30% of the cost at the counter.",
        "zh": "请携带已登记为保险证的个人编号卡或资格确认书。有公共保险的话，多数人在窗口支付30%的费用。",
        "zh-Hant": "請攜帶已登記為保險證的個人編號卡或資格確認書。有公共保險的話，多數人在視窗支付30%的費用。",
        "ja": "マイナ保険証か資格確認書を持参します。公的な保険があれば、多くの人は窓口で費用の3割を支払います。"
      },
      {
        "en": "Start at a local clinic. Large hospitals can charge an extra fee (usually ¥7,000 or more) for a first visit without a referral letter.",
        "zh": "请先去附近的诊所。没有介绍信直接到大医院初诊，可能另外收取特别费用（原则上7,000日元以上）。",
        "zh-Hant": "請先去附近的診所。沒有介紹信直接到大醫院初診，可能另外收取特別費用（原則上7,000日元以上）。",
        "ja": "まずは近くの診療所へ。紹介状なしで大きな病院を初めて受診すると、別に特別な料金（原則7,000円以上）がかかることがあります。"
      },
      {
        "en": "Write down your symptoms, allergies and current medicines before you go, and keep your receipts.",
        "zh": "就诊前写下症状、过敏史和正在服用的药物，并保存好收据。",
        "zh-Hant": "就診前寫下症狀、過敏史和正在服用的藥物，並儲存好收據。",
        "ja": "受診の前に、症状・アレルギー・飲んでいる薬をメモし、領収書は保管しておきましょう。"
      }
    ],
    "sources": [
      {
        "name": {
          "en": "Tokyo Metropolitan Government: Medical Information Service for Foreign Patients",
          "zh": "东京都：外国人患者医疗信息服务",
          "zh-Hant": "東京都：外國人患者醫療資訊服務",
          "ja": "東京都保健医療局「外国人患者向け医療情報サービス」"
        },
        "url": "https://www.hokeniryo.metro.tokyo.lg.jp/iryo/iryo_hoken/medical_info_eng/himawari"
      },
      {
        "name": {
          "en": "Tokyo Fire Department: 119 calls in multiple languages",
          "zh": "东京消防厅：119多语言对应",
          "zh-Hant": "東京消防廳：119多語言對應",
          "ja": "東京消防庁「119番の多言語対応」"
        },
        "url": "https://www.tfd.metro.tokyo.lg.jp/eng/ts/sa/info_center.html"
      },
      {
        "name": {
          "en": "Tokyo Fire Department: #7119 Emergency Telephone Consultation Center",
          "zh": "东京消防厅：#7119急救咨询中心",
          "zh-Hant": "東京消防廳：#7119急救諮詢中心",
          "ja": "東京消防庁「救急相談センター #7119」"
        },
        "url": "https://www.tfd.metro.tokyo.lg.jp/ts/ems_e/page03.html"
      },
      {
        "name": {
          "en": "Digital Agency: using your My Number card as a health insurance card",
          "zh": "数字厅：个人编号卡作为健康保险证使用",
          "zh-Hant": "數字廳：個人編號卡作為健康保險證使用",
          "ja": "デジタル庁「マイナンバーカードの健康保険証利用」"
        },
        "url": "https://www.digital.go.jp/policies/mynumber/insurance-card"
      },
      {
        "name": {
          "en": "Ministry of Health, Labour and Welfare: extra fee at large hospitals without a referral",
          "zh": "厚生劳动省：选定疗养费",
          "zh-Hant": "厚生勞動省：選定療養費",
          "ja": "厚生労働省「選定療養費について」"
        },
        "url": "https://www.mhlw.go.jp/file/06-Seisakujouhou-10800000-Iseikyoku/0000056828.pdf"
      }
    ],
    "checked": "2026-11-26"
  },
  {
    "slug": "phone-internet",
    "cats": [
      "relocation",
      "admin"
    ],
    "title": {
      "en": "Getting a mobile number and internet in Japan",
      "zh": "在日本办理手机和网络",
      "zh-Hant": "在日本辦理手機和網路",
      "ja": "携帯電話とインターネットの契約"
    },
    "intro": {
      "en": "What you usually need for a contract, and what to check before you sign.",
      "zh": "签约一般需要的材料，以及签约前需要确认的事项。",
      "zh-Hant": "簽約一般需要的材料，以及簽約前需要確認的事項。",
      "ja": "契約に一般的に必要なものと、契約前に確認したいことです。"
    },
    "steps": [
      {
        "en": "A mobile contract usually needs your residence card, your registered address, and a Japanese bank account or credit card for payment. The name must match your residence card.",
        "zh": "办理手机合约通常需要在留卡、已登记的住址，以及用于付款的日本银行账户或信用卡。合约姓名须与在留卡一致。",
        "zh-Hant": "辦理手機合約通常需要在留卡、已登記的住址，以及用於付款的日本銀行賬戶或信用卡。合約姓名須與在留卡一致。",
        "ja": "携帯電話の契約には、ふつう在留カード、登録した住所、支払い用の日本の銀行口座かクレジットカードが必要です。名義は在留カードと同じにします。"
      },
      {
        "en": "Before you sign, check the contract period, cancellation fees and what support is available in English.",
        "zh": "签约前请确认合约期限、解约金以及是否有英语支持。",
        "zh-Hant": "簽約前請確認合約期限、解約金以及是否有英語支援。",
        "ja": "契約の前に、契約期間・解約金・英語でのサポートの有無を確認しましょう。"
      },
      {
        "en": "Low-cost plans (MVNOs) are cheaper, but their support may be in Japanese only.",
        "zh": "低价套餐（格安SIM）更便宜，但客服可能只有日语。",
        "zh-Hant": "低價套餐（格安SIM）更便宜，但客服可能只有日語。",
        "ja": "格安SIMなどの安いプランは料金が低い一方、サポートが日本語だけのことがあります。"
      },
      {
        "en": "For a short stay, or while you wait for a contract, a prepaid SIM or eSIM avoids a long commitment.",
        "zh": "短期停留或等待签约期间，可使用预付费SIM卡或eSIM，避免长期合约。",
        "zh-Hant": "短期停留或等待簽約期間，可使用預付費SIM卡或eSIM，避免長期合約。",
        "ja": "短期の滞在や契約までのつなぎには、プリペイドSIMやeSIMを使うと長期の契約を避けられます。"
      },
      {
        "en": "Home internet can take a few weeks to install. Apply as soon as your address is fixed.",
        "zh": "家庭网络开通可能需要几周时间。住址确定后请尽早申请。",
        "zh-Hant": "家庭網路開通可能需要幾周時間。住址確定後請儘早申請。",
        "ja": "自宅のインターネットは開通まで数週間かかることがあります。住所が決まったら早めに申し込みましょう。"
      }
    ],
    "sources": [
      {
        "name": {
          "en": "Immigration Services Agency: Guidebook on Living and Working",
          "zh": "出入国在留管理厅《生活·就业指南》",
          "zh-Hant": "出入國在留管理廳《生活·就業指南》",
          "ja": "出入国在留管理庁「生活・就労ガイドブック」"
        },
        "url": "https://www.moj.go.jp/isa/support/portal/guidebook_all.html"
      }
    ],
    "checked": "2026-11-26"
  },
  {
    "slug": "renting-a-home",
    "cats": [
      "housing"
    ],
    "title": {
      "en": "Renting a home in Japan: the basics",
      "zh": "在日本租房的基础知识",
      "zh-Hant": "在日本租房的基礎知識",
      "ja": "日本で住まいを借りるときの基本"
    },
    "intro": {
      "en": "Most rentals in Japan follow the same flow. Here is what to prepare and check before you sign.",
      "zh": "日本的租房大多按相同流程进行。以下是签约前需要准备和确认的事项。",
      "zh-Hant": "日本的租房大多按相同流程進行。以下是簽約前需要準備和確認的事項。",
      "ja": "日本の賃貸は、たいてい同じ流れで進みます。契約前に準備・確認したいことです。"
    },
    "steps": [
      {
        "en": "Prepare your passport, residence card, proof of income or employment (or enrolment, for students), and an emergency contact in Japan.",
        "zh": "准备护照、在留卡、收入或在职证明（学生为在学证明），以及日本国内的紧急联系人。",
        "zh-Hant": "準備護照、在留卡、收入或在職證明（學生為在學證明），以及日本國內的緊急聯絡人。",
        "ja": "パスポート、在留カード、収入や勤務先の証明（学生は在学証明）、日本国内の緊急連絡先を用意します。"
      },
      {
        "en": "Initial costs are often around four to six months' rent in total (deposit, key money, agency fee, guarantor company fee, fire insurance and the first month's rent). This is a common estimate, not a fixed rule.",
        "zh": "初期费用（押金、礼金、中介费、担保公司费用、火灾保险、首月房租等）合计通常约为4至6个月的房租。这是一般的参考，并非固定标准。",
        "zh-Hant": "初期費用（押金、禮金、中介費、擔保公司費用、火災保險、首月房租等）合計通常約為4至6個月的房租。這是一般的參考，並非固定標準。",
        "ja": "初期費用は、敷金・礼金・仲介手数料・保証会社の費用・火災保険・前家賃などを合わせて、家賃の4〜6か月分程度が一般的な目安です（決まった基準ではありません）。"
      },
      {
        "en": "Most rentals require a rent guarantee company; some accept a personal guarantor instead. Ask before you apply.",
        "zh": "多数房源需要使用房租担保公司，部分房源可用个人担保人代替。请在申请前确认。",
        "zh-Hant": "多數房源需要使用房租擔保公司，部分房源可用個人擔保人代替。請在申請前確認。",
        "ja": "多くの物件では家賃保証会社の利用が必要です。個人の連帯保証人で代えられる場合もあるので、申し込む前に確認しましょう。"
      },
      {
        "en": "Before signing, get the total move-in cost and the rules on cancellation, renewal and moving out in writing. Japan's housing ministry publishes a multilingual guidebook and checklists for renters.",
        "zh": "签约前请以书面形式确认入住总费用，以及解约、续约和退租的规定。国土交通省公开了多语言的租房指南和检查表。",
        "zh-Hant": "簽約前請以書面形式確認入住總費用，以及解約、續約和退租的規定。國土交通省公開了多語言的租房指南和檢查表。",
        "ja": "契約の前に、入居費用の総額と、解約・更新・退去のルールを書面で確認しましょう。国土交通省が多言語の部屋探しガイドブックとチェックシートを公開しています。"
      },
      {
        "en": "After moving in, you set up electricity, gas and water yourself, and follow the building's rules on garbage and noise.",
        "zh": "入住后需自行办理电、燃气和水的手续，并遵守楼内关于垃圾和噪音等的规定。",
        "zh-Hant": "入住後需自行辦理電、燃氣和水的手續，並遵守樓內關於垃圾和噪音等的規定。",
        "ja": "入居後は、電気・ガス・水道の手続きを自分で行い、ごみや音などの建物のルールを守ります。"
      }
    ],
    "sources": [
      {
        "name": {
          "en": "Ministry of Land, Infrastructure, Transport and Tourism: guidebook and checklists for foreign renters",
          "zh": "国土交通省：外国人租房指南与检查表",
          "zh-Hant": "國土交通省：外國人租房指南與檢查表",
          "ja": "国土交通省「外国人の民間賃貸住宅入居円滑化ガイドライン」・部屋探しのガイドブック"
        },
        "url": "https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000017.html"
      },
      {
        "name": {
          "en": "Immigration Services Agency: Guidebook on Living and Working",
          "zh": "出入国在留管理厅《生活·就业指南》",
          "zh-Hant": "出入國在留管理廳《生活·就業指南》",
          "ja": "出入国在留管理庁「生活・就労ガイドブック」"
        },
        "url": "https://www.moj.go.jp/isa/support/portal/guidebook_all.html"
      }
    ],
    "checked": "2026-11-26"
  },
  {
    "slug": "visa-work",
    "cats": [
      "legal"
    ],
    "title": {
      "en": "Work and your status of residence: key checks",
      "zh": "工作与在留资格：需要确认的要点",
      "zh-Hant": "工作與在留資格：需要確認的要點",
      "ja": "仕事と在留資格：確認しておきたいこと"
    },
    "intro": {
      "en": "What work you may do is defined by your status of residence. These are the basic checks — for your own case, ask a specialist.",
      "zh": "可从事的工作范围由在留资格决定。以下为基本确认事项，具体情况请咨询专业人士。",
      "zh-Hant": "可從事的工作範圍由在留資格決定。以下為基本確認事項，具體情況請諮詢專業人士。",
      "ja": "働ける範囲は在留資格で決まります。基本の確認事項です。ご自身の状況は専門家に相談してください。"
    },
    "steps": [
      {
        "en": "Work outside your status of residence, including some part-time jobs, needs permission to engage in an activity other than that permitted (shikakugai katsudo kyoka).",
        "zh": "从事在留资格范围以外的工作（包括部分兼职），需要取得资格外活动许可。",
        "zh-Hant": "從事在留資格範圍以外的工作（包括部分兼職），需要取得資格外活動許可。",
        "ja": "在留資格で認められた範囲の外の仕事（アルバイトを含む）をするには、資格外活動許可が必要です。"
      },
      {
        "en": "Check the expiry date on your residence card. If your period of stay is six months or longer, you can usually apply for an extension from about three months before it expires.",
        "zh": "请确认在留卡上的到期日。在留期间为6个月以上的人，原则上可在到期前约3个月开始申请更新。",
        "zh-Hant": "請確認在留卡上的到期日。在留期間為6個月以上的人，原則上可在到期前約3個月開始申請更新。",
        "ja": "在留カードの満了日を確認しましょう。在留期間が6か月以上の人は、原則として満了のおおむね3か月前から更新を申請できます。"
      },
      {
        "en": "On many work and study statuses, you must notify the Immigration Services Agency within 14 days when you leave or join an employer or school.",
        "zh": "持有多数工作和留学类在留资格的人，在离开或加入工作单位、学校时，须在14天内向出入国在留管理厅申报。",
        "zh-Hant": "持有多數工作和留學類在留資格的人，在離開或加入工作單位、學校時，須在14天內向出入國在留管理廳申報。",
        "ja": "多くの就労・留学の在留資格では、勤務先や学校を辞めたり新しく所属したりしたとき、14日以内に入管へ届け出る必要があります。"
      },
      {
        "en": "Your employer should enrol you in health insurance, pension and employment insurance where required. Ask for it in writing.",
        "zh": "工作单位应根据需要为您办理健康保险、养老金和雇佣保险。请以书面形式确认。",
        "zh-Hant": "工作單位應根據需要為您辦理健康保險、養老金和僱傭保險。請以書面形式確認。",
        "ja": "勤務先には、必要に応じて健康保険・年金・雇用保険への加入を手続きしてもらいます。書面で確認しましょう。"
      },
      {
        "en": "For your own case, contact the Immigration Services Agency's information centre (0570-013904) or a licensed specialist (an administrative scrivener or a lawyer).",
        "zh": "具体情况请咨询外国人在留综合信息中心（0570-013904），或行政书士、律师等专业人士。",
        "zh-Hant": "具體情況請諮詢外國人在留綜合資訊中心（0570-013904），或行政書士、律師等專業人士。",
        "ja": "ご自身のケースは、外国人在留総合インフォメーションセンター（0570-013904）や行政書士・弁護士に相談してください。"
      }
    ],
    "sources": [
      {
        "name": {
          "en": "Immigration Services Agency: application for extension of period of stay",
          "zh": "出入国在留管理厅：在留期间更新许可申请",
          "zh-Hant": "出入國在留管理廳：在留期間更新許可申請",
          "ja": "出入国在留管理庁「在留期間更新許可申請」"
        },
        "url": "https://www.moj.go.jp/isa/applications/procedures/16-3.html"
      },
      {
        "name": {
          "en": "Immigration Services Agency: notification about the organisation you belong to (activity)",
          "zh": "出入国在留管理厅：所属（活动）机构相关申报",
          "zh-Hant": "出入國在留管理廳：所屬（活動）機構相關申報",
          "ja": "出入国在留管理庁「所属（活動）機関に関する届出」"
        },
        "url": "https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri10_00014.html"
      },
      {
        "name": {
          "en": "Immigration Services Agency: notification about the organisation you belong to (contract)",
          "zh": "出入国在留管理厅：所属（合同）机构相关申报",
          "zh-Hant": "出入國在留管理廳：所屬（合同）機構相關申報",
          "ja": "出入国在留管理庁「所属（契約）機関に関する届出」"
        },
        "url": "https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri10_00015.html"
      },
      {
        "name": {
          "en": "Immigration Services Agency: Guidebook on Living and Working",
          "zh": "出入国在留管理厅《生活·就业指南》",
          "zh-Hant": "出入國在留管理廳《生活·就業指南》",
          "ja": "出入国在留管理庁「生活・就労ガイドブック」"
        },
        "url": "https://www.moj.go.jp/isa/support/portal/guidebook_all.html"
      }
    ],
    "checked": "2026-11-26"
  },
  {
    "slug": "school-childcare",
    "cats": [
      "family"
    ],
    "title": {
      "en": "School and childcare for children in Japan",
      "zh": "子女在日本的学校与保育",
      "zh-Hant": "子女在日本的學校與保育",
      "ja": "子どもの学校と保育"
    },
    "intro": {
      "en": "Apply for public schools and nurseries through the city office where you live.",
      "zh": "公立学校和保育园由您居住的市区町村负责办理。",
      "zh-Hant": "公立學校和保育園由您居住的市區町村負責辦理。",
      "ja": "公立の学校と保育園は、住んでいる市区町村が窓口です。"
    },
    "steps": [
      {
        "en": "Public elementary and junior high schools accept foreign children. Contact your city office or board of education to enrol; the school is usually decided by your address.",
        "zh": "公立小学和初中接收外国籍儿童。请向市区町村政府或教育委员会申请入学；学校通常按住址决定。",
        "zh-Hant": "公立小學和初中接收外國籍兒童。請向市區町村政府或教育委員會申請入學；學校通常按住址決定。",
        "ja": "公立の小・中学校は外国籍の子どもも受け入れています。市区町村の役所か教育委員会に申し込みます。学校はふつう住所で決まります。"
      },
      {
        "en": "Bring your child's residence card, your own ID, and school records from your home country if you have them.",
        "zh": "请携带孩子的在留卡、家长的身份证件，如有本国的学籍记录也请带上。",
        "zh-Hant": "請攜帶孩子的在留卡、家長的身份證件，如有本國的學籍記錄也請帶上。",
        "ja": "子どもの在留カード、保護者の本人確認書類、母国での学校の記録があれば持参します。"
      },
      {
        "en": "Licensed nurseries (hoikuen) need an application through the city office and proof of work or other need. Places are limited and deadlines are strict, so check early.",
        "zh": "认可保育园需通过市区町村申请，并提交工作等证明。名额有限、截止日期严格，请尽早确认。",
        "zh-Hant": "認可保育園需透過市區町村申請，並提交工作等證明。名額有限、截止日期嚴格，請儘早確認。",
        "ja": "認可保育園は、市区町村への申込みと就労などの証明が必要です。定員が限られ、締切も厳しいので早めに確認しましょう。"
      },
      {
        "en": "Ask about Japanese-language support at school. International schools are private and charge tuition.",
        "zh": "可询问学校是否提供日语支持。国际学校为私立，需缴纳学费。",
        "zh-Hant": "可詢問學校是否提供日語支援。國際學校為私立，需繳納學費。",
        "ja": "学校での日本語の支援について聞いてみましょう。インターナショナルスクールは私立で、授業料がかかります。"
      },
      {
        "en": "School lunches, materials and trips may have separate fees. Ask the school for the list.",
        "zh": "午餐费、教材费、活动费等可能另外收取。请向学校确认清单。",
        "zh-Hant": "午餐費、教材費、活動費等可能另外收取。請向學校確認清單。",
        "ja": "給食費・教材費・行事の費用などが別にかかることがあります。学校に一覧を確認しましょう。"
      }
    ],
    "sources": [
      {
        "name": {
          "en": "Tokyo Metropolitan Board of Education: enrolling foreign children in public schools",
          "zh": "东京都教育委员会：外国儿童就读公立中小学",
          "zh-Hant": "東京都教育委員會：外國兒童就讀公立中小學",
          "ja": "東京都教育委員会「公立小中学校への外国人就学について」"
        },
        "url": "https://www.kyoiku.metro.tokyo.lg.jp/ja/school/japanese/learning_japanese/school_attendance_for_foreign_people"
      },
      {
        "name": {
          "en": "Immigration Services Agency: Guidebook on Living and Working",
          "zh": "出入国在留管理厅《生活·就业指南》",
          "zh-Hant": "出入國在留管理廳《生活·就業指南》",
          "ja": "出入国在留管理庁「生活・就労ガイドブック」"
        },
        "url": "https://www.moj.go.jp/isa/support/portal/guidebook_all.html"
      }
    ],
    "checked": "2026-11-26"
  },
  {
    "slug": "driving-license",
    "cats": [
      "relocation"
    ],
    "title": {
      "en": "Driving in Japan: international permits and converting your licence (2025 rules)",
      "zh": "在日本驾车：国际驾照与外国驾照转换（2025年新规）",
      "zh-Hant": "在日本駕車：國際駕照與外國駕照轉換（2025年新規）",
      "ja": "日本で運転する：国際運転免許証と外国免許の切替（2025年からの新ルール）"
    },
    "intro": {
      "en": "The rules for converting a foreign licence became stricter on 1 October 2025. Check these points before you drive.",
      "zh": "自2025年10月1日起，外国驾照转换为日本驾照的规定更加严格。驾车前请确认以下要点。",
      "zh-Hant": "自2025年10月1日起，外國駕照轉換為日本駕照的規定更加嚴格。駕車前請確認以下要點。",
      "ja": "外国の免許を日本の免許に切り替えるルールは、2025年10月1日から厳しくなりました。運転する前に確認しましょう。"
    },
    "steps": [
      {
        "en": "An International Driving Permit (Geneva Convention format) lets you drive for up to one year from the date you landed in Japan, and only while the permit itself is valid.",
        "zh": "国际驾照（日内瓦公约格式）只能在入境日本之日起1年内、且驾照本身有效期内使用。",
        "zh-Hant": "國際駕照（日內瓦公約格式）只能在入境日本之日起1年內、且駕照本身有效期內使用。",
        "ja": "国際運転免許証（ジュネーブ条約の様式）で運転できるのは、日本に上陸した日から1年以内で、かつ免許証自体が有効な間だけです。"
      },
      {
        "en": "If you are registered as a resident and leave Japan for less than three months, coming back does not restart the one-year period.",
        "zh": "已登记住址的居民如出境不满3个月返回，不能从该次入境之日重新计算1年。",
        "zh-Hant": "已登記住址的居民如出境不滿3個月返回，不能從該次入境之日重新計算1年。",
        "ja": "住民登録をしている人が3か月未満の出国で戻った場合、その上陸の日から1年を数え直すことはできません。"
      },
      {
        "en": "Since 1 October 2025, converting a foreign licence (gaimen kirikae) requires a certificate of residence (juminhyo). Short-term visitors such as tourists can no longer convert.",
        "zh": "自2025年10月1日起，外国驾照转换（外免切替）需要提交住民票。观光等短期停留者已不能办理转换。",
        "zh-Hant": "自2025年10月1日起，外國駕照轉換（外免切替）需要提交住民票。觀光等短期停留者已不能辦理轉換。",
        "ja": "2025年10月1日から、外国免許の切替（外免切替）には住民票の写しが必要です。観光などの短期滞在の人は切り替えられなくなりました。"
      },
      {
        "en": "The knowledge check is now 50 written questions with a 90% pass mark, and the driving check is stricter. Holders of licences from some countries are exempt from the checks; ask your licence centre.",
        "zh": "知识确认改为50道文字题、正确率90%以上合格，技能确认也更加严格。部分国家的驾照可免除确认，请向驾照考试场咨询。",
        "zh-Hant": "知識確認改為50道文字題、正確率90%以上合格，技能確認也更加嚴格。部分國家的駕照可免除確認，請向駕照考試場諮詢。",
        "ja": "知識の確認は文章問題50問で90%以上が合格に変わり、技能の確認も厳しくなりました。一部の国の免許は確認が免除されるので、運転免許試験場に確認しましょう。"
      },
      {
        "en": "Bring your residence card, passport, foreign licence and an official Japanese translation (for example from JAF or your embassy). Owning a car also needs a parking-space certificate, compulsory insurance and regular inspections (shaken).",
        "zh": "请携带在留卡、护照、外国驾照和官方日文翻译件（如JAF或大使馆出具）。拥有汽车还需要车库证明、强制保险和定期车检。",
        "zh-Hant": "請攜帶在留卡、護照、外國駕照和官方日文翻譯件（如JAF或大使館出具）。擁有汽車還需要車庫證明、強制保險和定期車檢。",
        "ja": "在留カード・パスポート・外国の免許証・公的な日本語の翻訳文（JAFや大使館など）を持参します。車を持つには、車庫証明・自賠責保険・車検も必要です。"
      }
    ],
    "sources": [
      {
        "name": {
          "en": "Tokyo Metropolitan Police: International Driving Permits",
          "zh": "东京警视厅：国际驾照",
          "zh-Hant": "東京警視廳：國際駕照",
          "ja": "警視庁「国際運転免許証」"
        },
        "url": "https://www.keishicho.metro.tokyo.lg.jp/menkyo/menkyo/kokugai/kokusaimenkyo.html"
      },
      {
        "name": {
          "en": "Hiroshima Prefectural Police: changes to licence conversion from 1 October 2025",
          "zh": "广岛县警察：外免切替手续变更（2025年10月1日起）",
          "zh-Hant": "廣島縣警察：外免切替手續變更（2025年10月1日起）",
          "ja": "広島県警察「外免切替の手続きが変わります（令和7年10月1日から）」"
        },
        "url": "https://www.pref.hiroshima.lg.jp/site/police/license.html"
      },
      {
        "name": {
          "en": "Immigration Services Agency: Guidebook on Living and Working",
          "zh": "出入国在留管理厅《生活·就业指南》",
          "zh-Hant": "出入國在留管理廳《生活·就業指南》",
          "ja": "出入国在留管理庁「生活・就労ガイドブック」"
        },
        "url": "https://www.moj.go.jp/isa/support/portal/guidebook_all.html"
      }
    ],
    "checked": "2026-11-26"
  },
  {
    "slug": "daily-life",
    "cats": [
      "language"
    ],
    "title": {
      "en": "Everyday life in Japan: rules worth knowing first",
      "zh": "日本日常生活：先要了解的规则",
      "zh-Hant": "日本日常生活：先要了解的規則",
      "ja": "日本の日常生活：最初に知っておきたいルール"
    },
    "intro": {
      "en": "Small rules that make daily life easier, including new bicycle rules from April 2026.",
      "zh": "让日常生活更顺利的小规则，包括2026年4月起的自行车新规。",
      "zh-Hant": "讓日常生活更順利的小規則，包括2026年4月起的腳踏車新規。",
      "ja": "日々の暮らしを楽にする小さなルールです。2026年4月からの自転車の新しいルールも含みます。"
    },
    "steps": [
      {
        "en": "Garbage is sorted by type and collected on set days that differ by area. Get your city's guide (often multilingual) when you register your address.",
        "zh": "垃圾需按种类分类，在各地区规定的日子丢弃。登记住址时，请领取市区町村的指南（多有多语言版本）。",
        "zh-Hant": "垃圾需按種類分類，在各地區規定的日子丟棄。登記住址時，請領取市區町村的指南（多有多語言版本）。",
        "ja": "ごみは種類ごとに分け、地域ごとに決まった日に出します。住所の届出のときに、市区町村の案内（多言語のことが多い）をもらいましょう。"
      },
      {
        "en": "Bicycles must be registered against theft (bohan toroku). The shop can do this when you buy one.",
        "zh": "自行车必须进行防盗登记。购买时可在店里办理。",
        "zh-Hant": "腳踏車必須進行防盜登記。購買時可在店裡辦理。",
        "ja": "自転車は防犯登録が義務です。購入するときにお店で登録できます。"
      },
      {
        "en": "Since 1 April 2026, cyclists aged 16 and over can receive blue tickets (fines) for violations: for example, ¥6,000 for ignoring a signal and ¥12,000 for using a phone while riding.",
        "zh": "自2026年4月1日起，16岁以上骑车人违章可被开具\"蓝单\"（罚款）。例如：闯红灯6,000日元，骑车时使用手机12,000日元。",
        "zh-Hant": "自2026年4月1日起，16歲以上騎車人違章可被開具\"藍單\"（罰款）。例如：闖紅燈6,000日元，騎車時使用手機12,000日元。",
        "ja": "2026年4月1日から、16歳以上の自転車の違反に青切符（反則金）が適用されています。例：信号無視6,000円、運転中のスマホ使用12,000円。"
      },
      {
        "en": "Install the free Safety tips app for earthquake and weather alerts in English, and find your evacuation site on your city's hazard map.",
        "zh": "请安装可用英语等接收地震和气象警报的免费应用\"Safety tips\"，并在市区町村的灾害地图上确认避难场所。",
        "zh-Hant": "請安裝可用英語等接收地震和氣象警報的免費應用\"Safety tips\"，並在市區町村的災害地圖上確認避難場所。",
        "ja": "地震や気象の警報を英語などで受け取れる無料アプリ「Safety tips」を入れ、市区町村のハザードマップで避難場所を確認しましょう。"
      },
      {
        "en": "Your city's international association often offers free Japanese classes and daily-life consultation in several languages.",
        "zh": "各地的国际交流协会通常提供免费日语课程和多语言生活咨询。",
        "zh-Hant": "各地的國際交流協會通常提供免費日語課程和多語言生活諮詢。",
        "ja": "市区町村の国際交流協会では、無料の日本語教室や多言語の生活相談を行っていることが多いです。"
      }
    ],
    "sources": [
      {
        "name": {
          "en": "National Police Agency: new rules for bicycles (blue tickets)",
          "zh": "警察厅：自行车新制度（蓝单）",
          "zh-Hant": "警察廳：腳踏車新制度（藍單）",
          "ja": "警察庁「自転車の新しい制度」"
        },
        "url": "https://www.npa.go.jp/bureau/traffic/bicycle/portal/system.html"
      },
      {
        "name": {
          "en": "Shinjuku City: blue tickets for bicycles from 1 April 2026",
          "zh": "新宿区：自行车交通违章通告制度（2026年4月1日起）",
          "zh-Hant": "新宿區：腳踏車交通違章通告制度（2026年4月1日起）",
          "ja": "新宿区「自転車への交通反則通告制度の導入について」"
        },
        "url": "https://www.city.shinjuku.lg.jp/seikatsu/kotsu01_000001_00021.html"
      },
      {
        "name": {
          "en": "Setagaya City: bicycle theft registration",
          "zh": "世田谷区：自行车防盗登记",
          "zh-Hant": "世田谷區：腳踏車防盜登記",
          "ja": "世田谷区「自転車の防犯登録について」"
        },
        "url": "https://www.city.setagaya.lg.jp/01420/4485.html"
      },
      {
        "name": {
          "en": "Immigration Services Agency: Guidebook on Living and Working",
          "zh": "出入国在留管理厅《生活·就业指南》",
          "zh-Hant": "出入國在留管理廳《生活·就業指南》",
          "ja": "出入国在留管理庁「生活・就労ガイドブック」"
        },
        "url": "https://www.moj.go.jp/isa/support/portal/guidebook_all.html"
      }
    ],
    "checked": "2026-11-26"
  },
  {
    "slug": "getting-started",
    "cats": [
      "other"
    ],
    "title": {
      "en": "Starting life in Japan: where to begin",
      "zh": "在日本开始生活：从哪里着手",
      "zh-Hant": "在日本開始生活：從哪裡著手",
      "ja": "日本での生活の始め方：まずやること"
    },
    "intro": {
      "en": "Whatever your situation, the first steps are mostly the same.",
      "zh": "无论您处于什么情况，最初的步骤大体相同。",
      "zh-Hant": "無論您處於什麼情況，最初的步驟大體相同。",
      "ja": "どんな状況でも、最初の手順はだいたい同じです。"
    },
    "steps": [
      {
        "en": "Start with three basics in this order: register your address, open a bank account, and get a phone number. Many other procedures depend on them.",
        "zh": "按顺序完成三项基础：登记住址 → 开设银行账户 → 取得电话号码。很多其他手续都以此为前提。",
        "zh-Hant": "按順序完成三項基礎：登記住址 → 開設銀行賬戶 → 取得電話號碼。很多其他手續都以此為前提。",
        "ja": "基本の3つを、住所の届出 → 銀行口座 → 電話番号の順に進めましょう。ほかの多くの手続きの前提になります。"
      },
      {
        "en": "Keep digital copies of your passport, residence card and every official letter you receive.",
        "zh": "请为护照、在留卡以及收到的所有官方信件保存电子副本。",
        "zh-Hant": "請為護照、在留卡以及收到的所有官方信件儲存電子副本。",
        "ja": "パスポート、在留カード、届いた公的な書類は、デジタルで控えを残しておきましょう。"
      },
      {
        "en": "Write down deadlines as soon as a letter arrives. Many procedures in Japan are time-limited, such as 14 days for address registration.",
        "zh": "收到信件后请立即记下期限。日本的很多手续都有期限，例如住址登记为14天。",
        "zh-Hant": "收到信件後請立即記下期限。日本的很多手續都有期限，例如住址登記為14天。",
        "ja": "郵便が届いたら、すぐに期限を書き留めましょう。住所の届出の14日のように、日本の手続きには期限のあるものが多いです。"
      },
      {
        "en": "The Immigration Services Agency's Guidebook on Living and Working covers residence, work, health, tax and daily rules in many languages.",
        "zh": "出入国在留管理厅的《生活·就业指南》以多种语言介绍了在留、工作、医疗、税金和生活规则。",
        "zh-Hant": "出入國在留管理廳的《生活·就業指南》以多種語言介紹了在留、工作、醫療、稅金和生活規則。",
        "ja": "出入国在留管理庁の「生活・就労ガイドブック」は、在留・仕事・医療・税金・生活のルールを多言語でまとめています。"
      },
      {
        "en": "For anything involving a contract, money or your legal status, consult a qualified specialist rather than relying on general information.",
        "zh": "涉及合同、金钱或在留资格的事项，请咨询有资质的专业人士，不要只依赖一般信息。",
        "zh-Hant": "涉及合同、金錢或在留資格的事項，請諮詢有資質的專業人士，不要只依賴一般資訊。",
        "ja": "契約・お金・在留資格に関わることは、一般的な情報だけで判断せず、資格のある専門家に相談してください。"
      }
    ],
    "sources": [
      {
        "name": {
          "en": "Immigration Services Agency: Guidebook on Living and Working",
          "zh": "出入国在留管理厅《生活·就业指南》",
          "zh-Hant": "出入國在留管理廳《生活·就業指南》",
          "ja": "出入国在留管理庁「生活・就労ガイドブック」"
        },
        "url": "https://www.moj.go.jp/isa/support/portal/guidebook_all.html"
      }
    ],
    "checked": "2026-11-26"
  }
];
