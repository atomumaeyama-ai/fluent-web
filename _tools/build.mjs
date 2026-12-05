// FLUENT 公式サイト：文言（content.mjs・privacy.mjs・ko-dict.mjs）から、英語・簡体字・繁体字・日本語・韓国語のページを作る。
//   node _tools/build.mjs
// - index.html（英語）が元。翻訳表（T）とサービスの詳細を content.mjs の内容に更新し、
//   zh-cn/・zh-tw/ は、その元から言語の文を書き込んで作る（中身が言語ごとにずれないように）。
// - プライバシーポリシー（/privacy/・/zh-cn/privacy/・/zh-tw/privacy/）、robots.txt、sitemap.xml も作る。
// - 「_」で始まるフォルダ（このフォルダ）は GitHub Pages では公開されない。
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
import { TEXT, REMOVE, SVC_DETAIL, PAGES, CONCIERGE, JA_PHRASED, EN_EISEI_20261118 } from './content.mjs';
import { PRIVACY, UPDATED } from './privacy.mjs';
import { KO_T } from './ko-dict.mjs';
import { GUIDES, GUIDE_UI, GUIDES_UPDATED } from './guides.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://fluent.co.jp/';
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const wr = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); };
const attr = v => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const text = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// ---- 1. 元のページ（英語）の翻訳表とサービスの詳細を更新 ----
let master = rd('index.html');
const ti = master.indexOf('var T = {'); if (ti < 0) throw new Error('翻訳表 T が見つかりません');
let d = 0, j = master.indexOf('{', ti), q = null, e = false, end = -1;
for (let k = j; k < master.length; k++) { const c = master[k];
  if (q) { if (e) e = false; else if (c === '\\') e = true; else if (c === q) q = null; continue; }
  if (c === '"' || c === "'") { q = c; continue; }
  if (c === '{') d++; else if (c === '}' && --d === 0) { end = k + 1; break; } }
const T = vm.runInNewContext('(' + master.slice(j, end) + ')');
const LANGS = ['en', 'ja', 'zh', 'zh-Hant', 'ko'];
const PRIV_PATH = { en: '/privacy/', ja: '/privacy/', zh: '/zh-cn/privacy/', 'zh-Hant': '/zh-tw/privacy/', ko: '/ko/privacy/' };
// 韓国語の翻訳表は ko-dict.mjs が元（content.mjs の TEXT には韓国語を置かない）
if (!T.ko) T.ko = JSON.parse(JSON.stringify(KO_T));
for (const [k, v] of Object.entries(TEXT)) for (const l of LANGS) {
  if (l === 'ko') continue;
  if (v[l] == null) throw new Error(`文言 ${k} の ${l} がありません`);
  T[l][k] = String(v[l]).replace('{privacy}', PRIV_PATH[l]);
}
// 韓国語の {privacy} だけは ko-dict 側の値に場所を差し替える
for (const [k, v] of Object.entries(T.ko)) if (typeof v === 'string' && v.includes('{privacy}')) T.ko[k] = v.replace('{privacy}', PRIV_PATH.ko);
for (const k of REMOVE) for (const l of LANGS) delete T[l][k];
for (const [k, v] of Object.entries(JA_PHRASED)) T.ja[k] = v;
for (const [k, v] of Object.entries(EN_EISEI_20261118)) { if (!(k in T.en)) throw new Error('英語の修正の対象がない：' + k); T.en[k] = v; }
const tSrc = '{\n' + LANGS.map(l => '    ' + JSON.stringify(l) + ':' + JSON.stringify(T[l])).join(',\n') + '\n  }';
master = master.slice(0, j) + tSrc + master.slice(end);
master = master.replace(/<script id="svcdetail">window\.SVC_DETAIL=[\s\S]*?<\/script>/, () => '<script id="svcdetail">window.SVC_DETAIL=' + JSON.stringify(SVC_DETAIL) + ';</script>');
// AI Concierge の入口の設定（公開の承認までは open:false）
master = master.replace(/<script id="fluent-concierge-cfg">[\s\S]*?<\/script>\n?/, '');
master = master.replace('<script id="fluent-concierge-link">', `<script id="fluent-concierge-cfg">window.FLUENT_CONCIERGE=${JSON.stringify(CONCIERGE)};</script>\n<script id="fluent-concierge-link">`);

