/* FLUENT 紹介経路（2026-11-23）— /ja/（日本語の紹介ページ）と /lp/（英語LP）で使う。
 * ・URL の ch（経路）と ref（紹介元コード）を読み、この端末に90日だけ覚える（フォーム送信まで引き継ぐ）。人や端末を識別する値は作らない
 * ・アクセス・共有の件数と、フォームの送信を FLUENT の受付（concierge.fluent.co.jp）へ送る。window.FLUENT_REF.open が true のときだけ
 * ・open が false（公開の承認前）のときは、どこへも送らない。フォームの代わりにメールの案内を出す
 */
(function () {
  'use strict';
  var CFG = window.FLUENT_REF || {};
  var OPEN = CFG.open === true && typeof CFG.api === 'string' && /^https:\/\/|^http:\/\/(127\.0\.0\.1|localhost):/.test(CFG.api);
  var API = OPEN ? CFG.api.replace(/\/+$/, '') : '';
  var CODE = /^[a-z0-9][a-z0-9-]{0,23}$/, CH = ['ja-share', 'partner', 'ad', 'direct'];
  var KEY = 'fluent.ref.v1', DAYS = 90;
  function store() { try { return window.localStorage; } catch (e) { return null; } }
  function sess() { try { return window.sessionStorage; } catch (e) { return null; } }

  // URL の印を読む（決まった形だけ）。ref があれば紹介元つき
  function fromUrl() {
    var q; try { q = new URLSearchParams(location.search); } catch (e) { return null; }
    var ch = q.get('ch'), ref = q.get('ref'), src = String(q.get('src') || q.get('utm_source') || '').toLowerCase();
    ref = ref && CODE.test(ref) ? ref : '';
    src = src && CODE.test(src) ? src : '';   // 2026-11-23：広告などの流入元の印（STEP 0 と同じ形・スタッフ画面で登録したものを数える）
    ch = ch && CH.indexOf(ch) >= 0 ? ch : '';
    if (!ch && !ref && !src) return null;
    return { ch: ch || (ref ? 'partner' : src ? 'ad' : 'direct'), ref: ref || src };
  }
  function current() {
    var u = fromUrl(), s = store();
    if (u) { try { s && s.setItem(KEY, JSON.stringify({ ch: u.ch, ref: u.ref, at: Date.now() })); } catch (e) {} return u; }
    try {
      var v = s && JSON.parse(s.getItem(KEY) || 'null');
      if (v && typeof v.at === 'number' && Date.now() - v.at < DAYS * 864e5 && (CH.indexOf(v.ch) >= 0) && (!v.ref || CODE.test(v.ref))) return { ch: v.ch, ref: v.ref || '' };
    } catch (e) {}
    return { ch: 'direct', ref: '' };
  }
  var SRC = current();

  function post(path, body, extraHeaders) {
    if (!OPEN || !window.fetch) return Promise.resolve({ ok: false, offline: true });
    var h = { 'content-type': 'application/json' }; for (var k in (extraHeaders || {})) h[k] = extraHeaders[k];
    return fetch(API + path, { method: 'POST', mode: 'cors', credentials: 'omit', keepalive: path === '/api/ref/hit', headers: h, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j.httpStatus = r.status; j.ok = r.ok && j.ok !== false; return j; }); })
      .catch(function () { return { ok: false, network: true }; });
  }
  // 件数だけ。表示（view_*）は同じタブで1回だけ数える（再読み込みで増やさない）
  // 2026-11-26：page＝どのページか（トップ・生活ガイドの一覧は言語、生活ガイドは記事の名前）。決まった形だけ送る
  function hit(ev, page) {
    if (!OPEN) return;
    page = typeof page === 'string' && /^[a-z0-9][a-z0-9-]{0,39}$/.test(page) ? page : '';
    if (/^view_|^form_open_/.test(ev)) { var ss = sess(), k = 'fluent.ref.seen.' + ev + '.' + page + '.' + SRC.ch + '.' + SRC.ref; try { if (ss && ss.getItem(k)) return; ss && ss.setItem(k, '1'); } catch (e) {} }
    var body = { ch: SRC.ch, ref: SRC.ref, ev: ev }; if (page) body.page = page;
    post('/api/ref/hit', body);
  }
  function lead(payload, token) {
    var b = {}; for (var k in payload) b[k] = payload[k]; b.ch = SRC.ch; b.ref = SRC.ref;
    return post('/api/ref/lead', b, token ? { 'x-turnstile-token': token } : null);
  }
  // 外国人の方へ渡す英語LPのURL（紹介元コードがあれば引き継ぐ）
  function shareUrl() {
    var base = 'https://fluent.co.jp/lp/';
    return SRC.ref ? base + '?ch=partner&ref=' + encodeURIComponent(SRC.ref) : base + '?ch=ja-share';
  }
  // 2026-11-23：英語LPから STEP 0 のアンケートへ直接（同じ流入元の印を引き継ぐ）。公開の承認まで survey.open:false（リンクしない）
  var SV = CFG.survey || {}, SURVEY_OPEN = SV.open === true && typeof SV.url === 'string' && /^https:\/\/|^http:\/\/(127\.0\.0\.1|localhost):/.test(SV.url);
  // 2026-11-26：アンケートの言語。中国語・日本語のガイドから来た人は、その言語で開く（URL の lang、同じタブでは覚えておく）。それ以外は英語
  var LANGS = ['en', 'ja', 'hans', 'hant'], LKEY = 'fluent.survey.lang';
  function surveyLang() {
    var l = ''; try { l = new URLSearchParams(location.search).get('lang') || ''; } catch (e) {}
    var ss = sess();
    if (LANGS.indexOf(l) >= 0) { try { ss && ss.setItem(LKEY, l); } catch (e) {} return l; }
    try { l = (ss && ss.getItem(LKEY)) || ''; } catch (e) { l = ''; }
    return LANGS.indexOf(l) >= 0 ? l : 'en';
  }
  // lang・code を渡すと、それを使う（生活ガイドのボタン：ガイドの言語・guide-<名前>）
  function surveyUrl(lang, code) {
    lang = LANGS.indexOf(lang) >= 0 ? lang : surveyLang();
    code = typeof code === 'string' && CODE.test(code) ? code : (SRC.ref || (SRC.ch === 'ja-share' ? 'ja-share' : ''));
    return SV.url.replace(/\/?$/, '/') + '?step0=1&lang=' + lang + (code ? '&src=' + encodeURIComponent(code) : '');
  }
  function qrSvg(el, text) {
    if (!el || typeof window.qrcode !== 'function') return false;
    var q = window.qrcode(0, 'M'); q.addData(text); q.make();
    el.innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true, alt: '', title: '' });
    var svg = el.querySelector('svg'); if (svg) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'QR code: ' + text); }
    return true;
  }

  // スマホ下の固定ボタン：ふだんは表示。フォーム（とフッター）が画面に入ったら隠す。入力中・キーボード表示中も隠す
  function stickyBar(bar, watch) {
    if (!bar) return;
    var seen = {}, typing = false, kb = false;
    function upd() {
      var hide = typing || kb; for (var k in seen) if (seen[k]) hide = true;
      bar.classList.toggle('is-hidden', hide); bar.setAttribute('aria-hidden', hide ? 'true' : 'false');
      var a = bar.querySelectorAll('a,button'); for (var i = 0; i < a.length; i++) a[i].tabIndex = hide ? -1 : 0;
      document.body.classList.toggle('bar-on', !hide);
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { seen[e.target.id || e.target.tagName] = e.isIntersecting; }); upd(); }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
      (watch || []).forEach(function (el) { if (el) io.observe(el); });
    } else {
      window.addEventListener('scroll', function () { (watch || []).forEach(function (el) { if (!el) return; var r = el.getBoundingClientRect(); seen[el.id || el.tagName] = r.top < innerHeight * 0.92 && r.bottom > 0; }); upd(); }, { passive: true });
    }
    var isField = function (t) { return t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && !/^(checkbox|radio|button|submit)$/.test(t.type || ''); };
    document.addEventListener('focusin', function (e) { if (isField(e.target)) { typing = true; upd(); } });
    document.addEventListener('focusout', function () { setTimeout(function () { typing = isField(document.activeElement); upd(); }, 0); });
    if (window.visualViewport) {
      var base = window.innerHeight;
      var onVV = function () { var h = window.visualViewport.height; if (!typing) base = Math.max(base, window.innerHeight); kb = base - h > 150; upd(); };
      window.visualViewport.addEventListener('resize', onVV);
    }
    upd();
  }

  window.FluentRef = { open: OPEN, surveyOpen: SURVEY_OPEN, surveyUrl: surveyUrl, src: function () { return { ch: SRC.ch, ref: SRC.ref }; }, hit: hit, lead: lead, shareUrl: shareUrl, qrSvg: qrSvg, stickyBar: stickyBar };
})();
