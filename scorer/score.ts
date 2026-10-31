// Scores the engine on the practice set and writes a scorecard.
//
//   deno task score                        every meal, live engine from ../deficit
//   deno task score --only w01,d01         some meals
//   deno task score --limit 10             the first 10
//   deno task score --engine path/to/index.ts --label my-change
//   deno task score --resume results/<file>.json
//   deno task resume                       the same, from the newest saved run
//
// --resume reuses every answer in that file that has no error and only runs
// the rest, so a run stopped by Groq's daily limit carries on the next day
// without paying for the same meals twice. Reused answers are judged again
// against today's practice set, so a fixed reference value still counts.
//
// Writes results/<date>-<label>.json (every answer) and .md (the scorecard).

import { type Meal, MEALS } from '../practice-set/meals.ts';
import { type EngineAnswer, loadEngine } from './engine.ts';
import {
  type Expected,
  expected,
  judgeKcal,
  judgeProtein,
  median,
  percentile,
  type Verdict,
} from './expected.ts';

const DEFAULT_ENGINE = '../deficit/supabase/functions/food/index.ts';
/** The design's speed target for one Match. */
const TARGET_MS = 9000;

interface Row {
  meal: Meal;
  want: Expected;
  got: EngineAnswer;
  kcal: Verdict;
  protein: Verdict;
}

function args() {
  const a = Deno.args;
  const get = (flag: string) => {
    const i = a.indexOf(flag);
    return i >= 0 ? a[i + 1] : undefined;
  };
  return {
    engine: get('--engine') ?? DEFAULT_ENGINE,
    only: get('--only')?.split(',').map((s) => s.trim()),
    limit: get('--limit') ? Number(get('--limit')) : undefined,
    label: get('--label'),
    resume: get('--resume'),
  };
}

