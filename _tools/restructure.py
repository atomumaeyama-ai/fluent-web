# 2026-11-17 公式サイト改修：index.html（英語の元のページ）の構造を1回だけ組み替える。
# 文言は _tools/content.mjs、言語ページの作成は _tools/build.mjs が行う。
# 写真・配色・余白・既存の部品（クラス）はそのまま使う。
import re, sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
s = open(P, encoding='utf-8').read()

def rep(a, b, cnt=1):
    global s
    n = s.count(a)
    if n != cnt: raise SystemExit(f'置換元が {n} 件（期待 {cnt}）：{a[:90]!r}')
    s = s.replace(a, b)

def cut(start, end):
    """start から end（含む）までを取り出して削除し、その文字列を返す"""
    global s
    i = s.index(start); j = s.index(end, i) + len(end)
    blk = s[i:j]; s = s[:i] + s[j:]; return blk

# ---- 1. ナビゲーション（AI Concierge → 生活サポート → プライベートコンシェルジュ → 不動産 → 概要 → お問い合わせ） ----
NAV = '''    <a class="navlink" href="#ai-concierge" data-i18n="nav.ai">AI Concierge</a>
    <a class="navlink" href="#services" data-i18n="nav.life">Life Support</a>
    <a class="navlink" href="#concierge" data-i18n="nav.concierge">Private Concierge</a>
    <a class="navlink" href="#real-estate" data-i18n="nav.realestate">Real Estate</a>
    <a class="navlink" href="#about" data-i18n="nav.about">About</a>
    <a class="navlink" href="#contact" data-i18n="nav.contact">Contact</a>
'''
rep('''    <a class="navlink" href="#about" data-i18n="nav.about">About</a>
    <a class="navlink" href="#services" data-i18n="nav.services">Services</a>
    <a class="navlink" href="#why" data-i18n="nav.why">Why FLUENT</a>
    <a class="navlink" href="#team" data-i18n="nav.team">Team</a>
    <a class="navlink" href="#lifestyle" data-i18n="nav.tokyo">Tokyo</a>
''', NAV)
rep('''    <a class="mlink" href="#about" data-i18n="nav.about">About</a>
    <a class="mlink" href="#services" data-i18n="nav.services">Services</a>
    <a class="mlink" href="#why" data-i18n="nav.why">Why FLUENT</a>
    <a class="mlink" href="#team" data-i18n="nav.team">Team</a>
    <a class="mlink" href="#lifestyle" data-i18n="nav.tokyo">Tokyo</a>
''', NAV.replace('class="navlink"', 'class="mlink"'))
# 右上のボタンは AI Concierge へ（公開前は AI の説明の欄へ移動）
rep('<a class="nav-cta" href="#contact" data-i18n="nav.enquire">Enquire</a>', '<a class="nav-cta" href="#ai-concierge" data-concierge data-i18n="nav.cta">AI Concierge</a>')
rep('<a class="m-cta nav-cta" href="#contact" data-i18n="nav.enquire">Enquire</a>', '<a class="m-cta nav-cta" href="#ai-concierge" data-concierge data-i18n="nav.cta">AI Concierge</a>')

# ---- 2. ファーストビュー ----
rep('''      <div class="hero-actions reveal">
        <a href="#contact" class="btn btn-solid"><span data-i18n="hero.cta1">Begin the Conversation</span> <span class="arw">→</span></a>
        <a href="#services" class="btn btn-ghost" data-i18n="hero.cta2">Our Services</a>
      </div>''', '''      <div class="hero-actions reveal">
        <a href="#ai-concierge" class="btn btn-solid" data-concierge><span data-i18n="hero.cta1">Talk to our AI Concierge</span> <span class="arw">→</span></a>
        <a href="#services" class="btn btn-ghost" data-i18n="hero.cta2">Our Services</a>
      </div>
      <p class="ai-soon-note reveal" data-concierge-soon data-i18n="ai.soon">Our AI Concierge opens soon.</p>''')

# ---- 3. 並べ替え：概要とチームを後ろへ（お問い合わせの前）。AI Concierge の欄をファーストビューの直後に ----
about = cut('  <section id="about">', '  </section>\n')
team = cut('  <section id="team">', '  </section>\n')
about = about.replace('<span class="n">4</span><span class="l" data-i18n="about.s2l">', '<span class="n">3</span><span class="l" data-i18n="about.s2l">')   # 英語・中国語・日本語

