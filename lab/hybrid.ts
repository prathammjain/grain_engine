// The candidate search: the same rows in Postgres, found two ways at once and
// merged. Full text search (the words, stemmed: "thighs" finds "thigh") and
// trigram similarity (letters in common: "chiken" finds "chicken"), fused
// with reciprocal rank fusion, as in Supabase's hybrid search guide.
//
// PGlite runs Postgres inside this process, so nothing is installed or hosted.
// Vectors are the third leg of a full hybrid search and are left out here:
// see the scorecard for why.

import { PGlite } from '@electric-sql/pglite';
import { pg_trgm } from '@electric-sql/pglite/contrib/pg_trgm';

import type { Row } from './current.ts';

const SHORTLIST = 6; // the same number of foods the judge sees today
const DEPTH = 20; // how far down each list is read before merging
const RRF_K = 50; // Supabase's default

export async function loadHybrid(rows: Row[]) {
  const db = await PGlite.create({ extensions: { pg_trgm } });
  await db.exec(`
    create extension pg_trgm;
    -- A typo in a long name scores lower than in a short one.
    set pg_trgm.word_similarity_threshold = 0.4;
    create table foods (
      id text primary key,
      name text not null,
      doc text not null,
      fts tsvector generated always as (to_tsvector('english', doc)) stored
    );
    create index foods_fts on foods using gin (fts);
    create index foods_trgm on foods using gin (doc gin_trgm_ops);
  `);
  for (const r of rows) {
    // The name without its Latin, and every alias, are what people type.
    const name = r.name.replace(/\s*\([^)]*\)/g, '');
    const doc = [name, ...r.aliases].join(' | ').toLowerCase();
    await db.query('insert into foods (id, name, doc) values ($1, $2, $3)', [r.id, name, doc]);
  }

  async function search(query: string): Promise<string[][]> {
    const q = query.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').trim();
    if (!q) return [];
    const words = q.split(/\s+/).join(' | ');
    const { rows: found } = await db.query<{ id: string }>(
      `with words as (
         select id, row_number() over (order by ts_rank_cd(fts, query) desc) as r
         from foods, to_tsquery('english', $1) query
         where fts @@ query
         order by r
         limit $3
       ),
       letters as (
         select id, row_number() over (
           order by greatest(word_similarity($2, doc), similarity($2, doc)) desc
         ) as r
         from foods
         where $2 <% doc or $2 % doc
         order by r
         limit $3
       )
       select coalesce(w.id, l.id) as id
       from words w full join letters l on w.id = l.id
       order by coalesce(1.0 / ($4 + w.r), 0) + coalesce(1.0 / ($4 + l.r), 0) desc
       limit $5`,
      [words, q, DEPTH, RRF_K, SHORTLIST],
    );
    return found.map((f) => [f.id]);
  }

  return { search, close: () => db.close() };
}
