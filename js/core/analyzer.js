/** Turns raw pasted text into result objects plus summary counts. */
import { parseInput, detectKind, MAX_ENTRIES } from './inputProcessor.js';
import { validateCin } from './cinValidator.js';
import { validateLlpin } from './llpinValidator.js';
import { issue } from './issues.js';

function rejected(code, message) {
  return { valid: false, errors: [issue(code, message)], warnings: [], details: null, segments: null };
}

function validateByKind(kind, value, options) {
  switch (kind) {
    case 'CIN': return validateCin(value, options);
    case 'LLPIN': return validateLlpin(value);
    case 'FCRN': return rejected('FCRN',
      'This looks like a foreign company registration number (FCRN). This tool checks CINs and LLPINs only.');
    default: return rejected('UNKNOWN',
      'Not recognised as a CIN (21 characters, starting L or U) or an LLPIN (AAA-1234).');
  }
}

export function analyse(text, options = {}) {
  const entries = parseInput(text);
  if (entries.length > MAX_ENTRIES) {
    throw new RangeError(`Please check at most ${MAX_ENTRIES.toLocaleString('en-IN')} entries at a time `
      + `(you pasted ${entries.length.toLocaleString('en-IN')}).`);
  }

  const firstSeen = new Map();
  const results = entries.map((entry) => {
    const kind = detectKind(entry.value);
    const duplicateOf = firstSeen.get(entry.value) ?? null;
    if (duplicateOf === null) firstSeen.set(entry.value, entry.line);
    return { ...entry, kind, duplicateOf, ...validateByKind(kind, entry.value, options) };
  });

  return { results, summary: summarise(results) };
}

export function summarise(results) {
  const valid = results.filter((r) => r.valid).length;
  return {
    total: results.length,
    valid,
    invalid: results.length - valid,
    duplicates: results.filter((r) => r.duplicateOf !== null).length,
    notes: results.filter((r) => r.warnings.length > 0).length,
  };
}
