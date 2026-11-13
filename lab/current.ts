// The engine's search, read from the engine in deficit at run time, so there
// is still one copy of it.
//
// Since 2026-11-14 the search lives in the engine's search.ts and is imported
// as is, including the order the judge sees (dish and IFCT rows together, most
// relevant first). An older engine keeps indianSearch inside index.ts, which
// also starts a server, so for those its source is lifted out of that file
// into a cache file next to this one, and the order is dishes, then IFCT.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const ENGINE = resolve(here, process.env.ENGINE ?? '../../deficit/supabase/functions/food');

export interface Row {
  id: string;
  name: string;
  aliases: string[];
}

const plain = (name: string) => name.replace(/\s*\([^)]*\)/g, '').trim().toLowerCase();

async function liftedIndianSearch() {
  const source = readFileSync(`${ENGINE}/index.ts`, 'utf8');
  const start = source.indexOf('function indianSearch(');
  const end = source.indexOf('\n}\n', start);
  if (start < 0 || end < 0) throw new Error('indianSearch not found in the engine');
  mkdirSync(resolve(here, '.cache'), { recursive: true });
  const lifted = resolve(here, '.cache/indian-search.ts');
  writeFileSync(
    lifted,
    `import { INDIAN_FOODS } from ${JSON.stringify(pathToFileURL(`${ENGINE}/_indian-foods.ts`).href)};\n` +
      `export ${source.slice(start, end + 2)}`,
  );
  return (await import(pathToFileURL(lifted).href)).indianSearch;
}

export async function loadCurrent() {
  const { INDIAN_FOODS } = await import(pathToFileURL(`${ENGINE}/_indian-foods.ts`).href);
  const { IFCT_FOODS } = await import(pathToFileURL(`${ENGINE}/_ifct.ts`).href);
  const { ifctSearch, IFCT_ALIASES } = await import(pathToFileURL(`${ENGINE}/ifct.ts`).href);

  const shared = existsSync(`${ENGINE}/search.ts`)
    ? await import(pathToFileURL(`${ENGINE}/search.ts`).href)
    : null;
  const indianSearch = shared?.indianSearch ?? (await liftedIndianSearch());
  // deno-lint-ignore no-explicit-any
  const order = shared?.byRelevance ?? ((local: any[], ifct: any[]) => [...local, ...ifct]);

  // IFCT answers carry names, not codes: map them back. Two rows share a name
  // ("Cat fish"); either code counts.
  const codes = new Map<string, string[]>();
  for (const f of IFCT_FOODS) {
    const k = plain(f.name);
    codes.set(k, [...(codes.get(k) ?? []), `i:${f.code}`]);
  }

  const rows: Row[] = [
    ...INDIAN_FOODS.map((f: any) => ({ id: `d:${f.id}`, name: f.name, aliases: f.aliases ?? [] })),
    ...IFCT_FOODS.map((f: any) => ({
      id: `i:${f.code}`,
      name: f.name,
      aliases: IFCT_ALIASES[f.code] ?? [],
    })),
  ];

  /**
   * What the judge is shown for one food, in its order: up to three dish
   * rows and up to three IFCT foods. Each entry lists the ids it stands for.
   */
  function search(query: string): string[][] {
    const shown: string[][] = [];
    for (const r of order(indianSearch(query, 3), ifctSearch(query, 3))) {
      const ids = r.source === 'ifct' ? (codes.get(plain(r.name)) ?? []) : [`d:${r.id}`];
      // A food comes back twice when it has a raw and a cooked reading.
      if (!shown.some((x) => x.join() === ids.join())) shown.push(ids);
    }
    return shown;
  }

  return { rows, search };
}
