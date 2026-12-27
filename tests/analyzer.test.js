import test from 'node:test';
import assert from 'node:assert/strict';
import { analyse } from '../js/core/analyzer.js';
import { MAX_ENTRIES } from '../js/core/inputProcessor.js';
import { toCsv, toTsv, safeCell } from '../js/export/csv.js';

const CIN = 'L17110MH1973PLC019786';
const options = { currentYear: 2026 };
const run = (text) => analyse(text, options);

test('empty and blank input gives no results', () => {
  for (const text of ['', '   \n\n\t', null, undefined]) assert.equal(run(text).summary.total, 0);
});

test('trims spaces, ignores blank lines and keeps real line numbers', () => {
  const { results } = run(`\n   ${CIN}   \r\n\r\n\tAAA-1234\t`);
  assert.deepEqual(results.map((r) => [r.line, r.value, r.valid]), [[2, CIN, true], [4, 'AAA-1234', true]]);
});

test('lowercase input is accepted', () => {
  const { results } = run(`${CIN.toLowerCase()}\naaa-1234`);
  assert.ok(results.every((r) => r.valid));
});

test('duplicates point to the first line, ignoring case', () => {
  const { results, summary } = run(`${CIN}\nAAA-1234\n${CIN.toLowerCase()}`);
  assert.equal(results[2].duplicateOf, 1);
  assert.equal(summary.duplicates, 1);
});

test('mixed list: one bad entry does not stop the rest', () => {
  const { summary } = run(`${CIN}\ngarbage\n@@@###\nF01234\nAAA-1234`);
  assert.deepEqual([summary.total, summary.valid, summary.invalid], [5, 2, 3]);
});

test('kind detection sends errors to the right format', () => {
  const { results } = run('X17110MH1973PLC019786\nAAA1234\nAAAA-1234\nF01234\nhello\nL17110');
  assert.deepEqual(results.map((r) => r.kind), ['CIN', 'LLPIN', 'LLPIN', 'FCRN', 'UNKNOWN', 'CIN']);
});

test('a cut-off CIN is explained as a CIN, not as an LLPIN (regression)', () => {
  const [result] = run('L17110').results;
  assert.equal(result.errors[0].code, 'CIN_LENGTH');
});

test('copy-paste artefacts: zero-width characters and en dash', () => {
  const { results } = run(`\uFEFF${CIN}\u200B\nAAA\u20131234`);
  assert.ok(results.every((r) => r.valid));
});

test('look-alike and special characters are rejected', () => {
  const lookAlike = `\u0131${CIN.slice(1)}`;
  const { results } = run(`${lookAlike}\n${CIN},\n<script>alert(1)</script>\n\u{1F600}`);
  assert.ok(results.every((r) => !r.valid && r.errors.length > 0));
});

test('large list is processed; over the limit is refused, not truncated', () => {
  assert.equal(run(Array(MAX_ENTRIES).fill(CIN).join('\n')).summary.total, MAX_ENTRIES);
  assert.throws(() => run(Array(MAX_ENTRIES + 1).fill(CIN).join('\n')), RangeError);
});

test('very long single line is handled', () => {
  assert.equal(run('A'.repeat(100000)).summary.invalid, 1);
});

test('random junk never throws and every invalid entry explains itself', () => {
  const alphabet = 'LUAZ019 -_.,"=\tOMH';
  let seed = 7;
  const random = (n) => { seed = (seed * 48271) % 2147483647; return seed % n; };
  const lines = Array.from({ length: 3000 }, () =>
    Array.from({ length: random(26) + 1 }, () => alphabet[random(alphabet.length)]).join(''));
  for (const r of run(lines.join('\n')).results) {
    assert.ok(r.valid || r.errors.length > 0, JSON.stringify(r.value));
  }
});

test('CSV has a header, one row per entry, and escapes quotes', () => {
  const csv = toCsv(run(`${CIN}\nsay "hi"`).results);
  assert.equal(csv.split('\r\n').length, 3);
  assert.match(csv, /"say ""hi"""/);
});

test('CSV and copy output neutralise spreadsheet formulas', () => {
  assert.equal(safeCell('=1+1'), "'=1+1");
  const { results } = run('=HYPERLINK("http://x")');
  assert.match(toCsv(results), /"'=HYPERLINK/);
  assert.match(toTsv(results), /\t'=HYPERLINK/);
});
