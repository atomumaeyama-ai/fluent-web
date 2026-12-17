// FLUENT 公式サイトの試験（ローカルだけ。外部へは送らない）
//   node _tools/test.mjs [サイトのフォルダ]
// 5言語 × PC・スマホ：表示・リンク・言語の切り替え・AI Concierge の入口・載せてはいけない文言・個人情報の送信がないこと
// 2026-12-05 日本語・韓国語を追加（韓国語の AI Concierge・アンケートはまだ無いため、入口の言語は英語 en のまま）。
import http from 'http'; import fs from 'fs'; import path from 'path'; import os from 'os'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import { GUIDES } from './guides.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(process.argv[2] || path.join(HERE, '..'));
let pass = 0, total = 0; const ng = [];
const ok = (n, c, d) => { total++; if (c) pass++; else { ng.push(n); console.log('  × ' + n + (d === undefined ? '' : '　→ ' + String(d).slice(0, 220))); } };
const types = { '.html': 'text/html; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png', '.xml': 'application/xml', '.txt': 'text/plain' };
function serve(root) { const srv = http.createServer((q, s) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end('404'); } s.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r({ srv, base: 'http://127.0.0.1:' + srv.address().port }))); }
const PAGES = [['en', '/', 'en', 'en'], ['zh-cn', '/zh-cn/', 'zh-Hans', 'hans'], ['zh-tw', '/zh-tw/', 'zh-Hant', 'hant'], ['ja', '/ja/', 'ja', 'ja'], ['ko', '/ko/', 'ko', 'en']];
const FORBID = [[/99657/, '免許番号'], [/902/, '部屋番号'], [/宅地建物取引業免許|宅建業免許/, '免許の表示'], [/division of Abax|Abax|アバックス|阿巴克斯/i, 'アバックス'], [/Atomu|前山亜杜武|亜杜武/, '個人名（あとむ）'],
  [/¥\s?\d|\d[\d,]*\s?(円|yen|JPY|USD|日元|日圓)|\$\s?\d/i, '料金'], [/guarantor included|off-market|privately marketed|guarantee[ds]?\b|保证|保證|必ず|確実に/i, '保証する表現'], [/Wealth|Investment advisory|资产增值|資產增值/i, '資産運用の案内']];
const KANA = /[ぁ-ゖァ-ヺ]/;
// 2026-11-26 表示の件数のスクリプト（3つ・決まった形）だけを許す
const COUNT_RE = /<!-- fluent-count --><script src="\/assets\/js\/referral-config\.js"><\/script><script src="\/assets\/js\/referral\.js"><\/script><script src="\/assets\/js\/page-view\.js" data-ev="[a-z_]+" data-page="[a-z0-9-]+"><\/script><!-- \/fluent-count -->/g;
const COUNT_ONE = (h, ev, page) => (h.match(COUNT_RE) || []).length === 1 && h.includes(`data-ev="${ev}" data-page="${page}"`);
const NAV = ['#ai-concierge', '#services', '#concierge', '#real-estate', '#about', '#contact'];

