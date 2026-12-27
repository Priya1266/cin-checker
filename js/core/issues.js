/** A problem (or note) about one identifier. `start`/`end` are 1-based positions. */
export function issue(code, message, start = null, end = start) {
  return { code, message, start, end };
}

/** Describe a character so that invisible or odd ones can still be understood. */
export function describeChar(char) {
  if (char === ' ') return 'a space';
  if (/^[\x21-\x7e]$/.test(char)) return `"${char}"`;
  return `a non-standard character (U+${char.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')})`;
}

/** Extra help for the classic letter/digit mix-ups in a numeric field. */
export function digitHint(value) {
  if (/O/.test(value)) return ' Did you type the letter O instead of the digit 0?';
  if (/[IL]/.test(value)) return ' Did you type a letter instead of the digit 1?';
  return '';
}

export const positions = (start, end) => (start === end ? `Character ${start}` : `Characters ${start}-${end}`);