AI = '''  <section id="ai-concierge" class="ai-sec">
    <div class="wrap">
      <div class="ai-grid">
        <div class="ai-head reveal">
          <span class="eyebrow" data-i18n="ai.eyebrow">Fluent AI Concierge</span>
          <h2 class="display" data-i18n="ai.h2">Begin with a quiet conversation.</h2>
          <p class="lede" data-i18n="ai.lede"></p>
          <div class="ai-actions">
            <a href="#ai-concierge" class="btn btn-solid" data-concierge data-concierge-open><span data-i18n="ai.cta">Open the AI Concierge</span> <span class="arw">→</span></a>
            <span class="ai-badge" data-concierge-soon data-i18n="ai.soonLabel">Opening soon</span>
            <a href="mailto:hello@fluent.co.jp?subject=FLUENT%20enquiry" class="btn btn-ghost" data-concierge-soon>hello@fluent.co.jp</a>
          </div>
          <p class="ai-note" data-i18n="ai.note"></p>
        </div>
        <ul class="ai-points reveal">
          <li><span class="k">01</span><span><strong data-i18n="ai.p1t"></strong><span class="d" data-i18n="ai.p1d"></span></span></li>
          <li><span class="k">02</span><span><strong data-i18n="ai.p2t"></strong><span class="d" data-i18n="ai.p2d"></span></span></li>
          <li><span class="k">03</span><span><strong data-i18n="ai.p3t"></strong><span class="d" data-i18n="ai.p3d"></span></span></li>
        </ul>
      </div>
    </div>
  </section>

'''
i = s.index('  <div class="band reveal" data-img="band1">')
s = s[:i] + AI + s[i:]
# band1（東京の写真）はサービスの後ろへ
band1 = cut('  <div class="band reveal" data-img="band1">', '  </div>\n</div>\n') if False else None
b1s = s.index('  <div class="band reveal" data-img="band1">'); b1e = s.index('  <section id="services">')
band1 = s[b1s:b1e]; s = s[:b1s] + s[b1e:]
svc_end = s.index('  <section id="why">')
s = s[:svc_end] + band1 + s[svc_end:]

# ---- 4. サービス：5つ（生活サポート → コンシェルジュ → 賃貸 → 購入 → 専門家） ----
ICON = {
  'life': '<svg viewBox="0 0 24 24"><path d="M12 20s-6.5-4.2-9-8.2A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 9 5.8c-2.5 4-9 8.2-9 8.2z"/></svg>',
  'concierge': '<svg viewBox="0 0 24 24"><path d="M4 17h16"/><path d="M5 17a7 7 0 0 1 14 0"/><path d="M12 8V6"/><path d="M10 6h4"/><path d="M3 20h18"/></svg>',
  'lease': '<svg viewBox="0 0 24 24"><circle cx="8" cy="8" r="4"/><path d="M11 11l9 9"/><path d="M17 17l2-2"/></svg>',
  'buy': '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
  'network': '<svg viewBox="0 0 24 24"><path d="M12 3v18"/><path d="M6 21h12"/><path d="M4 7h16"/><path d="M4 7l-2.2 5a3 3 0 0 0 6 0z"/><path d="M20 7l-2.2 5a3 3 0 0 0 6 0z"/></svg>',
}
cards = ''.join(f'        <div class="svc reveal"><div class="svc-top"><span class="svc-ico">{ICON[k]}</span><span class="idx">0{n}</span></div><h3 data-i18n="svc.{n}t"></h3><p data-i18n="svc.{n}d"></p></div>\n'
                for n, k in enumerate(['life', 'concierge', 'lease', 'buy', 'network'], 1))
gs = s.index('      <div class="svc-grid stagger">\n') + len('      <div class="svc-grid stagger">\n')
ge = s.index('      </div>\n    </div>\n  </section>', gs)
s = s[:gs] + cards + s[ge:]

# ---- 5. プライベートコンシェルジュ（旧 Why FLUENT）：ナビの行き先 ----
rep('<aside class="concierge reveal">', '<aside class="concierge reveal" id="concierge">')
# 「投資・資産」のアイコンを専門家（人）に
rep('<li><span class="ci-ico"><svg viewBox="0 0 24 24"><polyline points="3 17 9 11 13 15 21 6"/><polyline points="15 6 21 6 21 12"/></svg></span><span class="ci-txt"><strong data-i18n="why.i5t">',
    '<li><span class="ci-ico"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg></span><span class="ci-txt"><strong data-i18n="why.i5t">')

# ---- 6. 不動産（旧 Inspired Living）：仲介を約束しない文に ----
rep('  <section id="properties">', '  <section id="real-estate"><span id="properties" aria-hidden="true"></span>')
ps = s.index('      <div class="prop-note">'); pe = s.index('      </div>\n    </div>\n  </section>', s.index('<div class="mid-cta reveal">')) + len('      </div>\n')
s = s[:ps] + '''      <div class="prop-note"><p class="pn-h" data-i18n="prop.nh">Housing, when you need it.</p><p class="pn-b" data-i18n="prop.nb"></p></div>
      <div class="mid-cta reveal">
        <p class="mc-h" data-i18n="prop.mch">Thinking about where to live?</p>
        <p class="mc-b" data-i18n="prop.mcb"></p>
        <a class="mc-btn" href="#contact"><span data-i18n="prop.mcbtn">Contact us</span> <span>&rarr;</span></a>
      </div>
''' + s[pe:]