const { srv, base } = await serve(ROOT);
const b = await chromium.launch();
try {
  // ---- ファイル ----
  console.log('■ ファイル');
  ok('robots.txt にサイトマップ', /Sitemap: https:\/\/fluent\.co\.jp\/sitemap\.xml/.test(fs.readFileSync(path.join(ROOT, 'robots.txt'), 'utf8')));
  const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  ok('sitemap.xml：5言語のトップ・プライバシーポリシー・生活ガイド（一覧＋各ガイド）・/lp/ と /ja/referral/ は載せない', (sm.match(/<loc>/g) || []).length === (GUIDES.length + 3) * 5 && !/\/lp\/|\/ja\/referral\//.test(sm.replace(/<!--[\s\S]*?-->/g, '')));
  ok('共有用の画像 og.jpg がある（1200×630）', fs.existsSync(path.join(ROOT, 'assets/img/og.jpg')));
  for (const f of ['index.html', 'zh-cn/index.html', 'zh-tw/index.html', 'lp/index.html', 'ja/index.html', 'assets/img/index.html', 'privacy/index.html'])
    ok(`${f}：Formspree（外部のフォーム）へ送らない`, !fs.readFileSync(path.join(ROOT, f), 'utf8').includes('formspree'));
  for (const [f, lang] of [['assets/img/index.html', 'img']]) {
    const s = fs.readFileSync(path.join(ROOT, f), 'utf8');
    ok(`${f}：旧ページは新しいトップへ案内（検索の対象外）`, /http-equiv="refresh" content="0; url=\/"/.test(s) && /noindex/.test(s) && !FORBID.slice(0, 4).some(([re]) => re.test(s)));
  }
  // 2026-11-23：/lp/（英語LP）は紹介で渡すページとして作り直した（詳しい試験は _tools/test-referral.mjs）
  // 2026-12-05：/ja/ は日本語のトップページになった。紹介ページは /ja/referral/ へ移ったため、この試験の対象から外す（test-referral.mjs 側の追随は別途必要）
  for (const f of ['lp/index.html']) {
    const s = fs.readFileSync(path.join(ROOT, f), 'utf8');
    ok(`${f}：紹介用のページ（検索の対象外・免許番号やアバックスの表示なし）`, /<meta name="robots" content="noindex, follow">/.test(s) && !FORBID.slice(0, 4).some(([re]) => re.test(s)) && !/http-equiv="refresh"/.test(s));
  }

  for (const [name, p, htmlLang, cLang] of PAGES) for (const [dev, vp] of [['PC', { width: 1440, height: 900 }], ['スマホ', { width: 390, height: 844 }]]) {
    const tag = `[${name}/${dev}]`;
    const ctx = await b.newContext({ viewport: vp, isMobile: dev === 'スマホ', hasTouch: dev === 'スマホ' });
    const pg = await ctx.newPage(); const errs = [], ext = [];
    pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await pg.route('**/*', r => { const u = r.request().url(); if (!u.startsWith(base)) { ext.push(u); return r.abort(); } return r.continue(); });
    await pg.goto(base + p, { waitUntil: 'load' }); await pg.waitForTimeout(300);
    const html = await pg.content(), txt = await pg.evaluate(() => document.body.innerText);
    if (dev === 'PC') {
      console.log('■ ' + name);
      ok(`${tag} html の言語 ${htmlLang}`, (await pg.getAttribute('html', 'lang')) === htmlLang);
      ok(`${tag} 検索に載せる設定（index, follow）・canonical・hreflang 5言語`, /<meta name="robots" content="index, follow/.test(html) && html.includes(`<link rel="canonical" href="https://fluent.co.jp${p}">`) && ['en', 'zh-Hans', 'zh-Hant', 'ja', 'ko', 'x-default'].every(h => html.includes(`hreflang="${h}"`)));
      ok(`${tag} 題名・説明文がこの言語`, { en: /Relocation/, 'zh-cn': /移居/, 'zh-tw': /移居/, ja: /移住/, ko: /이주/ }[name].test(await pg.title()));
      ok(`${tag} 構造化データ：運営は EIGHTY ONE、不動産業者の型・料金帯なし`, /"parentOrganization":\{"@type":"Organization","name":"EIGHTY ONE Inc\."/.test(html) && !/RealEstateAgent|priceRange/.test(html));
      ok(`${tag} ナビの順番：AI → 生活 → コンシェルジュ → 不動産 → 概要 → お問い合わせ`, JSON.stringify(await pg.$$eval('nav.main a.navlink', as => as.map(a => a.getAttribute('href')))) === JSON.stringify(NAV));
      const ids = await pg.$$eval('a[href^="#"]', as => as.map(a => a.getAttribute('href')).filter(h => h.length > 1));
      const missing = []; for (const h of new Set(ids)) if (!(await pg.$(h))) missing.push(h);
      ok(`${tag} ページ内リンクの行き先がすべてある`, missing.length === 0, missing.join(' '));
      const inner = await pg.$$eval('a[href^="/"]', as => [...new Set(as.map(a => a.getAttribute('href')))]);
      const bad = []; for (const h of inner) { const r = await fetch(base + h); if (r.status !== 200) bad.push(h + ' ' + r.status); }
      ok(`${tag} サイト内のリンク（言語・プライバシー）がすべて開く`, bad.length === 0 && inner.length >= 1, bad.join(' '));
      for (const [re, what] of FORBID) ok(`${tag} 載せない：${what}`, !re.test(txt), (txt.match(re) || [])[0]);
      ok(`${tag} 日本語のかなが混ざらない`, name === 'ja' || !KANA.test(txt), txt.split('\n').filter(l => KANA.test(l)).slice(0, 2).join(' / '));
      ok(`${tag} 運営会社の所在地（目黒区青葉台3-1-1）`, /3-1-1/.test(txt) && /153-0042/.test(txt));
      ok(`${tag} 仲介を行わないこと・運営が株式会社EIGHTY ONEであることを示す`, /EIGHTY ONE/.test(txt) && /(does not act as a real estate broker|不从事不动产中介|不從事不動產仲介|不動産の仲介は行いません|부동산 중개를 하지 않습니다)/.test(txt));
      ok(`${tag} 不動産：仲介は免許を持つ不動産会社が行い、FLUENTは仲介しないと示す`, /(does not act as a real estate broker|不从事不动产中介|不從事不動產仲介|不動産の仲介は行いません|부동산 중개를 하지 않습니다)/.test(txt));
      ok(`${tag} 専門家：FLUENT が専門業務を直接行わないと示す`, /(does not provide these professional services itself|本身不提供这些专业服务|本身不提供這些專業服務|専門業務を直接行うことはありません|전문 서비스를 직접 제공하지는 않습니다)/.test(txt));
      ok(`${tag} チーム：Yumi を最初に表示（ほかの個人名なし）`, (await pg.$$eval('#team .name', e => e.map(x => x.textContent))).join() === 'Yumi Maeyama');
      ok(`${tag} 個人情報：同意なく不動産会社へ渡さないこと・プライバシーポリシーへのリンク`, (await pg.$eval('.ct-consent a', a => a.getAttribute('href'))) === (name === 'en' ? '/privacy/' : `/${name}/privacy/`));
      // サービスの詳細（5つ）
      const n = await pg.$$eval('#services .svc', e => e.length);
      ok(`${tag} サービスは5つ`, n === 5);
      const more = await pg.$$eval('#services .svc-more', e => e.map(x => x.textContent));
      ok(`${tag} 「詳しく」の表示がこの言語`, more.length === 5 && more.every(x => x === { en: 'Details', 'zh-cn': '详情', 'zh-tw': '詳情', ja: '詳しく', ko: '자세히 보기' }[name]), more.join());
      const titles = await pg.$$eval('#services .svc h3', e => e.map(x => x.textContent));
      ok(`${tag} サービスの順番：生活サポート → コンシェルジュ → 賃貸 → 購入 → 専門家`, name === 'en' ? titles.join('|') === 'Relocation & Life Support|Private Lifestyle Concierge|Premium Leasing|Property Acquisition|Professional Network' : titles.length === 5);
      await pg.click('#services .svc:nth-child(3)'); await pg.waitForTimeout(250);
      const md = await pg.$eval('#svcModal', m => m.innerText);
      ok(`${tag} サービスの詳細が開き、この言語で仲介をしないと示す（賃貸）`, /(does not act as a real estate broker|不从事不动产中介|不從事不動產仲介|不動産の仲介は行いません|부동산 중개를 하지 않습니다)/.test(md) && (name === 'ja' || !KANA.test(md)), md.slice(0, 120));
      await pg.keyboard.press('Escape');
      // 言語の切り替え
      const next = name === 'en' ? ['zh', '/zh-cn/'] : ['en', '/'];
      await Promise.all([pg.waitForURL(base + next[1]), pg.click(`nav.main .lang-switch button[data-lang="${next[0]}"]`)]);
      ok(`${tag} 言語ボタンで ${next[1]} へ移る`, pg.url() === base + next[1]);
    } else {
      ok(`${tag} 横にはみ出さない`, await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), await pg.evaluate(() => document.documentElement.scrollWidth));
      ok(`${tag} ファーストビューに AI Concierge のボタン`, await pg.evaluate(() => { const a = document.querySelector('.hero [data-concierge]'); if (!a) return false; const r = a.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.width > 0; }));
      await pg.click('#menuBtn'); await pg.waitForTimeout(300);
      ok(`${tag} メニューに6項目（順番どおり）`, JSON.stringify(await pg.$$eval('#menuOverlay a.mlink', as => as.map(a => a.getAttribute('href')))) === JSON.stringify(NAV));
      await pg.click('#menuOverlay a.mlink[href="#contact"]'); await pg.waitForTimeout(1800);   // なめらかなスクロールに約1秒かかる
      ok(`${tag} メニューからお問い合わせへ移る`, await pg.evaluate(() => { const r = document.getElementById('contact').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }));
      await pg.evaluate(() => window.scrollTo(0, 2500)); await pg.waitForTimeout(400);
      ok(`${tag} 下に固定の AI Concierge ボタン`, (await pg.$eval('#mobileCta', a => a.hasAttribute('data-concierge') && getComputedStyle(a).display !== 'none')));
    }
    // AI Concierge の入口（公開前）
    const hrefs = await pg.$$eval('[data-concierge]', as => as.filter(a => !a.hidden).map(a => a.getAttribute('href')));
    ok(`${tag} 公開前：AI のボタンは説明の欄へ（管理画面の workers.dev に行かない）`, hrefs.length >= 3 && hrefs.every(h => h === '#ai-concierge') && !html.includes('workers.dev'));
    ok(`${tag} 公開前：「まもなく公開」とメールの案内が見える`, await pg.$eval('.ai-soon-note', e => !e.hidden && e.offsetHeight > 0));
    ok(`${tag} 外部への通信がない（フォーム・計測・フォント）`, ext.length === 0, ext.join(' '));
    ok(`${tag} 画面のエラーなし`, errs.length === 0, errs.join(' | '));
    await ctx.close();
  }

  // ---- 生活ガイド（2026-11-26）----
  console.log('■ 生活ガイド');
  const GL = [['en', '', 'en', true], ['zh-cn', 'zh-cn/', 'hans', true], ['zh-tw', 'zh-tw/', 'hant', true], ['ja', 'ja/', 'ja', false], ['ko', 'ko/', 'en', true]];
  for (const [name, dir, appLang, indexed] of GL) {
    const rd = f => fs.readFileSync(path.join(ROOT, dir, f), 'utf8');
    const ix = rd('guides/index.html');
    ok(`[${name}] 生活ガイドの一覧：全ガイドへのリンク・正規URL・${indexed ? '検索に載せる' : '検索に載せない'}・件数のスクリプト1つ`, GUIDES.every(g => ix.includes(`href="/${dir}guides/${g.slug}/"`)) && ix.includes(`<link rel="canonical" href="https://fluent.co.jp/${dir}guides/">`) && (indexed ? /content="index, follow/.test(ix) : /content="noindex, follow"/.test(ix)) && COUNT_ONE(ix, 'view_guide_index', dir ? dir.slice(0, -1) : 'en'));
    let allOk = true, why = '';
    for (const g of GUIDES) {
      const h = rd(`guides/${g.slug}/index.html`);
      const checks = {
        canonical: h.includes(`<link rel="canonical" href="https://fluent.co.jp/${dir}guides/${g.slug}/">`),
        robots: indexed ? /content="index, follow/.test(h) && h.includes('hreflang="x-default"') : /content="noindex, follow"/.test(h) && !h.includes('hreflang='),
        cta: h.includes(`href="/lp/?utm_source=guide-${g.slug}&amp;lang=${appLang}" data-survey-src="guide-${g.slug}" data-survey-lang="${appLang}"`),
        sources: (h.match(/rel="noopener" target="_blank"/g) || []).length === g.sources.length && g.sources.every(s => h.includes(`href="${s.url.replace(/&/g, '&amp;')}"`)),
        checked: h.includes(g.checked),
        scripts: !/<script(?! type="application\/ld\+json")/.test(h.replace(COUNT_RE, '')) && COUNT_ONE(h, 'view_guide', g.slug),
        links: [...h.matchAll(/href="(\/[^"#?]*)"/g)].map(m => m[1]).filter(u => !u.startsWith('/lp/') && !u.startsWith('/assets/')).every(u => fs.existsSync(path.join(ROOT, u, u.endsWith('/') ? 'index.html' : '')))
      };
      const bad = Object.entries(checks).filter(([, v]) => !v).map(([k]) => k);
      if (bad.length) { allOk = false; why += `${g.slug}:${bad.join(',')} `; }
    }
    ok(`[${name}] 各ガイド（${GUIDES.length}本）：正規URL・検索の設定・アンケートへのボタン（${appLang}・流入元 guide-…）・公式情報のリンク・確認日・スクリプトは件数用だけ・内部リンク切れなし`, allOk, why);
  }
  const ij = JSON.parse(fs.readFileSync(path.join(ROOT, 'guides/index.json'), 'utf8'));
  ok('guides/index.json：全ガイド・確認日・公式情報のURL（週次の点検が読む）', ij.guides.length === GUIDES.length && ij.guides.every(g => g.checked && g.sources.length && g.paths.en));
  for (const [name, p] of PAGES) {
    const h = fs.readFileSync(path.join(ROOT, p, 'index.html'), 'utf8');
    ok(`[${name}] トップ：フッターに生活ガイドへのリンクが1つ・件数のスクリプト1つ`, (h.match(/data-guides-link/g) || []).length === 1 && h.includes(`href="${p}guides/" data-guides-link`) && COUNT_ONE(h, 'view_home', p === '/' ? 'en' : p.slice(1, -1)));
  }

  // ---- プライバシーポリシー ----
  console.log('■ プライバシーポリシー');
  for (const [name, p, htmlLang] of PAGES) {
    const pg = await b.newPage(); await pg.goto(base + p + 'privacy/'); const t = await pg.evaluate(() => document.body.innerText);
    ok(`[${name}] プライバシーポリシー：言語・運営者・同意なく提供しない・Cookie なし・請求先`, (await pg.getAttribute('html', 'lang')) === htmlLang && /EIGHTY ONE/.test(t) && /3-1-1/.test(t) && /info@levelu\.jp/.test(t) && /(Cookie|cookies|쿠키)/i.test(t) && (name === 'ja' || !KANA.test(t)));
    await pg.close();
  }

  // ---- AI Concierge を公開したとき（写しで open:true にして組み立て） ----
  console.log('■ AI Concierge の公開後（写しで確認）');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fluent-open-'));
  fs.cpSync(ROOT, tmp, { recursive: true, filter: s => !s.includes(`${path.sep}.git`) });
  const cf = path.join(tmp, '_tools/content.mjs'); fs.writeFileSync(cf, fs.readFileSync(cf, 'utf8').replace("open: false }", "open: true }"));
  execFileSync(process.execPath, [path.join(tmp, '_tools/build.mjs')], { stdio: 'ignore' });
  const o = await serve(tmp);
  for (const [name, p, , cLang] of PAGES) {
    const pg = await b.newPage(); await pg.route('**/*', r => r.request().url().startsWith(o.base) ? r.continue() : r.abort());
    await pg.goto(o.base + p); await pg.waitForTimeout(200);
    const hs = await pg.$$eval('[data-concierge]', as => as.filter(a => !a.closest('[hidden]') && !a.hidden).map(a => a.getAttribute('href')));
    ok(`[${name}] 公開後：AI のボタンは concierge.fluent.co.jp（この言語）へ`, hs.length >= 4 && hs.every(h => h === `https://concierge.fluent.co.jp/?lang=${cLang}`), hs.join(' '));
    ok(`[${name}] 公開後：「まもなく公開」の案内は消える`, await pg.$eval('.ai-soon-note', e => e.hidden));
    const raw = fs.readFileSync(path.join(tmp, p, 'index.html'), 'utf8');
    ok(`[${name}] 公開後：スクリプトなしでも正しいリンク`, raw.includes(`href="https://concierge.fluent.co.jp/?lang=${cLang}"`));
    await pg.close();
  }
  o.srv.close(); fs.rmSync(tmp, { recursive: true, force: true });
} catch (e) { ok('試験が最後まで動いた', false, e.stack); }
finally { await b.close(); srv.close(); }
console.log(`\n結果：${pass} / ${total} 合格`);
process.exit(pass === total ? 0 : 1);
