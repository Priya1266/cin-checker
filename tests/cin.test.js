import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCin } from '../js/core/cinValidator.js';
import { COMPANY_TYPES } from '../js/data/companyTypes.js';
import { STATE_CODES } from '../js/data/states.js';

const options = { currentYear: 2026 };
const check = (cin) => validateCin(cin, options);
const codes = (cin) => check(cin).errors.map((e) => e.code);

/** Synthetic CIN builder. These are format fixtures, NOT real companies. */
const make = (o = {}) => {
  const p = { l: 'U', i: '72900', s: 'MH', y: '2015', t: 'PTC', r: '123456', ...o };
  return p.l + p.i + p.s + p.y + p.t + p.r;
};

// Identifiers seen in exchange, company or regulator publications (see README).
const PUBLIC_EXAMPLES = [
  ['L17110MH1973PLC019786', 'Listed', 'Maharashtra', 1973, 'PLC'],
  ['L22210MH1995PLC084781', 'Listed', 'Maharashtra', 1995, 'PLC'],
  ['L65920MH1994PLC080618', 'Listed', 'Maharashtra', 1994, 'PLC'],
  ['L74999PN2018PLC174192', 'Listed', 'Maharashtra', 2018, 'PLC'],
  ['L65910DL1986GOI024862', 'Listed', 'Delhi', 1986, 'GOI'],
  ['U72200TG2015PTC098746', 'Unlisted', 'Telangana', 2015, 'PTC'],
  ['L29269TZ1962PLC000463', 'Listed', 'Tamil Nadu', 1962, 'PLC'],
  ['U63110DC2026PTC473258', 'Unlisted', 'Delhi', 2026, 'PTC'],
  ['U28192MR2026PTC473804', 'Unlisted', 'Maharashtra', 2026, 'PTC'],
];

for (const [cin, listing, state, year, type] of PUBLIC_EXAMPLES) {
  test(`decodes publicly listed example ${cin}`, () => {
    const { valid, details } = check(cin);
    assert.equal(valid, true);
    assert.deepEqual(
      [details.listing, details.state, details.year, details.companyTypeCode, details.entityType],
      [listing, state, year, type, 'Company'],
    );
  });
}

test('wrong length is reported with the count', () => {
  assert.deepEqual(codes('L17110MH1973PLC01978'), ['CIN_LENGTH']);
  assert.match(check('L17110MH1973PLC01978').errors[0].message, /has 20 \(1 too few\)/);
  assert.match(check('L17110MH1973PLC0197860').errors[0].message, /has 22 \(1 too many\)/);
});

test('spaces inside a CIN are rejected with a suggestion', () => {
  const { valid, errors } = check('L17110 MH1973 PLC 019786');
  assert.equal(valid, false);
  assert.match(errors[0].message, /would be L17110MH1973PLC019786/);
});

test('each segment fails independently', () => {
  assert.deepEqual(codes(make({ l: 'X' })), ['CIN_LISTING']);
  assert.deepEqual(codes(make({ i: '72A00' })), ['CIN_INDUSTRY']);
  assert.deepEqual(codes(make({ s: 'ZZ' })), ['CIN_STATE']);
  assert.deepEqual(codes(make({ y: '20X5' })), ['CIN_YEAR_FORMAT']);
  assert.deepEqual(codes(make({ t: 'ABC' })), ['CIN_TYPE']);
  assert.deepEqual(codes(make({ r: '12345A' })), ['CIN_REGISTRATION']);
  assert.deepEqual(codes(make({ r: '000000' })), ['CIN_REGISTRATION_ZERO']);
});

test('several problems are all reported together', () => {
  assert.deepEqual(codes(make({ l: 'X', s: 'ZZ', t: 'ABC' })), ['CIN_LISTING', 'CIN_STATE', 'CIN_TYPE']);
});

test('year boundaries', () => {
  assert.equal(check(make({ y: '1850' })).valid, true);
  assert.equal(check(make({ y: '2026' })).valid, true);
  assert.deepEqual(codes(make({ y: '1849' })), ['CIN_YEAR_RANGE']);
  assert.deepEqual(codes(make({ y: '2027' })), ['CIN_YEAR_RANGE']);
});

test('letter O typed for zero gets a hint', () => {
  assert.match(check(make({ r: '12O456' })).errors[0].message, /letter O/);
});

test('common wrong state abbreviations get a hint', () => {
  assert.match(check(make({ s: 'CG' })).errors[0].message, /CT/);
});

test('object property names are not accepted as codes', () => {
  assert.equal(check(make({ t: '__P' })).valid, false);
  assert.equal(Object.hasOwn(STATE_CODES, 'constructor'), false);
});

test('every mapped state and company type is accepted', () => {
  for (const s of Object.keys(STATE_CODES)) assert.equal(check(make({ s })).valid, true, s);
  for (const t of Object.keys(COMPANY_TYPES)) assert.equal(check(make({ t })).valid, true, t);
});

test('2026 Registrar codes are accepted; an older year adds a note', () => {
  const fresh = check(make({ s: 'DC', y: '2026' }));
  assert.equal(fresh.valid, true);
  assert.equal(fresh.details.roc, 'RoC Delhi-II');
  assert.equal(fresh.warnings.length, 0);
  assert.equal(check(make({ s: 'DC', y: '2015' })).warnings[0].code, 'NEW_ROC_OLD_YEAR');
});

test('unusual combinations warn but stay valid', () => {
  const listedPrivate = check(make({ l: 'L' }));
  assert.equal(listedPrivate.valid, true);
  assert.equal(listedPrivate.warnings[0].code, 'LISTED_PRIVATE');
  assert.equal(check(make({ t: 'OPC', y: '2010' })).warnings[0].code, 'OPC_BEFORE_2014');
});

test('invalid CINs return no decoded details', () => {
  assert.equal(check(make({ s: 'ZZ' })).details, null);
});
