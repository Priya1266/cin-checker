/** Connects the page to the validation engine. No validation logic lives here. */
import { analyse } from './core/analyzer.js';
import { parseInput } from './core/inputProcessor.js';
import { toCsv, toTsv } from './export/csv.js';
import { renderStats, renderCards } from './ui/render.js';
import { downloadCsv, copyText } from './ui/actions.js';

const PAGE_SIZE = 50;
const LARGE_INPUT = 2000;
const EXAMPLE = `L17110MH1973PLC019786
L65910DL1986GOI024862
U72200TG2015PTC098746
U63110DC2026PTC473258
L72900MH2015PTC123456
AAA-1234
u72900mh2015ptc123456
U72900CG2015PTC123456
L17110MH1973PLC01978
AAA1234
L17110MH1973PLC019786`;

const FILTERS = {
  all: ['All', () => true],
  valid: ['Valid', (r) => r.valid],
  invalid: ['Invalid', (r) => !r.valid],
  notes: ['With notes', (r) => r.warnings.length > 0],
  repeats: ['Repeats', (r) => r.duplicateOf !== null],
};

const $ = (id) => document.getElementById(id);
const input = $('input');
const state = { results: [], filter: 'all', limit: PAGE_SIZE, run: 0, stale: false };

function showMessage(text) {
  $('message').textContent = text;
  $('message').hidden = !text;
}

function updateCount() {
  const n = parseInput(input.value).length;
  $('line-count').textContent = `${n.toLocaleString('en-IN')} ${n === 1 ? 'entry' : 'entries'}`;
}

// Export actions are only available when results match the current input.
function syncExportButtons() {
  const disabled = state.results.length === 0 || state.stale;
  $('copy').disabled = disabled;
  $('download').disabled = disabled;
}

function showCards() {
  const visible = state.results.filter(FILTERS[state.filter][1]);
  renderCards($('cards'), $('more'), visible, state.limit, PAGE_SIZE);
}

function showFilters() {
  $('filters').replaceChildren(...Object.entries(FILTERS).map(([key, [label, test]]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chip';
    button.textContent = `${label} (${state.results.filter(test).length})`;
    button.setAttribute('aria-pressed', String(key === state.filter));
    button.addEventListener('click', () => {
      state.filter = key;
      state.limit = PAGE_SIZE;
      showFilters();
      showCards();
    });
    return button;
  }));
}

function reset() {
  state.run += 1; // cancels a check that is still waiting to run
  state.results = [];
  state.stale = false;
  syncExportButtons();
  $('results').hidden = true;
  $('loading').hidden = true;
  $('stale').hidden = true;
  $('empty').hidden = false;
  showMessage('');
}

function validate() {
  reset();
  const text = input.value;
  const count = parseInput(text).length;
  if (count === 0) {
    showMessage('Paste at least one CIN or LLPIN, one per line.');
    input.focus();
    return;
  }

  const run = state.run;
  const work = () => {
    if (run !== state.run) return;
    $('loading').hidden = true;
    try {
      const { results, summary } = analyse(text);
      Object.assign(state, { results, filter: 'all', limit: PAGE_SIZE, stale: false });
      syncExportButtons();
      renderStats($('stats'), summary);
      showFilters();
      showCards();
      $('empty').hidden = true;
      $('results').hidden = false;
      $('stats').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
      showMessage(error instanceof RangeError ? error.message : 'Something went wrong while checking. Please try again.');
      if (!(error instanceof RangeError)) console.error(error);
    }
  };

  if (count > LARGE_INPUT) {
    $('loading').hidden = false;
    setTimeout(work, 30); // lets the spinner paint first
  } else {
    work();
  }
}

$('validate').addEventListener('click', validate);
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) validate();
});
input.addEventListener('input', () => {
  updateCount();
  showMessage('');
  if (state.results.length) {
    state.stale = true;
    $('stale').hidden = false;
    syncExportButtons();
  }
});
$('example').addEventListener('click', () => {
  input.value = EXAMPLE;
  updateCount();
  validate();
});
$('clear').addEventListener('click', () => {
  input.value = '';
  updateCount();
  reset();
  input.focus();
});
$('more').addEventListener('click', () => {
  state.limit += PAGE_SIZE;
  showCards();
});
$('download').addEventListener('click', () => {
  downloadCsv(toCsv(state.results), `cin-check-${new Date().toISOString().slice(0, 10)}.csv`);
});
$('copy').addEventListener('click', async () => {
  const ok = await copyText(toTsv(state.results));
  $('copy').textContent = ok ? 'Copied ✓' : 'Copy blocked — use CSV';
  setTimeout(() => { $('copy').textContent = 'Copy results'; }, 2000);
});

updateCount();
