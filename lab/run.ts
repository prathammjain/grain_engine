// Lookup lab: the engine's search today against the Postgres candidate, on
// the same labelled lookups and the same rows. No model calls, nothing
// hosted, nothing written outside results/ and lab/.cache/.
//
//   cd lab && npm install && npm run lab

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { loadCurrent } from './current.ts';
import { loadHybrid } from './hybrid.ts';
import { buildLookups, type Kind, type Lookup } from './lookups.ts';

type Search = (q: string) => string[][] | Promise<string[][]>;

interface Outcome {
  first: boolean;
  shortlist: boolean;
  ms: number;
  shown: string[][];
}

async function measure(search: Search, lookups: Lookup[]): Promise<Outcome[]> {
  for (const l of lookups.slice(0, 20)) await search(l.query); // warm up
  const out: Outcome[] = [];
  for (const l of lookups) {
    const t = performance.now();
    const shown = await search(l.query);
    const ms = performance.now() - t;
    const right = (ids: string[]) => ids.some((id) => l.answers.includes(id));
    out.push({ first: !!shown[0] && right(shown[0]), shortlist: shown.some(right), ms, shown });
  }
  return out;
}

const pct = (n: number, of: number) => (of ? `${Math.round((100 * n) / of)}%` : 'none');
const quantile = (xs: number[], q: number) => {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(q * s.length))] ?? 0;
};
const ms = (x: number) => (x < 1 ? `${(x * 1000).toFixed(0)} µs` : `${x.toFixed(1)} ms`);

const { rows, search: current } = await loadCurrent();
const lookups = buildLookups(rows);
const hybrid = await loadHybrid(rows);

const a = await measure(current, lookups);
const b = await measure(hybrid.search, lookups);
await hybrid.close();

const names = new Map(rows.map((r) => [r.id, r.name.replace(/\s*\([^)]*\)/g, '')]));
const show = (s: string[][]) =>
  s.length ? s.slice(0, 3).map((ids) => names.get(ids[0]) ?? ids[0]).join(', ') : 'nothing';

const kinds: Kind[] = ['dish', 'ingredient', 'indian name', 'typo', 'alias'];
const lines: string[] = [];
const date = new Date().toISOString().slice(0, 10);
lines.push(`# Lookup lab, ${date}`, '');
lines.push(
  `${lookups.length} labelled lookups over the engine's own ${rows.length} rows ` +
    `(${rows.filter((r) => r.id.startsWith('d:')).length} dishes, ` +
    `${rows.filter((r) => r.id.startsWith('i:')).length} IFCT foods). ` +
    '**Shortlist** is whether a right food is among the up to 6 the judge is shown; ' +
    '**first** is whether it is shown first.',
  '',
);
lines.push('| Lookups | How many | Shortlist today | Shortlist candidate | First today | First candidate |');
lines.push('| --- | ---: | ---: | ---: | ---: | ---: |');
const row = (label: string, idx: number[]) => {
  const n = idx.length;
  const c = (o: Outcome[], k: 'first' | 'shortlist') => idx.filter((i) => o[i][k]).length;
  lines.push(
    `| ${label} | ${n} | ${pct(c(a, 'shortlist'), n)} | ${pct(c(b, 'shortlist'), n)} | ` +
      `${pct(c(a, 'first'), n)} | ${pct(c(b, 'first'), n)} |`,
  );
};
const all = lookups.map((_, i) => i);
row('**All**', all);
row('Clean (no typo, no alias)', all.filter((i) => !['typo', 'alias'].includes(lookups[i].kind)));
for (const k of kinds) row(k[0].toUpperCase() + k.slice(1), all.filter((i) => lookups[i].kind === k));
lines.push('');

lines.push('## Time per lookup', '');
lines.push('| Search | Median | 95th percentile |', '| --- | ---: | ---: |');
lines.push(`| Today (JavaScript over arrays in memory) | ${ms(quantile(a.map((o) => o.ms), 0.5))} | ${ms(quantile(a.map((o) => o.ms), 0.95))} |`);
lines.push(`| Candidate (Postgres in process, PGlite) | ${ms(quantile(b.map((o) => o.ms), 0.5))} | ${ms(quantile(b.map((o) => o.ms), 0.95))} |`);
lines.push('');

const fixed = all.filter((i) => !a[i].shortlist && b[i].shortlist);
const broken = all.filter((i) => a[i].shortlist && !b[i].shortlist);
const neither = all.filter((i) => !a[i].shortlist && !b[i].shortlist);
const list = (title: string, idx: number[]) => {
  lines.push(`## ${title} (${idx.length})`, '');
  if (!idx.length) lines.push('None.');
  for (const i of idx) {
    const l = lookups[i];
    lines.push(
      `* "${l.query}" (${l.kind}): today ${show(a[i].shown)}; candidate ${show(b[i].shown)}`,
    );
  }
  lines.push('');
};
list('Missed today, found by the candidate', fixed);
list('Found today, missed by the candidate', broken);
list('Missed by both', neither);

const here = dirname(fileURLToPath(import.meta.url));
const dir = resolve(here, '../results');
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/lookup-lab-${date}.md`, lines.join('\n'));
writeFileSync(
  `${dir}/lookup-lab-${date}.json`,
  JSON.stringify(
    lookups.map((l, i) => ({ ...l, today: a[i].shown, candidate: b[i].shown })),
    null,
    1,
  ),
);
console.log(lines.slice(0, 16).join('\n'));
console.log(`\nWritten to results/lookup-lab-${date}.md`);
