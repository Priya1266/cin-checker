import test from 'node:test';
import assert from 'node:assert/strict';
import { validateLlpin } from '../js/core/llpinValidator.js';

const codes = (v) => validateLlpin(v).errors.map((e) => e.code);

test('accepts AAA-1234 and reports only that it is an LLP', () => {
  const { valid, details } = validateLlpin('AAA-1234');
  assert.equal(valid, true);
  assert.deepEqual(details, { entityType: 'LLP', serial: 'AAA-1234' });
});

test('missing hyphen suggests the fix', () => {
  assert.match(validateLlpin('AAA1234').errors[0].message, /AAA-1234/);
});

test('specific errors for each part', () => {
  assert.deepEqual(codes('AA1-1234'), ['LLPIN_LETTERS']);
  assert.deepEqual(codes('AAA-12A4'), ['LLPIN_DIGITS']);
  assert.deepEqual(codes('AAA-123'), ['LLPIN_LENGTH', 'LLPIN_DIGITS']);
  assert.deepEqual(codes('AAAA-1234'), ['LLPIN_LENGTH', 'LLPIN_LETTERS']);
});

test('other seven or eight character strings are rejected', () => {
  for (const v of ['1234-AAA', 'AAAAAAA', '1234567', 'AAA_1234', 'AAA 1234', 'AAA--123']) {
    assert.equal(validateLlpin(v).valid, false, v);
    assert.ok(validateLlpin(v).errors.length > 0, v);
  }
});

test('0000 is valid format with a note', () => {
  assert.equal(validateLlpin('AAA-0000').warnings.length, 1);
});
