import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';

const file = name => new URL(name, import.meta.url);
const text = name => readFileSync(file(name), 'utf8').trim().replaceAll('\r', '');
const pct = (a, b) => b ? (100 * a / b).toFixed(1) + '%' : '—';
const count = (rows, fn) => rows.filter(fn).length;
const groups = rows => new Set(rows.map(r => r.group)).size;

// Exact one-sided 95% lower limit, assuming independent recommendations.
function lower(success, total) {
  if (!success) return 0;
  let lo = 0, hi = 1;
  for (let step = 0; step < 60; step++) {
    const p = (lo + hi) / 2;
    let term = p ** total, tail = term;
    for (let i = total; i > success; i--) {
      term *= i * (1 - p) / ((total - i + 1) * p);
      tail += term;
    }
    if (tail < .05) lo = p;
    else hi = p;
  }
  return lo;
}
assert.ok(lower(58, 58) < .95 && lower(59, 59) >= .95);

function dataset(name, folds, groupCount) {
  const [header, ...lines] = text(name + '.csv').split('\n');
  const fields = header.split(',');
  const methods = fields.slice(9);
  assert.equal(new Set(fields).size, fields.length);
  const split = new Map();
  const rows = lines.map(line => {
    const cells = line.split(',');
    assert.equal(cells.length, fields.length);
    const r = Object.fromEntries(fields.map((k, i) => [k, cells[i]]));
    assert.match(r.group, /^g\d+$/);
    assert.equal(split.get(r.group) ?? r.fold, r.fold, 'split leak');
    split.set(r.group, r.fold);
    for (const k of ['vote1', 'vote2', 'reference', 'review_a']) assert.match(r[k], /^[KD]$/);
    if (r.vote1 === r.vote2) assert.equal(r.vote1, r.reference);
    assert.match(r.review_b, name === 'pr' ? /^[KD]$/ : /^-$/);
    for (const k of ['edited', 'random']) assert.match(r[k], name === 'pr' ? /^[01]$/ : /^-$/);
    for (const k of methods) {
      const valid = name === 'pr' ? /^[KDRF]$/ : /^[KDRV]$/;
      assert.match(r[k], r.fold === 'test' ? valid : /^-$/);
    }
    return r;
  });
  assert.equal(groups(rows), groupCount);
  assert.equal(rows.length, folds.reduce((a, b) => a + b));
  assert.deepEqual(['train','dev','test'].map(x => count(rows, r => r.fold === x)), folds);
  return { rows, methods, test: rows.filter(r => r.fold === 'test') };
}

const positive = (r, k) => r[k] === 'D' || (r[k] === 'R' && r.review_a === 'D')
  || (r[k] === 'F' && r.review_b === 'D');
function stats(rows, k) {
  // V was a referral with an unconditional veto. Move the veto ahead of review.
  const needed = rows.filter(r => ['R', 'F'].includes(r[k]));
  const proposed = rows.filter(r => positive(r, k));
  const correct = count(proposed, r => r.reference === 'D');
  const available = count(rows, r => r.reference === 'D');
  return [k, needed.length, pct(rows.length - needed.length, rows.length),
    groups(needed), correct + '/' + proposed.length, pct(correct, proposed.length),
    pct(correct, available), proposed.length ? pct(lower(correct, proposed.length), 1) : '—',
    groups(proposed), count(rows, r => r[k] === 'V')];
}

function section(title, { rows, methods, test }) {
  const both = count(rows, r => r.vote1 === 'D' && r.vote2 === 'D');
  const either = count(rows, r => r.vote1 === 'D' || r.vote2 === 'D');
  return [
    '## ' + title, '',
    'The reference reviewers agreed on ' + count(rows, r => r.vote1 === r.vote2) +
      '/' + rows.length + ' overall. Both recommended removal in ' + both + '/' + either +
      ' cases where either did.', '',
    'The holdout has ' + test.length + ' comments across ' + groups(test) +
      ' groups. The reference marks ' + count(test, r => r.reference === 'D') + ' removable.', '',
    '| Policy | Reviews | Saved | Groups reviewed | Right / proposed | Precision | Recall | Lower bound | Groups with proposals | Vetoes moved |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...methods.map(k => '| ' + stats(test, k).join(' | ') + ' |')
  ].join('\n');
}

const files = dataset('file', [360, 180, 360], 356);
const prs = dataset('pr', [300, 150, 550], 48);
const edited = prs.rows.filter(r => r.edited === '1');
const random = prs.test.filter(r => r.random === '1');
const report = [
  '# Recomputed results',
  '[Study and field guide](README.md) · [Calculation](analyze.mjs)',
  'Reviews count referrals that can affect a decision. Add the last column for original referrals before moving vetoes. Saved compares these review counts with reviewing every comment. Groups are file paths in the first study and PRs in the second. The lower bound is a one-sided 95% lower limit under independence. A dash means no proposals.',
  section('Held-out files', files),
  section('Held-out pull requests', prs),
  'Of ' + edited.length + ' original comments later changed or removed, ' +
    count(edited, r => r.reference === 'D') + ' were judged removable in isolation. The random test slice contained ' +
    count(random, r => r.reference === 'D') + ' removable comments out of ' + random.length + '.'
].join('\n\n') + '\n';
if (process.argv.includes('--write')) writeFileSync(file('RESULTS.md'), report);
else if (process.argv.includes('--check')) {
  assert.equal(text('RESULTS.md'), report.trim());
  console.log('Both datasets and all policy tables verified.');
} else process.stdout.write(report);