// ---- 2. 言語ごとのページ ----
function headFor(p) {
  const url = SITE + p.dir;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': SITE + '#organization', name: 'FLUENT', url: SITE, logo: SITE + 'assets/img/img01.png', email: 'hello@fluent.co.jp',
      description: PAGES.en.desc, areaServed: { '@type': 'City', name: 'Tokyo' }, knowsLanguage: ['en', 'zh-Hans', 'zh-Hant', 'ja', 'ko'],
      parentOrganization: { '@type': 'Organization', name: 'LEVEL U Inc.', alternateName: '株式会社LEVEL U',
        address: { '@type': 'PostalAddress', streetAddress: '8F Tri-Seven Roppongi, 7-7-7 Roppongi', addressLocality: 'Minato-ku', addressRegion: 'Tokyo', postalCode: '106-0032', addressCountry: 'JP' } } },
    { '@type': 'WebSite', '@id': SITE + '#website', url: SITE, name: 'FLUENT', inLanguage: p.htmlLang, publisher: { '@id': SITE + '#organization' } },
    { '@type': 'WebPage', '@id': url + '#webpage', url, name: p.title, description: p.desc, inLanguage: p.htmlLang, isPartOf: { '@id': SITE + '#website' } } ] };
  const alt = Object.values(PAGES).map(x => `<link rel="alternate" hreflang="${x.htmlLang}" href="${SITE + x.dir}">`).join('\n');
  const locales = Object.values(PAGES).filter(x => x !== p).map(x => `<meta property="og:locale:alternate" content="${x.ogLocale}">`).join('\n');
  return `<title>${text(p.title)}</title>
<meta name="description" content="${attr(p.desc)}">
<meta name="keywords" content="${attr(p.keywords)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
${alt}
<link rel="alternate" hreflang="x-default" href="${SITE}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="FLUENT">
<meta property="og:title" content="${attr(p.title)}">
<meta property="og:description" content="${attr(p.desc)}">
<meta property="og:image" content="${SITE}assets/img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${p.ogLocale}">
${locales}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(p.title)}">
<meta name="twitter:description" content="${attr(p.desc)}">
<meta name="twitter:image" content="${SITE}assets/img/og.jpg">
<script type="application/ld+json">${JSON.stringify(ld)}</script>`;
}
// 表示の件数を送る3つのスクリプト（referral-config.js → referral.js → page-view.js）
const countTags = (ev, page) => `<!-- fluent-count --><script src="/assets/js/referral-config.js"></script><script src="/assets/js/referral.js"></script><script src="/assets/js/page-view.js" data-ev="${ev}" data-page="${page}"></script><!-- /fluent-count -->`;
function render(p) {
  let h = master;
  const dict = T[p.dictLang];
  // 頭の情報（題名から構造化データまで）を差し替え
  const hs = h.indexOf('<title>'), he = h.indexOf('</script>', h.indexOf('application/ld+json', hs)) + '</script>'.length;
  h = h.slice(0, hs) + headFor(p) + h.slice(he);
  h = h.replace(/<html lang="[^"]*"( data-concierge-lang="[^"]*")?>/, `<html lang="${p.htmlLang}" data-concierge-lang="${p.conciergeLang}">`);
  // data-i18n の要素に、この言語の文を書き込む（画面の文が最初から正しい言語になるように）
  let miss = [];
  h = h.replace(/<([a-z0-9]+)(\s[^>]*?)?\sdata-i18n="([^"]+)"([^>]*)>([\s\S]*?)<\/\1>/g, (m, tag, a1 = '', key, a2, inner) => {
    const v = dict[key]; if (v == null) { if (!/^(theme\.|detail\.)/.test(key)) miss.push(key); return m; }
    return `<${tag}${a1} data-i18n="${key}"${a2}>${v}</${tag}>`;
  });
  if (miss.length) throw new Error(`${p.dir || 'en'}：文がないキー ${[...new Set(miss)].join(', ')}`);
  h = h.replace(/var lang = "[^"]*";/, `var lang = "${p.dictLang}";`);
  // 言語ボタン：今のページの言語を選択中に
  const btnLang = { en: 'en', zh: 'zh', 'zh-Hant': 'zh-Hant', ja: 'ja', ko: 'ko' }[p.dictLang];
  h = h.replace(/<button type="button" data-lang="([^"]+)" data-href="([^"]+)"( class="active")?>/g, (m, l, href) => `<button type="button" data-lang="${l}" data-href="${href}"${l === btnLang ? ' class="active"' : ''}>`);
  // 不動産希望フォームへのリンク文（2026-12-04 に各言語版へ手で入れた文を、組み立て直しても消えないようにする）
  const PROP_LINK = { en: 'Looking to rent or buy a home? Tell us your property preferences →', zh: '想租房或买房？告诉我们您的房产偏好 →', 'zh-Hant': '想租房或買房？告訴我們您的房產偏好 →', ja: '住まいを借りたい・買いたい方へ。ご希望の条件をお聞かせください →', ko: '임대나 매입을 찾고 계신가요? 원하시는 주거 조건을 알려 주세요 →' };
  h = h.replace(/<a href="\/property-form\/">[^<]*<\/a>/, () => `<a href="/property-form/">${PROP_LINK[p.dictLang]}</a>`);
  // プライバシーポリシーの場所
  h = h.replace(/<a href="[^"]*" data-privacy-link/g, `<a href="${p.privacy}" data-privacy-link`);
  // AI Concierge：公開済みなら、最初から外部の入口をリンク先にする（スクリプトが動かない環境でも正しく）
  if (CONCIERGE.open) h = h.replace(/href="#ai-concierge"( class="[^"]*")? data-concierge/g, (m, c = '') => `href="${CONCIERGE.url}?lang=${p.conciergeLang}"${c} data-concierge`);
  h = h.replace(/(<[a-z]+[^>]*?) data-concierge-(soon|open)( hidden)?([^>]*>)/g, (m, a, kind, _h, b) => `${a} data-concierge-${kind}${(kind === 'soon') === CONCIERGE.open ? ' hidden' : ''}${b}`);
  // 2026-11-26 フッターに生活ガイドへのリンク（プライバシーポリシーの前。何度組み立てても1つだけ）
  h = h.replace(/<a href="[^"]*" data-guides-link>[^<]*<\/a>/g, '');
  h = h.replace(/(<a href="[^"]*" data-privacy-link)/, `<a href="/${p.dir}guides/" data-guides-link>${text(GUIDE_UI.indexTitle[p.dictLang])}</a>$1`);
  // 下の階層のページでは、画像などを /assets/ から読む
  if (p.dir) h = h.replace(/(["'(])assets\/img\//g, '$1/assets/img/');
  // 2026-11-26 表示の件数（公開の承認まで referral-config.js の open:false で、どこへも送らない）。何度組み立てても1つだけ
  h = h.replace(/\s*<!-- fluent-count -->[\s\S]*?<!-- \/fluent-count -->/g, '');
  h = h.replace(/\s*<\/body><\/html>\s*$/, '\n' + countTags('view_home', p.dir ? p.dir.replace(/\/$/, '') : 'en') + '\n</body></html>\n');
  return h;
}
for (const p of Object.values(PAGES)) wr(p.dir + 'index.html', render(p));

// ---- 3. プライバシーポリシー ----
function privacyPage(p) {
  const l = p.dictLang, t = x => x[l];
  const body = PRIVACY.sections.map(([h, b]) => `<h2>${text(t(h))}</h2>\n<p>${text(t(b))}</p>`).join('\n');
  const url = SITE + p.dir + 'privacy/';
  return `<!doctype html>
<html lang="${p.htmlLang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${text(t(PRIVACY.title))} | FLUENT</title>
<meta name="description" content="${attr(t(PRIVACY.sections[0][1]))}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow">
${Object.values(PAGES).map(x => `<link rel="alternate" hreflang="${x.htmlLang}" href="${SITE + x.dir}privacy/">`).join('\n')}
<link rel="icon" href="/assets/img/img01.png">
<style>
:root{--paper:#EAE5DB;--ink:#211E19;--ink-soft:#5A544B;--line:rgba(33,30,25,0.14);--accent-deep:#463829;
--font-display:"Hoefler Text","Didot","Bodoni 72","Hiragino Mincho ProN","Yu Mincho","Songti SC","Source Han Serif SC",Georgia,serif;
--font-body:"Helvetica Neue","Hiragino Kaku Gothic ProN","PingFang SC","Yu Gothic",system-ui,-apple-system,sans-serif}
@media(prefers-color-scheme:dark){:root{--paper:#15140F;--ink:#E9E3D6;--ink-soft:#B9B1A3;--line:rgba(233,227,214,0.16);--accent-deep:#D9C9AE}}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--font-body);line-height:1.8}
main{max-width:720px;margin:0 auto;padding:clamp(2rem,6vw,5rem) 1.5rem 4rem}
.top{display:flex;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:3rem}
.top img{height:20px;width:auto}
a{color:var(--accent-deep)}
h1{font-family:var(--font-display);font-weight:400;font-size:clamp(2rem,5vw,2.8rem);line-height:1.2;margin:0 0 .6rem}
h2{font-family:var(--font-display);font-weight:400;font-size:1.3rem;margin:2.4rem 0 .5rem;padding-top:1.4rem;border-top:1px solid var(--line)}
p{color:var(--ink-soft);margin:0}.upd{font-size:.82rem;color:var(--ink-soft)}
.langs a{margin-left:.8rem;font-size:.85rem}
</style></head><body><main>
<div class="top"><a href="/${p.dir}"><img src="/assets/img/img02.png" alt="FLUENT"></a><span class="langs">${Object.values(PAGES).map(x => `<a href="/${x.dir}privacy/"${x === p ? ' aria-current="page"' : ''}>${{ en: 'EN', zh: '简体', 'zh-Hant': '繁體', ja: '日本語', ko: '한국어' }[x.dictLang]}</a>`).join('')}</span></div>
<h1>${text(t(PRIVACY.title))}</h1>
<p class="upd">${text(t(PRIVACY.updated))}: ${UPDATED}</p>
${body}
<p style="margin-top:3rem"><a href="/${p.dir}">${text(t(PRIVACY.back))}</a></p>
</main></body></html>
`;
}
for (const p of Object.values(PAGES)) wr(p.dir + 'privacy/index.html', privacyPage(p));

// ---- 3b. 生活ガイド（2026-11-26）：/guides/ と各ガイド（英語・簡体字・繁体字は検索に載せる。日本語は載せない）と index.json ----
// 元データは _tools/guides.mjs だけ。アプリの完了画面の一覧（app/scripts/sync-guides.mjs）も同じ元から作る。
const GLANG = [
  { l: 'en', dir: '', htmlLang: 'en', index: true, label: 'EN' },
  { l: 'zh', dir: 'zh-cn/', htmlLang: 'zh-Hans', index: true, label: '简体' },
  { l: 'zh-Hant', dir: 'zh-tw/', htmlLang: 'zh-Hant', index: true, label: '繁體' },
  { l: 'ja', dir: 'ja/', htmlLang: 'ja', index: false, label: '日本語' },
  { l: 'ko', dir: 'ko/', htmlLang: 'ko', index: true, label: '한국어' }
];
// アンケート（アプリ）の言語コード：ガイドの言語のまま開く
// 韓国語のアンケートはまだ無いため、韓国語ガイドのCTAは英語アンケート（en）に送る（コンシェルジュの ko と同じ扱い）
const APPLANG = { en: 'en', zh: 'hans', 'zh-Hant': 'hant', ja: 'ja', ko: 'en' };
const GSTYLE = "<style>\n:root{--paper:#EAE5DB;--ink:#211E19;--ink-soft:#5A544B;--line:rgba(33,30,25,0.14);--accent-deep:#463829;--charcoal:#211E19;\n--font-display:\"Hoefler Text\",\"Didot\",\"Bodoni 72\",\"Hiragino Mincho ProN\",\"Yu Mincho\",\"Songti SC\",\"Source Han Serif SC\",Georgia,serif;\n--font-body:\"Helvetica Neue\",\"Hiragino Kaku Gothic ProN\",\"PingFang SC\",\"Yu Gothic\",system-ui,-apple-system,sans-serif}\n@media(prefers-color-scheme:dark){:root{--paper:#15140F;--ink:#E9E3D6;--ink-soft:#B9B1A3;--line:rgba(233,227,214,0.16);--accent-deep:#D9C9AE;--charcoal:#E9E3D6}}\n*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--font-body);line-height:1.8}\nmain{max-width:720px;margin:0 auto;padding:clamp(2rem,6vw,5rem) 1.5rem 4rem}\n.top{display:flex;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:2.2rem;flex-wrap:wrap}\n.top img{height:20px;width:auto}.langs a{margin-left:.8rem;font-size:.85rem}\na{color:var(--accent-deep)}nav.crumb{font-size:.82rem;color:var(--ink-soft);margin-bottom:1.6rem}nav.crumb a{color:var(--ink-soft)}\nh1{font-family:var(--font-display);font-weight:400;font-size:clamp(1.8rem,4.6vw,2.6rem);line-height:1.25;margin:0 0 .8rem}\nh2{font-family:var(--font-display);font-weight:400;font-size:1.25rem;margin:2.4rem 0 .7rem;padding-top:1.4rem;border-top:1px solid var(--line)}\np,li{color:var(--ink-soft)}.lead{font-size:1.05rem;color:var(--ink)}\nol.steps{padding-left:1.3rem}ol.steps li{margin:.7rem 0;color:var(--ink)}\nul.src{padding-left:1.1rem;font-size:.9rem}ul.src li{margin:.35rem 0}\n.cta{margin:2.6rem 0;padding:1.6rem;border:1px solid var(--line)}\n.cta h2{border:0;padding:0;margin:0 0 .5rem}\n.btn{display:inline-block;margin-top:.9rem;padding:.8rem 1.4rem;background:var(--charcoal);color:var(--paper);text-decoration:none;font-size:.95rem;letter-spacing:.02em}\n.note{font-size:.8rem;color:var(--ink-soft);border-top:1px solid var(--line);padding-top:1rem;margin-top:2rem}\nul.list{list-style:none;padding:0}ul.list li{padding:1.1rem 0;border-top:1px solid var(--line)}ul.list a{font-family:var(--font-display);font-size:1.15rem;text-decoration:none}\nul.list p{margin:.3rem 0 0;font-size:.92rem}\n</style>";
const gPath = (x, slug) => '/' + x.dir + 'guides/' + (slug ? slug + '/' : '');
function gHead(x, { title, desc, url, ld, slug }) {
  const alt = x.index ? GLANG.filter(y => y.index).map(y => `<link rel="alternate" hreflang="${y.htmlLang}" href="${SITE.slice(0, -1) + gPath(y, slug)}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${SITE.slice(0, -1) + gPath(GLANG[0], slug)}">` : '';
  return `<!doctype html>
<html lang="${x.htmlLang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${text(title)} | FLUENT</title>
<meta name="description" content="${attr(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${x.index ? 'index, follow, max-image-preview:large' : 'noindex, follow'}">
${alt}
<meta property="og:type" content="article"><meta property="og:site_name" content="FLUENT">
<meta property="og:title" content="${attr(title)}"><meta property="og:description" content="${attr(desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="https://fluent.co.jp/assets/img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/img01.png">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
${GSTYLE}</head><body><main>
<div class="top"><a href="/${x.dir}"><img src="/assets/img/img02.png" alt="FLUENT"></a><span class="langs">${GLANG.map(y => `<a href="${gPath(y, slug)}"${y === x ? ' aria-current="page"' : ''}>${y.label}</a>`).join('')}</span></div>
`;
}
const gCta = (x, src) => { const t = k => GUIDE_UI[k][x.l]; return `<div class="cta"><h2>${text(t('ctaTitle'))}</h2><p>${text(t('ctaText'))}</p><a class="btn" href="/lp/?utm_source=${src}&amp;lang=${APPLANG[x.l]}" data-survey-src="${src}" data-survey-lang="${APPLANG[x.l]}">${text(t('ctaButton'))}</a></div>`; };
// 関連するガイド：同じ困りごとの分類のものを最大3本。なければ「まずやること」、まずやること自身は先頭から3本
const related = g => { const r = GUIDES.filter(o => o !== g && o.cats.some(c => g.cats.includes(c))).slice(0, 3);
  return r.length ? r : g.slug === 'getting-started' ? GUIDES.filter(o => o !== g).slice(0, 3) : GUIDES.filter(o => o.slug === 'getting-started'); };
const gItem = (x, o) => `<li><a href="${gPath(x, o.slug)}">${text(o.title[x.l])}</a><p>${text(o.intro[x.l])}</p></li>`;
function guidePage(g, x) {
  const t = k => GUIDE_UI[k][x.l], url = SITE.slice(0, -1) + gPath(x, g.slug), home = SITE.slice(0, -1) + '/' + x.dir;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', headline: g.title[x.l], description: g.intro[x.l], inLanguage: x.htmlLang, dateModified: g.checked, mainEntityOfPage: url,
      author: { '@type': 'Organization', name: 'FLUENT', url: SITE }, publisher: { '@type': 'Organization', name: 'FLUENT', logo: { '@type': 'ImageObject', url: SITE + 'assets/img/img01.png' } } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('home'), item: home },
      { '@type': 'ListItem', position: 2, name: t('indexTitle'), item: SITE.slice(0, -1) + gPath(x) },
      { '@type': 'ListItem', position: 3, name: g.title[x.l], item: url }] }] };
  return gHead(x, { title: g.title[x.l], desc: g.intro[x.l], url, ld, slug: g.slug }) + `<nav class="crumb"><a href="/${x.dir}">${text(t('home'))}</a> › <a href="${gPath(x)}">${text(t('indexTitle'))}</a></nav>
<h1>${text(g.title[x.l])}</h1>
<p class="lead">${text(g.intro[x.l])}</p>
<h2>${text(t('steps'))}</h2>
<ol class="steps">
${g.steps.map(s => `<li>${text(s[x.l])}</li>`).join('\n')}
</ol>
${gCta(x, 'guide-' + g.slug)}
<h2>${text(t('sources'))}</h2>
<ul class="src">
${g.sources.map(s => `<li><a href="${attr(s.url)}" rel="noopener" target="_blank">${text(s.name[x.l])}</a></li>`).join('\n')}
</ul>
<p class="note">${text(t('checked'))}: ${g.checked}<br>${text(t('disclaimer'))}</p>
<h2>${text(t('related'))}</h2>
<ul class="list">
${related(g).map(o => gItem(x, o)).join('\n')}
</ul>
<p style="margin-top:2rem"><a href="${gPath(x)}">${text(t('all'))}</a> · <a href="/${x.dir}">${text(t('home'))}</a></p>
</main>
${countTags('view_guide', g.slug)}
</body></html>
`;
}
function guideIndex(x) {
  const t = k => GUIDE_UI[k][x.l], url = SITE.slice(0, -1) + gPath(x);
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'CollectionPage', name: t('indexTitle'), description: t('indexIntro'), inLanguage: x.htmlLang, url,
    hasPart: GUIDES.map(g => ({ '@type': 'Article', headline: g.title[x.l], url: SITE.slice(0, -1) + gPath(x, g.slug) })) }] };
  return gHead(x, { title: t('indexTitle'), desc: t('indexIntro'), url, ld }) + `<h1>${text(t('indexTitle'))}</h1>
<p class="lead">${text(t('indexIntro'))}</p>
<ul class="list">
${GUIDES.map(o => gItem(x, o)).join('\n')}
</ul>
${gCta(x, 'guide-index')}
<p class="note">${text(t('disclaimer'))}</p>
<p><a href="/${x.dir}">${text(t('home'))}</a></p>
</main>
${countTags('view_guide_index', x.dir ? x.dir.replace(/\/$/, '') : 'en')}
</body></html>
`;
}
for (const x of GLANG) {
  wr(x.dir + 'guides/index.html', guideIndex(x));
  for (const g of GUIDES) wr(x.dir + 'guides/' + g.slug + '/index.html', guidePage(g, x));
}
// 週次の点検（AI）が読む一覧。公式情報のURLと確かめた日を含む
const L4 = o => ({ en: o.en, ja: o.ja, zh: o.zh, 'zh-Hant': o['zh-Hant'], ko: o.ko });
wr('guides/index.json', JSON.stringify({ updated: GUIDES_UPDATED, guides: GUIDES.map(g => ({ slug: g.slug, cats: g.cats, checked: g.checked, title: L4(g.title), intro: L4(g.intro),
  paths: { en: gPath(GLANG[0], g.slug), zh: gPath(GLANG[1], g.slug), 'zh-Hant': gPath(GLANG[2], g.slug), ja: gPath(GLANG[3], g.slug), ko: gPath(GLANG[4], g.slug) }, sources: g.sources.map(s => s.url) })) }, null, 1) + '\n');

