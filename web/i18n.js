// 画面の文言の日英切替。
//
// **原本は日本語で、コードに書いてある日本語がそのまま鍵になる。**
// 英語は [`i18n-en.js`](./i18n-en.js) の辞書 1 枚に寄せ、呼ぶ側は文字列に
// `t(...)` か `tr` を被せるだけにする。鍵を別に発明しないので、
// コードを読めば画面に何が出るかが分かるまま保てる。
//
// 辞書に無い文は日本語のまま出す (落ちない)。抜けは
// `tools/webtest/i18n.test.mjs` が拾う。
//
// ## 言語の決め方
//
// 1. URL の `?lang=en` / `?lang=ja` — 外から指すとき用 (英語のページからのリンク)
// 2. 左上のボタンで選んだ覚え (localStorage)
// 3. ブラウザの言語 — 日本語なら日本語、それ以外は英語

import { EN, EN_HTML } from './i18n-en.js';

export const LANG_STORE = 'rustx86.lang';

/** 言語を決める。**画面に触らない純粋な関数** (テストから呼べるように) */
export function pickLang(search, stored, navLang) {
  const q = new URLSearchParams(search ?? '').get('lang');
  if (q === 'en' || q === 'ja') return q;
  if (stored === 'en' || stored === 'ja') return stored;
  return String(navLang ?? 'ja').toLowerCase().startsWith('ja') ? 'ja' : 'en';
}

function detect() {
  // node のテストやワーカーから読まれても落ちないようにする (そこでは日本語)
  if (typeof location === 'undefined' || typeof navigator === 'undefined') return 'ja';
  let stored = null;
  try {
    stored = localStorage.getItem(LANG_STORE);
  } catch {
    /* localStorage が使えない環境 (ワーカーなど) */
  }
  return pickLang(location.search, stored, navigator.language);
}

export const LANG = detect();

/** 鍵の `{0}` `{1}` … に値を差す */
export function fill(template, vals) {
  return template.replace(/\{(\d+)\}/g, (_, i) => String(vals[+i]));
}

/** テンプレートの静的な部分から鍵を作る: `${a} を起動中…` → `{0} を起動中…` */
export function keyOf(strings) {
  let k = strings[0];
  for (let i = 1; i < strings.length; i++) k += `{${i - 1}}` + strings[i];
  return k;
}

/** 固定の文を訳す。辞書に無ければそのまま返す */
export function t(ja, lang = LANG) {
  return lang === 'en' ? (EN[ja] ?? ja) : ja;
}

/** 値を差し込む文を訳す。`` tr`${label} を起動中…` `` のように被せる */
export function tr(strings, ...vals) {
  const key = keyOf(strings);
  return fill(LANG === 'en' ? (EN[key] ?? key) : key, vals);
}

const norm = (s) => s.replace(/\s+/g, ' ').trim();

/**
 * HTML に直に書いてある文言を訳す。
 *
 * - 文字だけの場所は、その文字 (空白を詰めたもの) を鍵に辞書を引く
 * - リンクや強調を挟む段落は語順が変わるので、`data-i18n="名前"` を付けて
 *   中身ごと `EN_HTML` の HTML に差し替える
 * - `title` / `aria-label` / `placeholder` も同じ辞書で引く
 */
export function localizeDom(root, lang = LANG) {
  if (lang !== 'en') return;
  const doc = root.ownerDocument ?? root;
  for (const el of root.querySelectorAll('[data-i18n]')) {
    const html = EN_HTML[el.dataset.i18n];
    if (html != null) el.innerHTML = html;
  }
  const walker = doc.createTreeWalker(root, 4 /* NodeFilter.SHOW_TEXT */);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (n.parentElement?.closest('[data-i18n], script, style')) continue;
    const key = norm(n.nodeValue);
    const en = key && EN[key];
    if (!en) continue;
    // 前後の空白は残す (SVG の隣の改行など、組みに効いているものがある)
    const [, head, tail] = n.nodeValue.match(/^(\s*)[\s\S]*?(\s*)$/);
    n.nodeValue = head + en + tail;
  }
  for (const el of root.querySelectorAll('[title], [aria-label], [placeholder]')) {
    for (const a of ['title', 'aria-label', 'placeholder']) {
      const en = el.hasAttribute(a) && EN[norm(el.getAttribute(a))];
      if (en) el.setAttribute(a, en);
    }
  }
}

/** 言語を選び直して読み込み直す。URL の ?lang= は外す (覚えのほうを効かせる) */
export function switchLang(to) {
  try {
    localStorage.setItem(LANG_STORE, to);
  } catch {
    /* 覚えられなくても、下の ?lang= で今回は切り替わる */
  }
  const u = new URL(location.href);
  u.searchParams.delete('lang');
  try {
    if (localStorage.getItem(LANG_STORE) !== to) u.searchParams.set('lang', to);
  } catch {
    u.searchParams.set('lang', to);
  }
  location.href = u.href;
}
