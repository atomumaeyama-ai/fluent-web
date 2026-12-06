// 紹介ページ（/ja/）・英語LP（/lp/）の試験（2026-11-23・ローカルだけ。実際のサイト・受付・AIには何も送らない）
//   node _tools/test-referral.mjs
// 1) 公開前の設定（open:false）：外部への通信ゼロ・メールの案内・CTA・共有・固定バー・載せない文言
// 2) 受付をつないだ写し（open:true → ローカルの Worker）：紹介経路がアクセス → 共有 → 英語LP → 送信まで引き継がれ、スタッフ画面の集計に出る
// 端末：PC（1440）／iPhone 相当（390・タッチ）／Android 相当（412・タッチ）。いずれも Chromium（この環境に Safari はない）
import http from 'http'; import fs from 'fs'; import path from 'path'; import os from 'os'; import crypto from 'crypto'; import { fileURLToPath } from 'url';
import { chromium, devices } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '..');
const APP = process.env.FLUENT_APP || path.resolve(ROOT, '../app-repo/app');   // 2026-11-27：作業フォルダの場所を固定しない（FLUENT_APP で指定・既定は隣の app-repo）   // AI Concierge の Worker（ローカルの試験用）
const { startWorker, fakeAccess, TEAM } = await import(path.join(APP, 'test/harness.mjs'));
let pass = 0, total = 0; const ng = [];
const ok = (n, c, d) => { total++; if (c) { pass++; console.log('  ○ ' + n); } else { ng.push(n); console.log('  × ' + n + (d === undefined ? '' : '　→ ' + String(d).slice(0, 260))); } };
const types = { '.html': 'text/html; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
function serve(root) {
  const srv = http.createServer((q, s) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(root, p);
    if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end('404'); }
    s.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r({ srv, base: 'http://127.0.0.1:' + srv.address().port })));
}
const DEV = {
  PC: { viewport: { width: 1440, height: 900 } },
  iPhone: Object.assign({}, devices['iPhone 13'], { defaultBrowserType: undefined }),
  Android: Object.assign({}, devices['Pixel 7'], { defaultBrowserType: undefined }),
};
const FORBID = [[/優良不動産/, '優良不動産会社'], [/99657|免許番号|東京都知事\(/, '免許番号'], [/アバックス|Abax/i, 'アバックス'], [/¥\s?\d|\d[\d,]*\s?円|\$\s?\d/, '料金'],
  [/必ず|確実に|保証|guarantee/i, '保証する表現'], [/英語が話せる不動産屋|ブティック不動産|不動産屋さん/, '不動産会社としての表示'], [/物件のご提案から契約|契約まで一貫/, '仲介・契約を約束する表現'],
  [/AI\s?Concierge|AIコンシェルジュ/, 'AI相談への直接の案内']];
const SEL = { primary: '[data-cta="form"]', share: '[data-cta="share"]' };
const visible = (pg, sel) => pg.$$eval(sel, es => es.filter(e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && r.bottom > 0 && r.top < innerHeight && !e.closest('.is-hidden') && !e.closest('[hidden]'); }).map(e => e.textContent.trim()));
const barShown = pg => pg.$eval('#stickyCta', e => getComputedStyle(e).display !== 'none' && !e.classList.contains('is-hidden'));
const scrollToEl = (pg, id, at = 'center') => pg.evaluate(([i, a]) => { const e = document.getElementById(i); const r = e.getBoundingClientRect(); window.scrollTo({ top: window.scrollY + r.top - (a === 'center' ? innerHeight / 2 : 0), behavior: 'instant' }); }, [id, at]);
const wait = ms => new Promise(r => setTimeout(r, ms));

