import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';

// The published CSVs contain only unquoted identifiers and unsigned integers.
const ids = new Set();
function load(name, n) {
  const path = new URL('./data/' + name + '.csv', import.meta.url);
  const [head, ...lines] = readFileSync(path, 'utf8').trim().split(/\r?\n/);
  const keys = head.split(',');
  assert.equal(lines.length, n, name);
  return lines.map(line => {
    const fields = line.split(',');
    assert.equal(fields.length, keys.length);
    const row = Object.fromEntries(fields.map((v, i) => {
      assert.match(v, /^[a-z0-9_]+$/);
      return [keys[i], /^\d+$/.test(v) ? Number(v) : v];
    }));
    assert(!ids.has(row.id), 'Duplicate assignment ' + row.id);
    ids.add(row.id);
    return row;
  });
}

const faults = load('faults', 48);
const reviews = load('reviews', 24);
const evidence = load('evidence', 12);
const handoffs = load('handoffs', 6);
const repairs = load('repairs', 84);
const follow = load('clarifications', 36);
const sum = (rows, fn) => rows.reduce((s, r) => s + fn(r), 0);
const kept = (rows, key, value) => rows.filter(r => r[key] === value);
const pct = x => (100 * x).toFixed(1) + '%';
const points = x => (100 * x).toFixed(1);
function mean(rows, fn) {
  assert(rows.length);
  return sum(rows, fn) / rows.length;
}
function bits(row, keys) {
  return sum(keys, key => {
    assert([0, 1].includes(row[key]), row.id);
    return row[key];
  });
}

const report = ['# Results by assignment type',
  'Generated from ' + ids.size + ' rows. Repeats share tasks. Rates across sections measure different outcomes.'];
function table(title, header, rows) {
  report.push('## ' + title, [header, header.map(() => '---'), ...rows]
    .map(cells => '| ' + cells.join(' | ') + ' |').join('\n'));
}
const guides = ['plain', 'gstack', 'pstack', 'pocock', 'superpowers',
  'addy', 'short', 'build', 'design', 'correct', 'eval'];
const probes = [1, 2, 3, 4, 5, 6].map(i => 'probe' + i);
const caught = r => bits(r, probes);
table('Agent-written tests against injected faults',
  ['Guide', 'Runs', 'All behavior checks passed', 'Timer', 'Retry', 'Caught', 'Rate'],
  guides.map(g => {
    const group = kept(faults, 'guide', g);
    const n = ['plain', 'gstack'].includes(g) ? 3 : 2;
    assert.equal(group.length, n * 2);
    const tasks = ['timer', 'settings'].map(t => {
      const rows = kept(group, 'task', t);
      assert.equal(rows.length, n);
      for (const r of rows) {
        assert.equal(r.checks, t === 'timer' ? 22 : 21);
        assert(r.passed <= r.checks);
      }
      return sum(rows, caught) + '/' + n * 6;
    });
    const hits = sum(group, caught);
    return [g, group.length, group.filter(r => r.passed === r.checks).length,
      ...tasks, hits + '/' + n * 12, pct(hits / (n * 12))];
  }));

const tasks = ['queue', 'vocab', 'reader'];
const modes = ['base', 'context', 'feedback', 'both'];
const primary = ['plain', 'build', 'design'];
const score = r => r.passed / r.checks;
const cells = new Set();
for (const r of repairs) {
  assert.equal(r.checks, {queue: 13, vocab: 16, reader: 14}[r.task]);
  assert.equal(r.checks, r.passed + r.regressions + r.unfixed);
  assert([1, 2].includes(r.repeat));
  cells.add([r.guide, r.task, r.inputs, r.repeat].join('/'));
}
assert.equal(cells.size, repairs.length);
const avg = (rows, mode, subset = tasks) => mean(subset, t =>
  mean(kept(kept(rows, 'inputs', mode), 'task', t), score));
