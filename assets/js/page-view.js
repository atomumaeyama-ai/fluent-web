/* ページの表示を数える（2026-11-26）。トップ・生活ガイドで使う。件数だけで、人や端末を識別する値は作らない。
 * 送り先・公開の可否は referral-config.js（open:false のあいだは、どこへも送らない）。 */
(function () {
  'use strict';
  var s = document.currentScript, R = window.FluentRef;
  if (!s || !R || typeof R.hit !== 'function') return;
  R.hit(s.getAttribute('data-ev') || '', s.getAttribute('data-page') || '');
  // 2026-11-26 生活ガイドのボタン：アンケートが公開されていれば、英語LPを通らず、ガイドの言語のアンケートを直接開く
  if (R.surveyOpen && typeof R.surveyUrl === 'function') {
    var a = document.querySelectorAll('a[data-survey-src]');
    for (var i = 0; i < a.length; i++) a[i].href = R.surveyUrl(a[i].getAttribute('data-survey-lang') || '', a[i].getAttribute('data-survey-src') || '');
  }
})();
