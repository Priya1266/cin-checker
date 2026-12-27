export const MAX_ENTRIES = 10000;

/** Invisible characters that sneak in when copying from PDFs, Word or Excel. */
const INVISIBLE = /[\u200B-\u200D\u2060\uFEFF]/g;
const UNICODE_DASHES = /[\u2010-\u2015\u2212]/g;

export function normalise(line) {
  return line
    .replace(INVISIBLE, '')
    .replace(UNICODE_DASHES, '-')
    .trim()
    // Only ASCII letters are upper-cased, so look-alike characters stay visible as errors.
    .replace(/[a-z]/g, (c) => c.toUpperCase());
}

/** Split pasted text into entries, skipping blank lines but keeping line numbers. */
export function parseInput(text) {
  return String(text ?? '')
    .split(/\r\n|\r|\n/)
    .map((raw, index) => ({ line: index + 1, input: raw.trim(), value: normalise(raw) }))
    .filter((entry) => entry.value !== '');
}

/** Guess what the user meant, so the error message can be about the right format. */
export function detectKind(value) {
  const compact = value.replace(/[^A-Z0-9]/g, '');
  if (/^F\d{5}$/.test(compact)) return 'FCRN';
  // The CIN test must come first: a cut-off CIN such as "L17110" also looks
  // like "letters followed by digits" and would otherwise be read as an LLPIN.
  if (compact.length >= 15 || /^[LU]\d{5}/.test(compact)) return 'CIN';
  if (compact.length <= 10 && /^[A-Z]{1,5}\d/.test(compact)) return 'LLPIN';
  return 'UNKNOWN';
}
