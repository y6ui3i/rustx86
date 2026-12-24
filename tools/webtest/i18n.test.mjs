// 画面の文言の日英切替 (web/i18n.js) のテスト。
//
// **見張るのは「英語で開いたのに日本語が残る」こと。** 文言を足したとき、
// 辞書 (web/i18n-en.js) に英語を足し忘れても画面は落ちない (日本語のまま出る)
// ので、目で見ないと気づけない。ここで機械的に拾う:
//
//   1. JS の t('…') と tr`…` の鍵が、すべて辞書にある
//   2. HTML に直に書いた日本語 (文字・title など) が、すべて辞書にある
//   3. data-i18n の名前が、すべて EN_HTML にある
//   4. 機械の一覧の、画面に出る日本語の項目に、すべて英語がある
//   5. 英語の文が使う {0} {1} … は、鍵が持っている番号だけ
//
//   node --test tools/webtest/i18n.test.mjs

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { pickLang, keyOf, fill, t } from '../../web/i18n.js';
import { EN, EN_HTML, EN_MACHINES } from '../../web/i18n-en.js';
import { MACHINES, ISOS, ROOTFS, SHOWN_FIELDS } from '../../web/machines.js';

const WEB = new URL('../../web/', import.meta.url);
const read = (f) => readFileSync(new URL(f, WEB), 'utf8');
const JP = /[ぁ-んァ-ヶ一-龠]/;
const norm = (s) => s.replace(/\s+/g, ' ').trim();

