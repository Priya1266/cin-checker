/**
 * LLPIN structure: three letters, a hyphen, four digits (e.g. AAA-1234).
 * It is a plain serial number: it does NOT encode state, year or listing status,
 * so none of those are ever "decoded" from it.
 */
import { issue, describeChar, digitHint } from './issues.js';

const LLPIN_PATTERN = /^[A-Z]{3}-\d{4}$/;

function explain(value) {
  const errors = [];

  if (/^[A-Z]{3}\d{4}$/.test(value)) {
    return [issue('LLPIN_HYPHEN',
      `The hyphen is missing after the three letters. Did you mean ${value.slice(0, 3)}-${value.slice(3)}?`, 4)];
  }
  if (value.length !== 8) {
    errors.push(issue('LLPIN_LENGTH',
      `An LLPIN has 8 characters including the hyphen (AAA-1234); this has ${value.length}.`));
  }

  const hyphenCount = value.split('-').length - 1;
  if (hyphenCount !== 1) {
    errors.push(issue('LLPIN_HYPHEN',
      `Expected exactly one hyphen between the letters and digits; found ${hyphenCount}.`));
    const odd = value.match(/[^A-Z0-9-]/);
    if (odd) errors.push(issue('LLPIN_CHARACTER', `Found ${describeChar(odd[0])}, which is not allowed.`));
    return errors;
  }

  const [letters, digits] = value.split('-');
  if (!/^[A-Z]{3}$/.test(letters)) {
    errors.push(issue('LLPIN_LETTERS',
      `The part before the hyphen must be exactly 3 letters; found "${letters}".`, 1, 3));
  }
  if (!/^\d{4}$/.test(digits)) {
    errors.push(issue('LLPIN_DIGITS',
      `The part after the hyphen must be exactly 4 digits; found "${digits}".${digitHint(digits)}`, 5, 8));
  }
  return errors;
}

/** @param {string} value - already trimmed and upper-cased */
export function validateLlpin(value) {
  const valid = LLPIN_PATTERN.test(value);
  const warnings = valid && value.endsWith('-0000')
    ? [issue('LLPIN_ZERO', 'The number part is 0000, which is unlikely to have been issued. Check the MCA record.')]
    : [];

  return {
    valid,
    errors: valid ? [] : explain(value),
    warnings,
    details: valid ? { entityType: 'LLP', serial: value } : null,
    segments: null,
  };
}
