const COLUMNS = [
  ['Line', (r) => r.line],
  ['Input', (r) => r.input],
  ['Normalised', (r) => r.value],
  ['Format check', (r) => (r.valid ? 'Valid format' : 'Invalid')],
  ['Identifier', (r) => (r.kind === 'UNKNOWN' ? 'Unrecognised' : r.kind)],
  ['Entity', (r) => r.details?.entityType],
  ['Listing status', (r) => r.details?.listing],
  ['State', (r) => r.details?.state],
  ['State code', (r) => r.details?.stateCode],
  ['RoC', (r) => r.details?.roc],
  ['Year of incorporation', (r) => r.details?.year],
  ['Company type', (r) => r.details?.companyType],
  ['Industry code', (r) => r.details?.industryCode],
  ['Registration number', (r) => r.details?.registrationNumber],
  ['Errors', (r) => r.errors.map((e) => e.message).join(' | ')],
  ['Notes', (r) => r.warnings.map((w) => w.message).join(' | ')],
  ['Duplicate of line', (r) => r.duplicateOf],
];

/**
 * Spreadsheet programs run cells starting with = + - @ as formulas.
 * Pasted text is untrusted, so such cells are prefixed with an apostrophe.
 */
export function safeCell(value) {
  const text = String(value ?? '');
  return /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
}

const quote = (value) => `"${safeCell(value).replace(/"/g, '""')}"`;
const rows = (results) => results.map((r) => COLUMNS.map(([, read]) => read(r)));
const header = COLUMNS.map(([name]) => name);

export function toCsv(results) {
  return [header, ...rows(results)].map((row) => row.map(quote).join(',')).join('\r\n');
}

/** Tab-separated text pastes straight into Excel or Google Sheets columns. */
export function toTsv(results) {
  return [header, ...rows(results)]
    .map((row) => row.map((v) => safeCell(v).replace(/[\t\r\n]+/g, ' ')).join('\t'))
    .join('\n');
}