const site = await serve(ROOT);
const b = await chromium.launch();
const workers = [];
try {
  // ================= 1. 公開前（open:false） =================
  console.log('\n■ 1. 公開前の設定（どこへも送らない）');
  ok('設定ファイル：公開前は open:false', /open:\s*false/.test(fs.readFileSync(path.join(ROOT, 'assets/js/referral-config.js'), 'utf8')));
  for (const f of ['ja/index.html', 'lp/index.html']) { const s = fs.readFileSync(path.join(ROOT, f), 'utf8'); ok(`${f}：Formspree・外部の計測（Google など）を使わない`, !/formspree|googletagmanager|gtag\(|google-analytics|facebook\.net|clarity\.ms/i.test(s)); }
  for (const [dname, dev] of Object.entries(DEV)) for (const page of ['/ja/', '/lp/']) {
    const tag = `[${dname} ${page}]`;
    const ctx = await b.newContext(dev); const pg = await ctx.newPage(); const errs = [], ext = [], bytes = { n: 0 };
    pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await pg.route('**/*', r => { const u = r.request().url(); if (!u.startsWith(site.base)) { ext.push(u); return r.abort(); } return r.continue(); });
    pg.on('response', async r => { try { bytes.n += (await r.body()).length; } catch { } });
    const t0 = Date.now(); await pg.goto(site.base + page + (page === '/ja/' ? '?ref=clinic001' : '?ch=ja-share'), { waitUntil: 'load' }); const loadMs = Date.now() - t0; await pg.waitForTimeout(250);
    const txt = await pg.evaluate(() => document.body.innerText);
    for (const [re, what] of FORBID) ok(`${tag} 載せない：${what}`, !re.test(txt), (txt.match(re) || [])[0]);
    ok(`${tag} 運営（株式会社EIGHTY ONE・所在地）と、仲介を行わないことを示す`, /EIGHTY ONE/.test(txt) && /3-1-1/.test(txt) && (page === '/ja/' ? /不動産の仲介は行いません/.test(txt) : /do not act as real estate brokers/.test(txt)));
    await pg.locator('img.portrait').scrollIntoViewIfNeeded(); await pg.waitForFunction(() => { const i = document.querySelector('img.portrait'); return i.complete && i.naturalWidth > 0; }, null, { timeout: 5000 }).catch(() => null);
    ok(`${tag} 窓口の Yumi（写真つき）`, /Yumi Maeyama/.test(txt) && await pg.$eval('img.portrait', i => i.complete && i.naturalWidth > 0));
    await pg.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' })); await pg.waitForTimeout(150);
    ok(`${tag} 横にはみ出さない`, await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), await pg.evaluate(() => document.documentElement.scrollWidth));
    if (page === '/ja/') ok(`${tag} 公開前：フォームは出さず、メールの案内（紹介経路を件名に入れる）`, await pg.evaluate(() => !!document.querySelector('form').hidden) && /mailto:hello@fluent\.co\.jp\?subject=.*clinic001/.test(decodeURIComponent(await pg.$eval('#rmailBtn', a => a.href))));
    else {
      ok(`${tag} 英語LP：「Tell us what you need」フォームはない（受付はアンケートに一本化）`, await pg.evaluate(() => !document.querySelector('form')) && !/Tell us what you need/.test(txt));
      ok(`${tag} 英語LP：ふだんの問い合わせ（メール）は残す（紹介経路を件名に入れる）`, /mailto:hello@fluent\.co\.jp\?subject=.*ja-share/.test(decodeURIComponent(await pg.$eval('#lmailBtn', a => a.href))));
      ok(`${tag} 英語LP：回答者特典（15分・オンライン・1人1回・購入義務なし・回答の内容で制限しない・メールで日程）`, /free 15-minute online consultation/.test(txt) && /One per person, online only, with no obligation to buy anything/.test(txt) && /whatever their answers/.test(txt) && /arrange the time with you by email/.test(txt));
      ok(`${tag} 英語LP：公開前はアンケートへリンクせず「まもなく」の案内`, await pg.$eval('[data-survey-open]', e => e.hidden) && await pg.$eval('[data-survey-closed]', e => !e.hidden) && (await pg.$$eval('[data-cta="survey"]', as => as.every(a => a.getAttribute('href') === '#survey'))));
    }
    ok(`${tag} 表示が速い（読み込み ${loadMs}ms・${Math.round(bytes.n / 1024)}KB）`, loadMs < 2500 && bytes.n < 900 * 1024, loadMs + 'ms ' + bytes.n);
    if (page === '/ja/') {
      // CTA：PC はヘッダー、スマホは下の固定バー。名称の統一
      if (dname === 'PC') {
        ok(`${tag} PCヘッダー：「ご紹介・ご相談」「外国人の方に紹介する」（短縮はヘッダーだけ）`, JSON.stringify(await visible(pg, 'header ' + SEL.primary + ', header ' + SEL.share)) === JSON.stringify(['ご紹介・ご相談', '外国人の方に紹介する']));
        for (const y of [1200, 2600, 4200]) { await pg.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), y); await pg.waitForTimeout(150); ok(`${tag} スクロール ${y}px でも2つのCTAが使える（ヘッダー固定）`, (await visible(pg, 'header [data-cta]')).length === 2); }
        ok(`${tag} 固定バーはPCでは出さない`, !(await barShown(pg)));
      } else {
        ok(`${tag} ファーストビュー：「ご紹介・ご相談」「外国人の方にFLUENTを紹介する」`, JSON.stringify(await visible(pg, '.hero [data-cta]')) === JSON.stringify(['ご紹介・ご相談', '外国人の方にFLUENTを紹介する']));
        await pg.evaluate(() => window.scrollTo({ top: 1400, behavior: 'instant' })); await pg.waitForTimeout(450);
        ok(`${tag} 通常のスクロール中は下の固定バーを表示（2つ・正式名称）`, await barShown(pg) && JSON.stringify(await visible(pg, '#stickyCta [data-cta]')) === JSON.stringify(['ご紹介・ご相談', '外国人の方にFLUENTを紹介する']));
        ok(`${tag} 固定バーの文字が切れない`, await pg.$$eval('#stickyCta .btn', bs => bs.every(x => x.scrollWidth <= x.clientWidth + 1)), JSON.stringify(await pg.$$eval('#stickyCta .btn', bs => bs.map(x => [x.scrollWidth, x.clientWidth]))));
        ok(`${tag} 固定バーのボタンは押しやすい大きさ（高さ44px以上）`, await pg.$$eval('#stickyCta .btn', bs => bs.every(x => x.getBoundingClientRect().height >= 44)));
        await scrollToEl(pg, 'contact'); await pg.waitForTimeout(450);
        ok(`${tag} 問い合わせの欄が画面に入ったら固定バーを隠す`, !(await barShown(pg)));
        ok(`${tag} 隠れている間はキーボード操作でも選ばれない`, await pg.$$eval('#stickyCta .btn', bs => bs.every(x => x.tabIndex === -1)));
        await pg.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' })); await pg.waitForTimeout(450);
        ok(`${tag} フッターと重ならない（フッターが見えたら隠す）`, !(await barShown(pg)) && await pg.evaluate(() => { const f = document.getElementById('foot').getBoundingClientRect(), b = document.getElementById('stickyCta').getBoundingClientRect(); return document.getElementById('stickyCta').classList.contains('is-hidden') || b.top >= f.bottom || b.bottom <= f.top; }));
        await pg.evaluate(() => window.scrollTo({ top: 1400, behavior: 'instant' })); await pg.waitForTimeout(450);
        ok(`${tag} 戻ると再び表示`, await barShown(pg));
      }
      // 共有
      await pg.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' })); await pg.waitForTimeout(200);
      await pg.locator(dname === 'PC' ? 'header [data-cta="share"]' : '.hero [data-cta="share"]').click(); await pg.waitForTimeout(300);
      const want = 'https://fluent.co.jp/lp/?ch=partner&ref=clinic001';
      ok(`${tag} 共有の画面が開く：QRコード（紹介元つきのURL）`, await pg.$eval('#shareModal', m => m.classList.contains('open')) && (await pg.getAttribute('#shareQr svg', 'aria-label') || '').includes(want), await pg.getAttribute('#shareQr svg', 'aria-label'));
      ok(`${tag} 共有のURLに紹介経路（ch=partner&ref=clinic001）`, (await pg.textContent('#shareUrlText')) === want.replace('https://', ''));
      ok(`${tag} LINEで送る：LINE の共有画面へ（本文に紹介経路つきURL）`, decodeURIComponent(await pg.getAttribute('#shareLine', 'href')).startsWith('https://line.me/R/share?text=') && decodeURIComponent(await pg.getAttribute('#shareLine', 'href')).includes(want));
      ok(`${tag} メールで送る：本文に紹介経路つきURL`, decodeURIComponent(await pg.getAttribute('#shareMail', 'href')).includes(want));
      ok(`${tag} 端末の共有機能：使える端末だけボタンを出す`, (await pg.$eval('#shareNative', e => !e.hidden)) === (await pg.evaluate(() => !!navigator.share)));
      ok(`${tag} 公開前：共有の画面を開いても外部へ送らない`, ext.length === 0, ext.join(' '));
      await pg.keyboard.press('Escape'); await pg.waitForTimeout(150);
      ok(`${tag} Esc で閉じる`, !(await pg.$eval('#shareModal', m => m.classList.contains('open'))));
      // ご紹介・ご相談 → 問い合わせの欄
      await pg.locator(dname === 'PC' ? 'header [data-cta="form"]' : '.hero [data-cta="form"]').click(); await pg.waitForTimeout(1300);
      ok(`${tag} 「ご紹介・ご相談」で問い合わせの欄へ移る`, await pg.evaluate(() => { const r = document.getElementById('contact').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }));
    } else {
      if (dname !== 'PC') { await pg.evaluate(() => window.scrollTo({ top: 1200, behavior: 'instant' })); await pg.waitForTimeout(450); ok(`${tag} 固定ボタン「Take the 2-minute survey」を表示`, await barShown(pg) && JSON.stringify(await visible(pg, '#stickyCta [data-cta]')) === JSON.stringify(['Take the 2-minute survey']));
        await scrollToEl(pg, 'survey'); await pg.waitForTimeout(450); ok(`${tag} アンケートの欄が見えたら固定ボタンを隠す`, !(await barShown(pg))); }
      ok(`${tag} 日本語のかなが混ざらない（英語のページ）`, !/[ぁ-ゖァ-ヺ]/.test(txt.replace(/株式会社EIGHTY ONE/g, '')));
    }
    ok(`${tag} 外部への通信がない`, ext.length === 0, ext.join(' '));
    ok(`${tag} 画面のエラーなし`, errs.length === 0, errs.join(' | '));
    await ctx.close();
  }
  // 端末の共有機能（navigator.share がある端末）を真似る
  { const ctx = await b.newContext(DEV.iPhone); const pg = await ctx.newPage(); await pg.addInitScript(() => { window.__shared = null; navigator.share = d => { window.__shared = d; return Promise.resolve(); }; });
    await pg.route('**/*', r => r.request().url().startsWith(site.base) ? r.continue() : r.abort());
    await pg.goto(site.base + '/ja/'); await pg.click('.hero [data-cta="share"]'); await pg.waitForTimeout(200);
    ok('[iPhone] 端末の共有機能：「LINE・メールなどで送る」が出る', await pg.$eval('#shareNative', e => !e.hidden));
    await pg.click('#shareNative'); await pg.waitForTimeout(200);
    const d = await pg.evaluate(() => window.__shared);
    ok('[iPhone] 紹介元コードなしで開いた場合、共有の URL は ?ch=ja-share', d && d.url === 'https://fluent.co.jp/lp/?ch=ja-share', JSON.stringify(d));
    await ctx.close(); }

  // ================= 2. 受付をつないだ写し（open:true → ローカルの Worker） =================
  console.log('\n■ 2. 受付をつないだ写し（ローカルの Worker・架空のデータ）');
  const acc = await fakeAccess(); const OWNER = 'maeyama@fluent.co.jp', VIEW = 'viewer@example.com';
  const KEY = crypto.randomBytes(32).toString('base64');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fluent-ref-'));
  fs.cpSync(ROOT, tmp, { recursive: true, filter: s => !s.includes(`${path.sep}.git`) });
  const site2 = await serve(tmp);
  const BASE = { PUBLIC_HOST: '127.0.0.1', ADMIN_HOST: 'admin.test', ACCESS_TEAM_DOMAIN: TEAM, ACCESS_AUD: 'aud-app', ACCESS_CERTS_URL: acc.certs, STAFF_ROLES: JSON.stringify({ [OWNER]: 'owner', [VIEW]: 'viewer' }),
    CLIENT_KEY_SALT: 'test-salt-0123456789abcdef', MIN_INTERVAL_MS: '0', RECORDS_KEY: KEY, REF_SITE_ORIGINS: site2.base, PER_CLIENT_PER_MINUTE: '100', PER_CLIENT_PER_DAY: '1000' };
  // 受付を止めた Worker：404（存在しないのと同じ）
  const off = await startWorker(BASE, 'ref-off'); workers.push(off);
  const offR = await fetch(off.base + '/api/ref/hit', { method: 'POST', headers: { origin: site2.base, 'content-type': 'application/json' }, body: JSON.stringify({ ch: 'ja-share', ev: 'view_ja' }) });
  ok('REF_ENABLED がない Worker：/api/ref/hit は 404', offR.status === 404);
  const w = await startWorker(Object.assign({ REF_ENABLED: 'true', STEP0_ENABLED: 'true' }, BASE), 'ref-on'); workers.push(w);
  fs.writeFileSync(path.join(tmp, 'assets/js/referral-config.js'), `window.FLUENT_REF = { api: '${w.base}', open: true, survey: { url: '${w.base}/', open: true } };\n`);
  const admin = (p, body, who = OWNER) => new Promise((res, rej) => { const u = new URL(w.base); const data = body ? JSON.stringify(body) : undefined;
    const h = { host: 'admin.test', 'cf-access-jwt-assertion': acc.token(who) }; if (data) { h['content-type'] = 'application/json'; h.origin = 'http://admin.test'; h['content-length'] = Buffer.byteLength(data); }
    const r = http.request({ hostname: u.hostname, port: u.port, path: '/api/admin/' + p, method: data ? 'POST' : 'GET', headers: h }, s => { let t = ''; s.on('data', c => t += c); s.on('end', () => { let j = null; try { j = JSON.parse(t); } catch { } res({ status: s.statusCode, json: j }); }); });
    r.on('error', rej); if (data) r.write(data); r.end(); });
  // API の確認
  const api = (p, body, origin = site2.base, extra = {}) => fetch(w.base + p, { method: 'POST', headers: Object.assign({ origin, 'content-type': 'application/json' }, extra), body: JSON.stringify(body) });
  ok('許可していないサイトからは 403', (await api('/api/ref/hit', { ch: 'ja-share', ev: 'view_ja' }, 'https://evil.example')).status === 403);
  const pre = await fetch(w.base + '/api/ref/lead', { method: 'OPTIONS', headers: { origin: site2.base, 'access-control-request-method': 'POST', 'access-control-request-headers': 'content-type' } });
  ok('許可したサイトの事前確認（CORS）に応える', pre.status === 204 && pre.headers.get('access-control-allow-origin') === site2.base);
  ok('決まっていない種類の件数は受け付けない（400）', (await api('/api/ref/hit', { ch: 'ja-share', ev: 'anything' })).status === 400);
  const badLead = await api('/api/ref/lead', { kind: 'lp', name: 'Test', email: 'x', interests: ['life'], consent: true, version: 'fluent-ref-lead-2026-11-23' });
  ok('メールの形が違う問い合わせは 400', badLead.status === 400);
  ok('同意がない問い合わせは 400', (await api('/api/ref/lead', { kind: 'lp', name: '【架空】A', email: 'a@example.invalid', interests: ['life'], consent: false, version: 'fluent-ref-lead-2026-11-23' })).status === 400);
  ok('紹介元コードの登録（スタッフ画面）', (await admin('step0/source', { code: 'clinic001', label: '【架空】〇〇クリニック', kind: 'partner' })).json?.ok === true);
  ok('広告の印の登録（スタッフ画面）', (await admin('step0/source', { code: 'ad-ig1', label: '【架空】Instagram広告1', kind: 'sns' })).json?.ok === true);
  ok('流入元の印の登録：ig-bio（Instagram のプロフィール）', (await admin('step0/source', { code: 'ig-bio', label: '【架空】Instagramプロフィール', kind: 'sns' })).json?.ok === true);

  // 画面：紹介者（PC）が /ja/?ref=clinic001 を開いて共有 → 外国人の方（Android）が英語LPを開き、別のページを見てから戻って登録
  const ctxA = await b.newContext(Object.assign({}, DEV.PC, { permissions: ['clipboard-read', 'clipboard-write'] })); const pa = await ctxA.newPage(); const errA = [];
  pa.on('pageerror', e => errA.push(String(e)));
  await pa.goto(site2.base + '/ja/?ref=clinic001'); await pa.waitForTimeout(300);
  ok('[open] 受付をつなぐとフォームを表示（メールの案内は隠す）', await pa.$eval('#referForm', f => !f.hidden) && await pa.$eval('#rmail', e => e.hidden));
  await pa.click('header [data-cta="share"]'); await pa.waitForTimeout(250); await pa.click('#shareCopy'); await pa.waitForTimeout(300);
  const clip = await pa.evaluate(() => navigator.clipboard.readText());
  ok('[open] URLをコピー：紹介元つきの英語LPのURL', clip === 'https://fluent.co.jp/lp/?ch=partner&ref=clinic001', clip);
  await pa.keyboard.press('Escape');
  // 紹介者からのご紹介・ご相談（架空）
  await pa.fill('#rname', '【架空】紹介 太郎'); await pa.fill('#remail', 'referrer@example.invalid'); await pa.check('input[name="agreed"][value="no"]'); await pa.fill('#rmsg', '【架空】ご家族で赴任予定の方がいます。'); await pa.check('#rconsent');
  await pa.click('#rsend'); await pa.waitForSelector('#rdone:not([hidden])', { timeout: 8000 }).catch(() => null);
  const noJa = ((await pa.textContent('#rdoneNo')) || '').replace('受付番号 ', '');
  ok('[open] ご紹介・ご相談を送ると受付番号（FR-…）を表示', /^FR-[A-Z0-9]{6}$/.test(noJa), noJa);
  ok('[open] 紹介者の画面にエラーなし', errA.length === 0, errA.join(' | '));
  await ctxA.close();

  const ctxB = await b.newContext(DEV.Android); const pb = await ctxB.newPage(); const errB = [];
  pb.on('pageerror', e => errB.push(String(e)));
  await pb.goto(site2.base + '/lp/?ch=partner&ref=clinic001'); await pb.waitForTimeout(300);
  await pb.goto(site2.base + '/'); await pb.waitForTimeout(200);        // ほかのページを見てから
  await pb.goto(site2.base + '/lp/'); await pb.waitForTimeout(300);     // 印のない URL で戻る
  ok('[open] 印のない URL で戻っても、紹介経路を覚えている（この端末に90日）', JSON.stringify(await pb.evaluate(() => window.FluentRef.src())) === JSON.stringify({ ch: 'partner', ref: 'clinic001' }));
  const sv = await pb.$eval('#surveyBtn', x => x.href);
  ok('[open] 英語LPの主なボタンは STEP 0 のアンケートへ直接（同じ流入元の印つき）', sv === w.base + '/?step0=1&lang=en&src=clinic001' && (await pb.$$eval('[data-cta="survey"]', as => as.map(x => x.href))).every(h => h === sv), sv);
  await pb.click('.hero [data-cta="survey"]'); await pb.waitForSelector('[data-testid=screen-s0]', { timeout: 10000 }).catch(() => null);
  ok('[open] 質問の流れを通らずにアンケートが開く', await pb.locator('[data-testid=screen-s0]').count() === 1 && await pb.locator('[data-testid=s0-direct-lead]').count() === 1);
  await pb.click('[data-testid=s0-m_setup-q1-fair]'); await pb.click('[data-testid=s0-m_setup-q2-yes]'); await pb.click('[data-testid=s0-send]');
  await pb.waitForSelector('[data-testid=screen-s0done]', { timeout: 10000 }).catch(() => null);
  ok('[open] 回答後に回答者特典：「無料相談を申し込む」「今回は申し込まない」', await pb.locator('[data-testid=s0-cons-apply]').count() === 1 && await pb.locator('[data-testid=s0-cons-skip]').count() === 1);
  await pb.click('[data-testid=s0-cons-apply]'); await pb.fill('[data-testid=s0-cons-name]', '【架空】Alex Example'); await pb.fill('[data-testid=s0-cons-email]', 'alex@example.invalid'); await pb.click('[data-testid=s0-cons-consent]');
  await pb.click('[data-testid=s0-cons-send]'); await pb.waitForSelector('[data-testid=s0-cons-done]', { timeout: 10000 }).catch(() => null);
  ok('[open] 無料相談の申込みを受け付ける（日時はメールで調整）', await pb.locator('[data-testid=s0-cons-done]').count() === 1);
  // 広告から（utm_source）→ 同じ印でアンケートへ
  const ctxD = await b.newContext(DEV.iPhone); const pd = await ctxD.newPage(); await pd.goto(site2.base + '/lp/?utm_source=ad-ig1'); await pd.waitForTimeout(300);
  ok('[open] 広告の印（utm_source）も同じ形でアンケートへ引き継ぐ', (await pd.$eval('#surveyBtn', x => x.href)) === w.base + '/?step0=1&lang=en&src=ad-ig1' && JSON.stringify(await pd.evaluate(() => window.FluentRef.src())) === JSON.stringify({ ch: 'ad', ref: 'ad-ig1' }));
  await ctxD.close();
  { const ce = await b.newContext(DEV.Android); const pe = await ce.newPage(); await pe.goto(site2.base + '/ja/'); await pe.waitForTimeout(300);
    await scrollToEl(pe, 'contact', 'top'); await pe.waitForTimeout(300); await pe.tap('#rname'); await pe.waitForTimeout(300);
    ok('[open] 日本語ページ：入力中は固定バーを隠す（キーボード表示中）', !(await barShown(pe))); await ce.close(); }
  ok('[open] 外国人の方の画面にエラーなし', errB.length === 0, errB.join(' | '));
  await ctxB.close();
  // QR を読み取った人（紹介元コードなし・ch=ja-share）
  const ctxC = await b.newContext(DEV.iPhone); const pc = await ctxC.newPage(); await pc.goto(site2.base + '/lp/?ch=ja-share'); await pc.waitForTimeout(300); await pc.reload(); await pc.waitForTimeout(300); await ctxC.close();

  // 2026-11-26 トップ・生活ガイドの表示（Instagram のプロフィールから来た人：トップ → ガイド一覧 → ガイド2本、再読み込み1回）
  { const cg = await b.newContext(DEV.iPhone); const pg2 = await cg.newPage(); const eg = []; pg2.on('pageerror', e => eg.push(String(e)));
    await pg2.goto(site2.base + '/?utm_source=ig-bio'); await pg2.waitForTimeout(250);
    await pg2.goto(site2.base + '/guides/'); await pg2.waitForTimeout(250);
    await pg2.goto(site2.base + '/guides/bank-account/'); await pg2.waitForTimeout(250); await pg2.reload(); await pg2.waitForTimeout(250);
    await pg2.goto(site2.base + '/zh-tw/guides/medical-care/'); await pg2.waitForTimeout(250);
    ok('[open] トップ・生活ガイドの画面にエラーなし', eg.length === 0, eg.join(' | ')); await cg.close(); }
  { const r1 = await api('/api/ref/hit', { ch: 'direct', ev: 'view_guide', page: 'not-a-guide' }), r2 = await api('/api/ref/hit', { ch: 'direct', ev: 'view_home', page: 'fr' });
    ok('[open] 決まっていないガイド名・言語は数えない（400）', r1.status === 400 && r2.status === 400); }

  // スタッフ画面の集計
  await wait(300);
  const sum = (await admin('ref', null, VIEW)).json;
  const row = (ch, ref) => (sum.rows || []).find(r => r.ch === ch && r.ref === ref) || { counts: {} };
  const p = row('partner', 'clinic001'), s = row('ja-share', '');
  ok('[集計] clinic001：日本語ページのアクセス 1・共有を開いた 1・URLをコピー 1', p.counts.view_ja === 1 && p.counts.share_open === 1 && p.counts.share_copy === 1, JSON.stringify(p.counts));
  ok('[集計] clinic001：英語LPのアクセス 1（同じタブで戻っても二重に数えない）', p.counts.view_lp === 1, JSON.stringify(p.counts));
  ok('[集計] clinic001：ご紹介・ご相談 1（英語LPのフォームはなし）', p.lead_lp === 0 && p.lead_ja === 1, JSON.stringify(p));
  const s0 = (await admin('step0', null, VIEW)).json, s0r = (s0.bySrcStage || []).find(r => r.src === 'clinic001') || {};
  ok('[STEP 0 集計] clinic001：英語LPの表示1 → 開始1 → 完了1 → 「利用したい」1 → 無料相談の申込み1（同じ流入経路）', s0r.lpViews === 1 && s0r.started === 1 && s0r.completed === 1 && s0r.willing === 1 && s0r.consult === 1, JSON.stringify(s0r));
  ok('[STEP 0 集計] 広告 ad-ig1：英語LPの表示1（まだ回答なし）', ((s0.bySrcStage || []).find(r => r.src === 'ad-ig1') || {}).lpViews === 1, JSON.stringify(s0.bySrcStage));
  ok('[STEP 0 集計] 無料相談の申込み1', s0.stages.consult === 1, JSON.stringify(s0.stages));
  ok('[集計] QR から（ch=ja-share）：英語LPのアクセス 1（再読み込みで増えない）', s.counts.view_lp === 1, JSON.stringify(s.counts));
  { const st = s0.site || {}, ig = (s0.bySrcStage || []).find(r => r.src === 'ig-bio') || {};
    ok('[サイト集計] トップ2（前半の別の人を含む）・ガイド一覧1・ガイド2（再読み込みで増えない）', st.home === 2 && st.guideIndex === 1 && st.guides === 2, JSON.stringify(st));
    ok('[サイト集計] ガイド別：bank-account 1・medical-care 1', st.byGuide && st.byGuide['bank-account'] === 1 && st.byGuide['medical-care'] === 1, JSON.stringify(st.byGuide));
    ok('[サイト集計] 流入元 ig-bio：トップ・ガイドの表示 4（最初の流入元を覚えている）', ig.siteViews === 4, JSON.stringify(ig));
    const days = Object.values(st.byDay || {}); ok('[サイト集計] 日ごとの表示（サイト全体に英語LPも含む）', days.length >= 1 && days.reduce((a, d) => a + d.guides, 0) === 2 && days.reduce((a, d) => a + d.lp, 0) >= 1, JSON.stringify(st.byDay)); }
  // 2026-11-26 ガイドのボタンから、ガイドの言語のアンケートを直接開く（英語LPを通らない）。英語LPに lang 付きで来ても同じ言語
  for (const [gp, lang] of [['/zh-cn/guides/medical-care/', 'hans'], ['/zh-tw/guides/bank-account/', 'hant'], ['/ja/guides/first-14-days/', 'ja'], ['/guides/visa-work/', 'en']]) {
    const cl = await b.newContext(DEV.iPhone); const pl = await cl.newPage(); await pl.goto(site2.base + gp); await pl.waitForTimeout(150);
    const slug = gp.split('/').filter(Boolean).pop();
    const href = await pl.$eval('.cta a.btn', x => x.href);
    ok(`[open] ${gp} のボタン → 英語LPを通らず、アンケートを ${lang} で直接開く（流入元 guide-${slug}）`, href === `${w.base}/?step0=1&lang=${lang}&src=guide-${slug}`, href);
    await pl.goto(site2.base + '/lp/?utm_source=guide-' + slug + '&lang=' + lang); await pl.waitForTimeout(200);
    ok(`[open] 英語LP（lang=${lang} 付き）から進んでも、アンケートは ${lang} で開く`, (await pl.$eval('#surveyBtn', x => x.href)) === `${w.base}/?step0=1&lang=${lang}&src=guide-${slug}`);
    await cl.close(); }
  { const cl = await b.newContext(DEV.PC); const pl = await cl.newPage(); await pl.goto(site2.base + '/lp/?lang=fr'); await pl.waitForTimeout(200);
    ok('[open] 決まっていない言語の指定は英語で開く', /[?&]lang=en(&|$)/.test(await pl.$eval('#surveyBtn', x => x.href))); await cl.close(); }
  ok('[集計] 紹介元の名前（登録した説明）を表示', p.label === '【架空】〇〇クリニック');
  const leads = (await admin('ref-leads', null, VIEW)).json.leads || [];
  ok('[一覧] 閲覧のみの人の一覧に氏名・メールが出ない', leads.length === 1 && !JSON.stringify(leads).includes('example.invalid'));
  ok('[一覧] 閲覧のみの人は中身を開けない（403）', (await admin('ref-leads/' + noJa, null, VIEW)).status === 403);
  ok('[状態] 有効 → 成約 の印を付けられる', (await admin('ref/mark', { no: noJa, status: 'valid' })).json?.ok && (await admin('ref/mark', { no: noJa, status: 'won' })).json?.ok);
  ok('[状態] 閲覧のみの人は印を付けられない（403）', (await admin('ref/mark', { no: noJa, status: 'lost' }, VIEW)).status === 403);
  const p2 = ((await admin('ref', null, VIEW)).json.rows || []).find(r => r.ch === 'partner' && r.ref === 'clinic001');
  ok('[集計] clinic001：有効 1・成約 1', p2 && p2.valid === 1 && p2.won === 1, JSON.stringify(p2));
  ok('[集計] 並び順は成約の多い紹介元が先', (((await admin('ref', null, VIEW)).json.rows || [])[0] || {}).ref === 'clinic001');
  ok('[公開側] 公開の画面からスタッフ用の集計は見えない（404）', (await fetch(w.base + '/api/admin/ref')).status === 404);
  ok('[削除] 管理者は「削除」と入れて問い合わせを消せる', (await admin('ref/lead-delete', { no: noJa, confirm: '削除' })).json?.ok === true && ((await admin('ref-leads', null, VIEW)).json.leads || []).length === 0);
  const bk = (await admin('backup')).json;
  ok('[バックアップ] 紹介経路と無料相談の申込みも含む（暗号化したまま）', bk && bk.ref && bk.ref.daily.length > 0 && bk.step0.consult.length === 1 && !JSON.stringify(bk).includes('alex@example.invalid'));
  site2.srv.close(); fs.rmSync(tmp, { recursive: true, force: true });
} catch (e) { ok('試験が最後まで動いた', false, e.stack); }
finally { await b.close(); site.srv.close(); for (const x of workers) await x.stop().catch(() => { }); }
console.log(`\n結果：${pass} / ${total} 合格`);
process.exit(pass === total && total > 0 ? 0 : 1);