// ---- 4. 検索エンジン向け（公開と同時に検索に載せる方針・2026-11-17） ----
const today = new Date().toISOString().slice(0, 10);
const urlset = [];
const kinds = [['', today], ['privacy/', today], ['guides/', GUIDES_UPDATED], ...GUIDES.map(g => ['guides/' + g.slug + '/', g.checked])];
for (const [kind, lastmod] of kinds) for (const p of Object.values(PAGES)) {
  urlset.push(`  <url>
    <loc>${SITE + p.dir + kind}</loc>
    <lastmod>${lastmod}</lastmod>
${Object.values(PAGES).map(x => `    <xhtml:link rel="alternate" hreflang="${x.htmlLang}" href="${SITE + x.dir + kind}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE + kind}"/>
  </url>`);
}
wr('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
<!-- 2026-12-05：英語・簡体字・繁体字・日本語・韓国語のトップ・プライバシーポリシー・生活ガイドを載せる。/lp/ は載せない。/ja/referral/（紹介ページ）も載せない -->
${urlset.join('\n')}
</urlset>
`);
wr('robots.txt', `User-agent: *
Allow: /
Disallow: /ja/
Disallow: /assets/img/index.html

Sitemap: ${SITE}sitemap.xml
`);
console.log('組み立て完了：', Object.values(PAGES).map(p => '/' + p.dir).join(' '), '＋ privacy・sitemap.xml・robots.txt');