/** KEY=value lines from .env, without overriding the shell. */
function loadDotEnv() {
  let text = '';
  try {
    text = Deno.readTextFileSync('.env');
  } catch {
    return;
  }
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !Deno.env.get(m[1])) Deno.env.set(m[1], m[2].replace(/^["']|["']$/g, ''));
  }
}

const r0 = (n: number) => Math.round(n);
const pct = (n: number | null) => (n == null ? 'n/a' : `${(n * 100).toFixed(1)}%`);
const share = (rows: Row[], f: (r: Row) => boolean) =>
  rows.length ? `${rows.filter(f).length} of ${rows.length}` : 'none';

export async function main() {
  loadDotEnv();
  const opt = args();
  let meals = MEALS;
  if (opt.only) meals = meals.filter((m) => opt.only!.includes(m.id));
  if (opt.limit) meals = meals.slice(0, opt.limit);
  const model = Deno.env.get('GROQ_MODEL') ?? 'openai/gpt-oss-120b';
  const label = opt.label ?? model.replace(/[^a-z0-9.]+/gi, '_');

  console.log(
    `Scoring ${meals.length} meals on ${model} (engine: ${opt.engine}).\n` +
      'Each meal uses roughly 3,000 Groq tokens. On the free tier that comes out of the\n' +
      "same daily allowance as the live app, so a full run can use most of a day's.\n",
  );

  const done = new Map<string, EngineAnswer>();
  if (opt.resume === 'latest') {
    const files = [...Deno.readDirSync('results')]
      .map((e) => e.name)
      .filter((n) => n.endsWith('.json'))
      .sort();
    if (!files.length) throw new Error('No saved run in results/ to resume.');
    opt.resume = `results/${files[files.length - 1]}`;
  }
  if (opt.resume) {
    const saved = JSON.parse(await Deno.readTextFile(opt.resume)) as {
      id: string;
      engine: EngineAnswer;
    }[];
    for (const s of saved) if (!s.engine.error) done.set(s.id, s.engine);
    console.log(`Reusing ${done.size} answers from ${opt.resume}.\n`);
  }

  const engine = await loadEngine(opt.engine);
  const rows: Row[] = [];
  for (const meal of meals) {
    const got = done.get(meal.id) ?? (await engine.parse(meal.text));
    const want = expected(meal);
    const row: Row = {
      meal,
      want,
      got,
      kcal: judgeKcal(got.kcal, want.kcal),
      protein: judgeProtein(got.protein, want.protein),
    };
    rows.push(row);
    const mark = (v: Verdict) => (v.pass ? 'ok  ' : v.twoX ? '2x  ' : 'miss');
    console.log(
      `${meal.id}  kcal ${mark(row.kcal)} ${String(got.kcal).padStart(5)} ` +
        `(${r0(want.kcal.lo)} to ${r0(want.kcal.hi)})  protein ${mark(row.protein)} ` +
        `${String(got.protein).padStart(3)} (${r0(want.protein.lo)} to ${r0(want.protein.hi)})  ` +
        `${(got.ms / 1000).toFixed(1)} s  ${meal.text}${got.error ? `  ERROR ${got.error}` : ''}`,
    );
    if (engine.dailyLimitHit()) {
      console.log("\nGroq's daily limit is used up, stopping. Partial results are saved.");
      break;
    }
  }

  const card = scorecard(rows, model, opt.engine, engine.waited());
  const stamp = new Date().toISOString().slice(0, 16).replace('T', '-').replace(':', '');
  await Deno.mkdir('results', { recursive: true });
  const base = `results/${stamp}-${label}`;
  await Deno.writeTextFile(`${base}.md`, card);
  await Deno.writeTextFile(
    `${base}.json`,
    JSON.stringify(
      rows.map((r) => ({
        id: r.meal.id,
        text: r.meal.text,
        weighed: r.want.weighed,
        expected: { kcal: r.want.kcal, protein: r.want.protein },
        engine: r.got,
        kcal: r.kcal,
        protein: r.protein,
      })),
      null,
      2,
    ),
  );
  console.log(`\n${card.split('\n## Every meal')[0]}`);
  console.log(`Saved ${base}.md and ${base}.json`);
}

function scorecard(rows: Row[], model: string, enginePath: string, waited: number): string {
  const ok = rows.filter((r) => !r.got.error);
  const weighed = ok.filter((r) => r.want.weighed);
  const dishes = ok.filter((r) => !r.want.weighed);
  const twoX = ok.filter((r) => r.kcal.twoX || r.protein.twoX);
  const ms = ok.map((r) => r.got.ms);
  const vsGpt = ok.filter((r) => r.meal.chatgpt);
  const gpt = (r: Row) => ({
    kcal: judgeKcal(r.meal.chatgpt!.kcal, r.want.kcal),
    protein: judgeProtein(r.meal.chatgpt!.protein, r.want.protein),
  });
  const pairs = ok
    .filter((r) => r.meal.sameAs)
    .map((r) => ({ r, base: ok.find((b) => b.meal.id === r.meal.sameAs) }))
    .filter(({ base }) => base)
    .filter(({ r, base }) =>
      Math.abs(r.got.kcal - base!.got.kcal) > Math.max(5, 0.02 * base!.got.kcal)
    );

  const lines = [
    `# Engine scorecard`,
    '',
    `${
      new Date().toISOString().slice(0, 16).replace('T', ' ')
    } UTC, ${model}, engine \`${enginePath}\`.`,
    `${rows.length} meals, ${rows.length - ok.length} errors${
      waited ? `, ${waited} s spent waiting on Groq rate limits` : ''
    }.`,
    '',
    '| Check | India | Global | All | Target |',
    '| --- | --- | --- | --- | --- |',
    byRegion(
      'Weighed meals within 5%, calories',
      weighed,
      (g) => share(g, (r) => r.kcal.pass),
      '90%',
    ),
    byRegion(
      'Weighed meals within 5%, protein',
      weighed,
      (g) => share(g, (r) => r.protein.pass),
      '90%',
    ),
    byRegion(
      'Dish meals inside their range, calories',
      dishes,
      (g) => share(g, (r) => r.kcal.pass),
      '90%',
    ),
    byRegion(
      'Dish meals inside their range, protein',
      dishes,
      (g) => share(g, (r) => r.protein.pass),
      '90%',
    ),
    byRegion('Off by 2x or more', twoX, (g) => String(g.length), '0'),
    byRegion(
      'Median calorie error',
      ok,
      (g) => pct(median(g.map((r) => r.kcal.error))),
      'below ChatGPT',
    ),
    byRegion(
      'Median protein error',
      ok,
      (g) => pct(median(g.map((r) => r.protein.error))),
      'below ChatGPT',
    ),
    `| Rephrasings that changed the answer | | | ${pairs.length} | 0 |`,
    `| Time per meal, median / slowest 5% | | | ${((median(ms) ?? 0) / 1000).toFixed(1)} s / ${
      ((percentile(ms, 95) ?? 0) / 1000).toFixed(1)
    } s | under ${TARGET_MS / 1000} s |`,
    `| Groq tokens per meal, median | | | ${r0(median(ok.map((r) => r.got.tokens)) ?? 0)} | |`,
    '',
  ];

  if (vsGpt.length) {
    lines.push(
      `Against ChatGPT, on the ${vsGpt.length} meals with a recorded ChatGPT answer: ` +
        `median calorie error ${pct(median(vsGpt.map((r) => r.kcal.error)))} for the engine, ` +
        `${pct(median(vsGpt.map((r) => gpt(r).kcal.error)))} for ChatGPT; protein ` +
        `${pct(median(vsGpt.map((r) => r.protein.error)))} against ${
          pct(median(vsGpt.map((r) => gpt(r).protein.error)))
        }.`,
      '',
    );
  } else {
    lines.push('No ChatGPT answers recorded yet, so no comparison.', '');
  }

  const known = ok.filter((r) => r.meal.known);
  if (known.length) {
    lines.push('## Known failures', '');
    for (const r of known) {
      lines.push(
        `- ${r.meal.id} "${r.meal.text}": ${r.got.kcal} kcal (${r0(r.want.kcal.lo)} to ${
          r0(r.want.kcal.hi)
        }) ${r.kcal.pass ? 'fixed' : 'still wrong'}`,
      );
    }
    lines.push('');
  }

  if (twoX.length) {
    lines.push('## Off by 2x or more', '');
    for (const r of twoX) lines.push(`- ${r.meal.id} "${r.meal.text}": ${describe(r)}`);
    lines.push('');
  }
  if (pairs.length) {
    lines.push('## Rephrasings that changed the answer', '');
    for (const { r, base } of pairs) {
      lines.push(
        `- "${base!.meal.text}" ${base!.got.kcal} kcal, "${r.meal.text}" ${r.got.kcal} kcal`,
      );
    }
    lines.push('');
  }

  lines.push(
    '## Every meal',
    '',
    '| Meal | Calories (accepted) | Protein g (accepted) | Time | What the engine matched |',
    '| --- | --- | --- | --- | --- |',
  );
  for (const r of rows) {
    const k = r.got.error
      ? 'error'
      : `${r.got.kcal} ${r.kcal.pass ? 'ok' : r.kcal.twoX ? '2x' : 'miss'}`;
    const p = r.got.error
      ? ''
      : `${r.got.protein} ${r.protein.pass ? 'ok' : r.protein.twoX ? '2x' : 'miss'}`;
    lines.push(
      `| ${r.meal.id} ${r.meal.text} | ${k} (${r0(r.want.kcal.lo)} to ${r0(r.want.kcal.hi)}) | ` +
        `${p} (${r0(r.want.protein.lo)} to ${r0(r.want.protein.hi)}) | ${
          (r.got.ms / 1000).toFixed(1)
        } s | ` +
        `${r.got.error ?? r.got.items.map((i) => `${i.name} ${i.kcal}`).join('; ')} |`,
    );
  }
  return lines.join('\n') + '\n';
}

/** One scorecard row, split into Indian and global meals and all of them. */
function byRegion(
  check: string,
  rows: Row[],
  value: (group: Row[]) => string,
  target: string,
): string {
  const india = rows.filter((r) => !r.meal.global);
  const global = rows.filter((r) => r.meal.global);
  return `| ${check} | ${value(india)} | ${value(global)} | ${value(rows)} | ${target} |`;
}

function describe(r: Row): string {
  return (
    `${r.got.kcal} kcal and ${r.got.protein} g protein, accepted ${r0(r.want.kcal.lo)} to ${
      r0(r.want.kcal.hi)
    } kcal and ${r0(r.want.protein.lo)} to ${r0(r.want.protein.hi)} g. Matched: ` +
    r.got.items.map((i) => `${i.name} x${i.quantity} (${i.serving}) ${i.kcal} kcal`).join('; ')
  );
}

if (import.meta.main) await main();
