import { el } from './dom.js';
import { CIN_SEGMENTS } from '../core/cinValidator.js';

const MAX_SHOWN = 60;
const shorten = (text) => (text.length > MAX_SHOWN ? `${text.slice(0, MAX_SHOWN)}… (${text.length} characters)` : text);

export function renderStats(container, summary) {
  const stat = (label, value, modifier = '') =>
    el('div', `stat ${modifier}`, el('dt', '', label), el('dd', '', value.toLocaleString('en-IN')));
  container.replaceChildren(
    stat('Total entries', summary.total),
    stat('Valid format', summary.valid, 'stat--valid'),
    stat('Invalid', summary.invalid, 'stat--invalid'),
    stat('Repeats', summary.duplicates),
  );
}

/** The CIN cut into its six parts, with the faulty parts highlighted. */
function segmentStrip(result) {
  const strip = el('div', 'segments');
  for (const segment of CIN_SEGMENTS) {
    const bad = result.errors.some((e) => e.start === segment.start);
    const part = el('span', bad ? 'segment segment--bad' : 'segment', result.segments[segment.key]);
    part.title = `${segment.label}${bad ? ' (problem)' : ''}`;
    strip.append(part);
  }
  return strip;
}

function detailFields(details) {
  const fields = details.entityType === 'LLP'
    ? [['Entity', 'Limited Liability Partnership'], ['State and year', 'Not encoded in an LLPIN'], ['Listing status', 'Not applicable']]
    : [
      ['Entity', 'Company'],
      ['Listing status', details.listing],
      ['State of registration', details.roc ? `${details.state} (${details.roc})` : details.state],
      ['Year of incorporation', String(details.year)],
      ['Company type', `${details.companyType} (${details.companyTypeCode})`],
      ['Industry code (NIC)', details.industryCode],
      ['Registration number', details.registrationNumber],
    ];
  return el('dl', 'fields', ...fields.map(([term, value]) => el('div', '', el('dt', '', term), el('dd', '', value))));
}

function card(result) {
  const item = el('li', result.valid ? 'card' : 'card card--invalid');
  item.append(el('div', 'card__head',
    el('span', 'card__line', `Line ${result.line}`),
    el('span', 'card__id', shorten(result.value)),
    result.kind === 'UNKNOWN' ? null : el('span', 'pill pill--neutral', result.kind),
    result.duplicateOf === null ? null : el('span', 'pill pill--neutral', `Same as line ${result.duplicateOf}`),
    el('span', result.valid ? 'pill' : 'pill pill--invalid', result.valid ? '✓ Valid format' : '✕ Invalid'),
  ));

  if (result.segments) item.append(segmentStrip(result));
  if (result.details) item.append(detailFields(result.details));

  const messages = [
    ...result.errors.map((e) => el('li', '', e.message)),
    ...result.warnings.map((w) => el('li', 'note', `Note: ${w.message}`)),
  ];
  if (messages.length) item.append(el('ul', 'issues', ...messages));
  return item;
}

/** Renders up to `limit` cards so that very long lists stay responsive. */
export function renderCards(list, moreButton, results, limit, pageSize) {
  list.replaceChildren(...results.slice(0, limit).map(card));
  if (results.length === 0) list.append(el('li', 'none', 'No entries match this filter.'));
  const remaining = results.length - limit;
  moreButton.hidden = remaining <= 0;
  moreButton.textContent = `Show ${Math.min(remaining, pageSize)} more (${remaining} remaining)`;
}