# ---- 7. 概要・チームを、お問い合わせの前（band2 の前）へ ----
b2 = s.index('  <div class="band reveal" data-img="band2">')
s = s[:b2] + about + '\n' + team + '\n' + s[b2:]

# ---- 8. お問い合わせ：8段階の物件の申込み（Formspree へ送信）をやめ、AI Concierge とメールの案内に ----
cs = s.index('    <div class="rq-intro reveal">'); ce = s.index('  <style>', cs)
s = s[:cs] + '''    <div class="rq-intro reveal">
      <span class="eyebrow" data-i18n="contact.eyebrow">Contact</span>
      <h2 class="display" data-i18n="contact.h2">How can we help?</h2>
      <p class="lede" data-i18n="contact.lede"></p>
    </div>
    <div class="ct-cards reveal">
      <div class="ct-card">
        <span class="eyebrow" data-i18n="contact.aiT">AI Concierge</span>
        <p data-i18n="contact.aiD"></p>
        <a href="#ai-concierge" class="btn btn-solid" data-concierge data-concierge-open><span data-i18n="ai.cta">Open the AI Concierge</span> <span class="arw">→</span></a>
        <span class="ai-badge" data-concierge-soon data-i18n="ai.soonLabel">Opening soon</span>
      </div>
      <div class="ct-card">
        <span class="eyebrow" data-i18n="contact.mailT">Email</span>
        <p data-i18n="contact.mailD"></p>
        <p class="ct-addr"><a href="mailto:hello@fluent.co.jp">hello@fluent.co.jp</a></p>
        <a href="mailto:hello@fluent.co.jp?subject=FLUENT%20enquiry" class="btn btn-ghost"><span data-i18n="contact.mailBtn">Write to us</span></a>
      </div>
    </div>
    <p class="ct-consent reveal" data-i18n="contact.consent"></p>
  </div>

''' + s[ce:]
# 申込みの手順の script（Formspree・広告の計測の保存）を外す。物件カードの CSS は残す
ws = s.index('  <script>\n  (function(){', s.index('<section id="contact"')); we = s.index('  </script>\n</section>', ws) + len('  </script>\n')
s = s[:ws] + s[we:]
rep('<div class="wrap">\n    <div class="rq-intro reveal">', '<div class="wrap">\n    <div class="rq-intro reveal">')   # 形の確認だけ

# ---- 9. スマートフォンの下のボタン ----
rep('<a class="mobile-cta" id="mobileCta" href="#contact" aria-label="Find my property">Find my property <span>&rarr;</span></a>',
    '<a class="mobile-cta" id="mobileCta" href="#ai-concierge" data-concierge><span data-i18n="mcta">AI Concierge</span> <span>&rarr;</span></a>')

# ---- 10. フッター：運営は株式会社EIGHTY ONE。アバックスの部門という表示・住所・古い免許番号は外す ----
fs = s.index('      <div class="foot-brand">'); fe = s.index('    <div class="foot-bottom">')
s = s[:fs] + '''      <div class="foot-brand">
        <span class="brand"><img class="brandimg" src="assets/img/img02.png" alt="FLUENT"></span>
        <p data-i18n="foot.tagline">Your trusted partner for life in Japan.</p>
        <p class="parent" data-i18n="foot.parent"></p>
        <p class="parent" data-i18n="foot.addr"></p>
        <p class="parent" data-i18n="foot.broker"></p>
        <p class="parent" data-i18n="foot.img"></p>
      </div>
      <div class="foot-cols">
        <div class="foot-col">
          <h4 data-i18n="foot.explore">Explore</h4>
          <a href="#about" data-i18n="foot.e1">About</a><a href="#ai-concierge" data-i18n="foot.e2">AI Concierge</a><a href="#concierge" data-i18n="foot.e3">Private Concierge</a><a href="#real-estate" data-i18n="foot.e4">Real Estate</a>
        </div>
        <div class="foot-col">
          <h4 data-i18n="foot.servicesH">Services</h4>
          <a href="#services" data-i18n="foot.s1">Relocation &amp; Life Support</a><a href="#services" data-i18n="foot.s2">Lifestyle Concierge</a><a href="#services" data-i18n="foot.s3">Leasing</a><a href="#services" data-i18n="foot.s4">Acquisition</a><a href="#services" data-i18n="foot.s5">Professional Network</a>
        </div>
        <div class="foot-col">
          <h4 data-i18n="foot.connect">Connect</h4>
          <a href="#contact" data-i18n="foot.c1">Contact</a><a href="mailto:hello@fluent.co.jp">hello@fluent.co.jp</a><a href="/privacy/" data-privacy-link data-i18n="foot.privacy">Privacy Policy</a>
        </div>
      </div>
    </div>
''' + s[fe:]