const balanced = repairs.filter(r => primary.includes(r.guide));
assert.equal(balanced.length, 72);
table('Mean share of hidden repair checks passed',
  ['Guide', 'Base', 'Context', 'Diagnostic', 'Both'],
  [...primary, 'gstack', 'Balanced three'].map(g => {
    const rows = g === 'Balanced three' ? balanced : kept(repairs, 'guide', g);
    return [g, ...modes.map(m => {
      const absent = g === 'gstack' && ['context', 'feedback'].includes(m);
      const expected = absent ? 0 : g === 'Balanced three' ? 18 : 6;
      assert.equal(kept(rows, 'inputs', m).length, expected);
      return absent ? '—' : pct(avg(rows, m));
    })];
  }));
table('Balanced comparison by task',
  ['Task', 'Base', 'Context', 'Diagnostic', 'Both'],
  tasks.map(t => [t, ...modes.map(m => pct(avg(balanced, m, [t])))]));
table('Diagnostic effect and sensitivity in percentage points',
  ['Tasks', 'Diagnostic effect', 'Context effect', 'Both vs base'],
  ['all', ...tasks].map(omit => {
    const subset = tasks.filter(t => t !== omit);
    const [b, c, f, a] = modes.map(m => avg(balanced, m, subset));
    return [omit === 'all' ? 'All three' : 'Without ' + omit,
      points((f - b + a - c) / 2), points((c - b + a - f) / 2), points(a - b)];
  }));
table('Balanced comparison including regressions',
  ['Inputs', 'Runs', 'Perfect repairs', 'Runs breaking prior behavior'],
  modes.map(m => {
    const rows = kept(balanced, 'inputs', m);
    return [m, rows.length, rows.filter(r => score(r) === 1).length,
      rows.filter(r => r.regressions > 0).length];
  }));
table('Follow-up with the initial context and diagnostic in every condition',
  ['Task', 'Condition', 'Runs', 'Target', 'New variant', 'Complete'],
  ['queue', 'vocab'].flatMap(t => ['matched', 'written', 'runnable'].map(c => {
    const rows = follow.filter(r => r.task === t && r.condition === c);
    assert.equal(rows.length, 6);
    for (const g of primary) for (const rep of [1, 2]) {
      assert.equal(rows.filter(r => r.guide === g && r.repeat === rep).length, 1);
    }
    return [t, c, rows.length, ...['target', 'variation', 'complete']
      .map(k => sum(rows, r => bits(r, [k])))];
  })));
table('Historical review matches',
  ['Guide', 'Reports', 'Matched', 'Targets including repeats', 'Unmatched'],
  ['plain', 'gstack', 'review', 'adversarial'].map(g => {
    const rows = kept(reviews, 'guide', g);
    assert.equal(rows.length, 6);
    return [g, rows.length, ...['matched', 'targets', 'unmatched']
      .map(k => sum(rows, r => r[k]))];
  }));
table('Handoffs to fresh agents',
  ['Original guide', 'Runs', 'Old checks', 'New checks'],
  ['plain', 'gstack'].map(g => {
    const rows = kept(handoffs, 'author_guide', g);
    assert.equal(rows.length, 3);
    for (const r of rows) assert(faults.some(p =>
      p.id === r.parent && p.guide === g && p.task === 'timer'));
    return [g, rows.length, ...['old', 'new'].map(k =>
      sum(rows, r => r[k + '_pass']) + '/' + sum(rows, r => r[k + '_total']))];
  }));
table('Simulated evidence handoffs',
  ['Guide', 'Drafts', 'All criteria met'],
  ['plain', 'prove', 'premerge'].map(g => {
    const rows = kept(evidence, 'guide', g);
    assert.equal(rows.length, 4);
    const flags = ['clip', 'receipt', 'sources', 'links', 'sheet', 'assessment'];
    return [g, rows.length, rows.filter(r => bits(r, flags) === flags.length).length];
  }));

const output = report.join('\n\n') + '\n';
const file = new URL('./RESULTS.md', import.meta.url);
if (process.argv.includes('--check')) {
  assert.equal(readFileSync(file, 'utf8').replaceAll('\r\n', '\n'), output);
  console.log('Verified ' + ids.size + ' records and reproduced RESULTS.md');
} else if (process.argv.includes('--write')) {
  writeFileSync(file, output);
} else {
  process.stdout.write(output);
}