/** JS から鍵を集める。t('…') は文字列 1 個、tr`…` は ${…} を {n} に置く */
function keysOfJs(src) {
  const keys = [];
  for (const m of src.matchAll(/\bt\(\s*(['"])((?:\\.|(?!\1).)*)\1\s*[,)]/g)) {
    keys.push(m[2].replace(/\\(.)/g, '$1'));
  }
  for (let i = src.indexOf('tr`'); i >= 0; i = src.indexOf('tr`', i + 1)) {
    if (/[\w$]/.test(src[i - 1] ?? '')) continue; // attr` のような別の名前の尻尾
    const strings = [''];
    let j = i + 3;
    for (; src[j] !== '`'; j++) {
      if (src[j] === '\\') {
        strings[strings.length - 1] += src[++j];
      } else if (src[j] === '$' && src[j + 1] === '{') {
        // 対応する } まで読み飛ばす (中の `…` や {…} は数えるだけ)
        let depth = 1;
        for (j += 2; depth; j++) {
          if (src[j] === '{') depth++;
          else if (src[j] === '}') depth--;
        }
        j--;
        strings.push('');
      } else {
        strings[strings.length - 1] += src[j];
      }
    }
    keys.push(keyOf(strings));
  }
  return keys;
}

const jsFiles = readdirSync(WEB).filter((f) => f.endsWith('.js') && !f.startsWith('i18n'));

test('言語は ?lang= → 覚え → ブラウザの言語 の順で決まる', () => {
  assert.equal(pickLang('?lang=en', 'ja', 'ja-JP'), 'en', 'URL がいちばん強い');
  assert.equal(pickLang('?lang=fr', 'ja', 'en-US'), 'ja', '知らない値は無視して覚えに従う');
  assert.equal(pickLang('', 'en', 'ja-JP'), 'en', '選んだ覚えはブラウザの言語より強い');
  assert.equal(pickLang('', null, 'ja-JP'), 'ja');
  assert.equal(pickLang('', null, 'ja'), 'ja');
  assert.equal(pickLang('', null, 'en-US'), 'en');
  assert.equal(pickLang('', null, 'de-DE'), 'en', '日本語以外は英語');
  assert.equal(pickLang('', 'でたらめ', undefined), 'ja', '何も分からなければ原本の日本語');
});

test('鍵は差し込みの場所を {n} で持つ', () => {
  assert.equal(keyOf(['', ' を起動中…']), '{0} を起動中…');
  assert.equal(keyOf(['停止中']), '停止中');
  assert.equal(fill('{1} of {0}', ['a', 'b']), 'b of a', '英語では語順を入れ替えられる');
  assert.equal(t('辞書に無い文', 'en'), '辞書に無い文', '辞書に無ければ日本語のまま (落ちない)');
  assert.equal(t('停止中', 'ja'), '停止中');
  assert.equal(t('停止中', 'en'), EN['停止中']);
});

test('JS の文言はすべて辞書にある', () => {
  const missing = [];
  for (const f of jsFiles) {
    for (const k of keysOfJs(read(f))) if (JP.test(k) && EN[k] == null) missing.push(`${f}: ${k}`);
  }
  assert.deepEqual(missing, []);
});

test('JS に、訳の掛かっていない日本語の文字列が残っていない', () => {
  // 注釈と、訳さないと決めたもの (console のログ、CSS や HTML を抱えた大きな文字列) を除く
  const left = [];
  for (const f of jsFiles) {
    if (f === 'machines.js') continue; // 一覧は EN_MACHINES が被せる (下のテスト)
    const src = read(f)
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/(^|[^:'"`\\])\/\/.*$/gm, '$1');
    for (const line of src.split('\n')) {
      if (!JP.test(line) || /console\.|data-i18n|\btr`|\bt\(/.test(line)) continue;
      // t( の引数が次の行に続いているもの
      if (/^\s*(['"`]).*\1[,)]*;?$/.test(line.trim()) && /\bt\(\s*$/.test(src.slice(0, src.indexOf(line)).trimEnd().slice(-3))) continue;
      left.push(`${f}: ${line.trim()}`);
    }
  }
  // HTML テンプレートの中の日本語は data-i18n の段落の続きの行。行頭が文か <code> で始まる
  const stray = left.filter((l) => !/^debugger\.js: /.test(l) && !/^main\.js: \s*b\.title = LANG/.test(l));
  assert.deepEqual(stray, []);
});

/** HTML から、訳すべき文字と属性を集める (data-i18n の中身は丸ごと差し替えるので除く) */
function keysOfHtml(html) {
  const body = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(style|script)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<head>[\s\S]*?<\/head>/, '');
  const names = [...body.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
  const plain = body.replace(/<(\w+)\b[^>]*data-i18n=[\s\S]*?<\/\1>/g, '');
  const texts = plain.split(/<[^>]*>/).map(norm).filter((s) => JP.test(s));
  const attrs = [...plain.matchAll(/\b(?:title|aria-label|placeholder)="([^"]*)"/g)]
    .map((m) => norm(m[1]))
    .filter((s) => JP.test(s));
  return { names, texts, attrs };
}

test('HTML に直に書いた文言はすべて辞書にある', () => {
  const html = keysOfHtml(read('index.html'));
  const dbg = keysOfHtml(read('debugger.js').match(/const HTML = `([\s\S]*?)\n`;/)[1]);
  const missing = [...html.texts, ...html.attrs, ...dbg.texts, ...dbg.attrs].filter((k) => EN[k] == null);
  assert.deepEqual(missing, []);
  const noHtml = [...html.names, ...dbg.names].filter((n) => EN_HTML[n] == null);
  assert.deepEqual(noHtml, [], 'data-i18n の名前は EN_HTML にある');
  assert.ok(html.names.length >= 3 && dbg.names.length >= 7, '目印を数え損ねていない');
});

test('機械の一覧は、画面に出る項目すべてに英語がある', () => {
  const missing = [];
  for (const m of [...MACHINES, ...ISOS, ...ROOTFS]) {
    const id = m.id ?? m.name;
    for (const f of SHOWN_FIELDS) {
      if (typeof m[f] === 'string' && JP.test(m[f]) && EN_MACHINES[id]?.[f] == null) missing.push(`${id}.${f}`);
    }
    if (m.group && EN[m.group] == null) missing.push(`group ${m.group}`);
  }
  assert.deepEqual(missing, []);
});

test('英語の文は、鍵が持っている番号の差し込みだけを使う', () => {
  const bad = [];
  for (const [k, v] of Object.entries(EN)) {
    const have = new Set([...k.matchAll(/\{(\d+)\}/g)].map((m) => m[1]));
    for (const m of v.matchAll(/\{(\d+)\}/g)) if (!have.has(m[1])) bad.push(`${k} → ${v}`);
  }
  assert.deepEqual(bad, []);
});

test('英語の辞書に日本語が残っていない', () => {
  const left = [
    ...Object.values(EN),
    ...Object.values(EN_HTML),
    ...Object.values(EN_MACHINES).flatMap((m) => Object.values(m)),
  ].filter((v) => JP.test(v));
  assert.deepEqual(left, []);
});