# ---- 11. 使われていない古いフォームの送信処理（Formspree）を外す ----
os_ = s.index('  var FORM_ENDPOINT = "https://formspree.io/f/mqpzzaov";'); oe = s.index('  /* ---- generative SVG imagery', os_)
s = s[:os_] + s[oe:]

# ---- 12. 新しい部品の見た目（既存の色・文字・余白の変数を使う）と、AI Concierge の入口の切り替え ----
CSS = '''<style id="fluent-2026-11">
/* 2026-11-17 改修：AI Concierge の欄・お問い合わせの2枚のカード */
.ai-sec{background:var(--paper-3)}
.ai-grid{display:grid;gap:clamp(2rem,5vw,4.5rem);align-items:start}
@media(min-width:900px){.ai-grid{grid-template-columns:1.15fr 1fr}}
.ai-head .eyebrow{display:block;margin-bottom:1rem}
.ai-head h2{margin-bottom:1.1rem}
.ai-actions{display:flex;flex-wrap:wrap;gap:.8rem 1rem;align-items:center;margin-top:1.8rem}
.ai-badge{display:inline-flex;align-items:center;font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;color:var(--ink-soft);border:1px solid var(--line);border-radius:999px;padding:.55rem 1.1rem}
.ai-note{margin-top:1.4rem;font-size:.82rem;line-height:1.7;color:var(--ink-faint);max-width:58ch}
.ai-points{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:1.4rem}
.ai-points li{display:flex;gap:1.1rem;padding-bottom:1.4rem;border-bottom:1px solid var(--line)}
.ai-points .k{font-size:.72rem;letter-spacing:.2em;color:var(--ink-faint);padding-top:.2rem}
.ai-points strong{display:block;font-family:var(--font-display);font-weight:400;font-size:1.25rem;margin-bottom:.35rem}
.ai-points .d{display:block;color:var(--ink-soft);font-size:.95rem;line-height:1.65}
.ai-soon-note{margin-top:1.1rem;font-size:.85rem;color:var(--ink-soft);max-width:52ch}
.ct-cards{display:grid;gap:1.4rem;max-width:880px;margin:0 auto}
@media(min-width:760px){.ct-cards{grid-template-columns:1fr 1fr}}
.ct-card{background:var(--paper);border:1px solid var(--line);border-radius:4px;padding:clamp(1.5rem,3vw,2.2rem);display:flex;flex-direction:column;gap:1rem;align-items:flex-start}
.ct-card p{color:var(--ink-soft);font-size:.95rem;line-height:1.7;margin:0}
.ct-card .btn{margin-top:auto}
.ct-addr a{color:var(--ink);font-family:var(--font-display);font-size:1.25rem;text-decoration:none;border-bottom:1px solid var(--line)}
.ct-consent{max-width:62ch;margin:2rem auto 0;text-align:center;font-size:.8rem;line-height:1.7;color:var(--ink-faint)}
.ct-consent a{color:var(--accent-deep);border-bottom:1px solid var(--line);text-decoration:none}
[hidden]{display:none!important}
.nw{display:inline-block}
@media(min-width:980px){.svc-grid{grid-template-columns:repeat(6,1fr)}.svc-grid>.svc{grid-column:span 2;padding-left:2.2rem}.svc-grid>.svc:nth-child(n+4){grid-column:span 3}.svc-grid>.svc:nth-child(1),.svc-grid>.svc:nth-child(4){padding-left:0}}
#properties{position:relative;top:-80px}
</style>
<script id="fluent-concierge-link">
/* AI Concierge の入口。window.FLUENT_CONCIERGE.open が true のときだけ外部の入口へつなぐ（公開前は説明の欄へ） */
(function(){
  var C = window.FLUENT_CONCIERGE || {}, lang = document.documentElement.getAttribute("data-concierge-lang") || "en";
  document.querySelectorAll("[data-concierge]").forEach(function(a){
    if (C.open && C.url) { a.href = C.url + "?lang=" + lang; a.rel = "noopener"; } else { a.href = "#ai-concierge"; }
  });
  document.querySelectorAll("[data-concierge-soon]").forEach(function(e){ e.hidden = !!C.open; });
  document.querySelectorAll("[data-concierge-open]").forEach(function(e){ e.hidden = !C.open; });
})();
</script>
'''
rep('<footer>\n', CSS + '<footer>\n')
open(P, 'w', encoding='utf-8').write(s)
print('ok', len(s))
