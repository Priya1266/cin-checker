/**
 * CIN structure (21 characters), e.g. L17110MH1973PLC019786
 *
 *   L      17110      MH       1973   PLC    019786
 *   1      2-6        7-8      9-12   13-15  16-21
 *   list   industry   RoC      year   type   registration no.
 *
 * Every segment is checked on its own, so one bad CIN reports all of its
 * problems at once. These are structural checks only; they say nothing about
 * whether the company exists.
 */
import { STATE_CODES, STATE_CODE_HINTS, NEW_ROC_CODES, NEW_ROC_START_YEAR } from '../data/states.js';
import { COMPANY_TYPES } from '../data/companyTypes.js';
import { issue, describeChar, digitHint, positions } from './issues.js';

export const CIN_LENGTH = 21;
/** The first Indian companies registration law dates from 1850. */
export const MIN_YEAR = 1850;
const OPC_INTRODUCED = 2014;

export const CIN_SEGMENTS = Object.freeze([
  { key: 'listing', label: 'Listing status', start: 1, end: 1 },
  { key: 'industry', label: 'Industry code', start: 2, end: 6 },
  { key: 'state', label: 'State / RoC code', start: 7, end: 8 },
  { key: 'year', label: 'Year of incorporation', start: 9, end: 12 },
  { key: 'companyType', label: 'Company type', start: 13, end: 15 },
  { key: 'registration', label: 'Registration number', start: 16, end: 21 },
]);

function splitSegments(cin) {
  return Object.fromEntries(CIN_SEGMENTS.map((s) => [s.key, cin.slice(s.start - 1, s.end)]));
}

function lengthError(cin) {
  const length = cin.length;
  let message = `A CIN has exactly ${CIN_LENGTH} characters; this has ${length} `
    + `(${Math.abs(CIN_LENGTH - length)} ${length < CIN_LENGTH ? 'too few' : 'too many'}).`;
  const cleaned = cin.replace(/[^A-Z0-9]/g, '');
  if (cleaned !== cin && cleaned.length === CIN_LENGTH) {
    message += ` Without the spaces or punctuation it would be ${cleaned}.`;
  }
  return issue('CIN_LENGTH', message);
}

/** Rules for each segment. Each returns an issue, or null when the segment is fine. */
const segmentRules = {
  listing(value) {
    if (value === 'L' || value === 'U') return null;
    return issue('CIN_LISTING',
      `Character 1 must be L (listed) or U (unlisted); found ${describeChar(value)}.`, 1);
  },

  industry(value) {
    if (/^\d{5}$/.test(value)) return null;
    return issue('CIN_INDUSTRY',
      `${positions(2, 6)} (industry code) must be 5 digits; found "${value}".${digitHint(value)}`, 2, 6);
  },

  state(value) {
    if (Object.hasOwn(STATE_CODES, value)) return null;
    let message = `${positions(7, 8)}: "${value}" is not a recognised state / RoC code.`;
    if (Object.hasOwn(STATE_CODE_HINTS, value)) message += ` CINs use ${STATE_CODE_HINTS[value]}.`;
    return issue('CIN_STATE', message, 7, 8);
  },

  year(value, currentYear) {
    if (!/^\d{4}$/.test(value)) {
      return issue('CIN_YEAR_FORMAT',
        `${positions(9, 12)} (year) must be 4 digits; found "${value}".${digitHint(value)}`, 9, 12);
    }
    const year = Number(value);
    if (year >= MIN_YEAR && year <= currentYear) return null;
    return issue('CIN_YEAR_RANGE',
      `${positions(9, 12)}: year ${value} is outside ${MIN_YEAR}-${currentYear}.`, 9, 12);
  },

  companyType(value) {
    if (Object.hasOwn(COMPANY_TYPES, value)) return null;
    return issue('CIN_TYPE',
      `${positions(13, 15)}: "${value}" is not a recognised company type code `
      + `(expected one of ${Object.keys(COMPANY_TYPES).join(', ')}).`, 13, 15);
  },

  registration(value) {
    if (!/^\d{6}$/.test(value)) {
      return issue('CIN_REGISTRATION',
        `${positions(16, 21)} (registration number) must be 6 digits; found "${value}".${digitHint(value)}`, 16, 21);
    }
    if (value === '000000') {
      return issue('CIN_REGISTRATION_ZERO',
        `${positions(16, 21)}: registration number cannot be 000000.`, 16, 21);
    }
    return null;
  },
};

/** Unusual but not impossible combinations. These never make a CIN invalid. */
function findWarnings({ listing, state, year, companyType }) {
  const warnings = [];
  if (listing === 'L' && COMPANY_TYPES[companyType].isPrivate) {
    warnings.push(issue('LISTED_PRIVATE',
      `Unusual: marked listed (L) but the type ${companyType} is a private company. Check the MCA record.`));
  }
  if (companyType === 'OPC' && Number(year) < OPC_INTRODUCED) {
    warnings.push(issue('OPC_BEFORE_2014',
      'One Person Companies were introduced in 2014. This may be a later conversion; check the MCA record.'));
  }
  if (NEW_ROC_CODES.includes(state) && Number(year) < NEW_ROC_START_YEAR) {
    warnings.push(issue('NEW_ROC_OLD_YEAR',
      `Code ${state} belongs to a Registrar office opened in 2026, but the year is ${year}. Check the MCA record.`));
  }
  if (STATE_CODES[state].evidence === 'secondary') {
    warnings.push(issue('STATE_SECONDARY_SOURCE',
      `State code ${state} comes from secondary references only; we have not checked a sample CIN that uses it.`));
  }
  return warnings;
}

function decode(segments) {
  const state = STATE_CODES[segments.state];
  return {
    entityType: 'Company',
    listing: segments.listing === 'L' ? 'Listed' : 'Unlisted',
    state: state.name,
    roc: state.roc ?? null,
    stateCode: segments.state,
    year: Number(segments.year),
    companyType: COMPANY_TYPES[segments.companyType].label,
    companyTypeCode: segments.companyType,
    industryCode: segments.industry,
    registrationNumber: segments.registration,
  };
}

/**
 * @param {string} cin - already trimmed and upper-cased
 * @param {{currentYear?: number}} [options]
 */
export function validateCin(cin, { currentYear = new Date().getFullYear() } = {}) {
  if (cin.length !== CIN_LENGTH) {
    // Positions are unreliable when the length is wrong, so only the first
    // character (which cannot have shifted by a missing later one) is checked.
    const errors = [lengthError(cin)];
    const listingError = segmentRules.listing(cin.charAt(0));
    if (listingError) errors.push(listingError);
    return { valid: false, errors, warnings: [], details: null, segments: null };
  }

  const segments = splitSegments(cin);
  const errors = CIN_SEGMENTS
    .map(({ key }) => segmentRules[key](segments[key], currentYear))
    .filter(Boolean);
  const valid = errors.length === 0;

  return {
    valid,
    errors,
    warnings: valid ? findWarnings(segments) : [],
    details: valid ? decode(segments) : null,
    segments,
  };
}
