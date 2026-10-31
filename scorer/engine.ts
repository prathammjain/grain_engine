// Runs the live engine, the app's `food` edge function, in this process, so
// the score is for the exact code users get. Nothing is deployed and nothing
// touches production data:
//
// - sign in is faked (the function checks a user before anything else)
// - the shared answer cache and the run log are switched off, so every meal is
//   worked out fresh and no eval run lands in `engine_runs`
// - Groq and USDA are called for real, with the keys from .env
//
// Groq's per minute limits are waited out here, so a run on the free tier is
// slow rather than broken. Hitting the daily limit stops the run.

import { resolve, toFileUrl } from './path.ts';

const FAKE_SUPABASE = 'https://scorer.invalid';

export interface EngineItem {
  name: string;
  serving: string;
  quantity: number;
  kcal: number;
  protein: number;
  source?: string;
  confidence?: string;
}

/** One model call inside a Match, in the order the engine made them. */
export interface ModelCall {
  stage: 'split' | 'judge';
  ms: number;
  tokens: number;
  /** For the judge: each food with the candidates it was shown. */
  input?: unknown;
  /** What the model answered, parsed. */
  output: unknown;
}

/** How the engine reached its answer, for reading failures stage by stage. */
export interface Trace {
  calls: ModelCall[];
  usda: { calls: number; failed: number };
}

export interface EngineAnswer {
  kcal: number;
  protein: number;
  items: EngineItem[];
  note?: string;
  ms: number;
  tokens: number;
  error?: string;
  trace?: Trace;
}

export interface Engine {
  parse(text: string): Promise<EngineAnswer>;
  /** Set once Groq says the day's allowance is used up. */
  dailyLimitHit: () => boolean;
  /** Seconds spent waiting out per minute limits. */
  waited: () => number;
}

export async function loadEngine(path: string): Promise<Engine> {
  for (const key of ['GROQ_API_KEY', 'USDA_API_KEY']) {
    if (!Deno.env.get(key)?.trim()) {
      throw new Error(`${key} is not set. Put it in grain_engine/.env (see README).`);
    }
  }
  Deno.env.set('SUPABASE_URL', FAKE_SUPABASE);
  Deno.env.set('SUPABASE_ANON_KEY', 'scorer');
  // Without a service role key the function skips its cache and run log.
  Deno.env.delete('SUPABASE_SERVICE_ROLE_KEY');
  Deno.env.delete('SUPABASE_SECRET_KEY');

  let tokens = 0;
  let waited = 0;
  let dailyLimit = false;
  let calls: ModelCall[] = [];
  let usda = { calls: 0, failed: 0 };
  const realFetch = globalThis.fetch;

  globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    if (url.startsWith(FAKE_SUPABASE)) {
      return url.includes('/auth/v1/user')
        ? new Response(JSON.stringify({ id: 'scorer' }))
        : new Response('[]');
    }
    const groq = url.includes('api.groq.com');
    const isUsda = url.includes('api.nal.usda.gov');
    if (isUsda) usda.calls++;
    for (let tries = 0;; tries++) {
      const started = Date.now();
      let res: Response;
      try {
        res = await realFetch(input, init);
      } catch (e) {
        if (isUsda) usda.failed++;
        throw e;
      }
      if (isUsda && !res.ok) usda.failed++;
      if (groq && res.status === 429 && tries < 8) {
        const body = await res.clone().text();
        if (/per day|\(TPD\)|\(RPD\)/i.test(body)) {
          dailyLimit = true;
          return res;
        }
        const wait = Number(res.headers.get('retry-after')) || 20;
        waited += wait;
        await new Promise((r) => setTimeout(r, wait * 1000));
        continue;
      }
      if (groq && res.ok) {
        const data = await res.clone().json().catch(() => null);
        const used = Number(data?.usage?.total_tokens) || 0;
        tokens += used;
        // A Match makes two model calls: the split, then the judge.
        if (url.includes('/chat/completions')) {
          calls.push({
            stage: calls.length === 0 ? 'split' : 'judge',
            ms: Date.now() - started,
            tokens: used,
            input: judgeItems(init?.body),
            output: parseJson(data?.choices?.[0]?.message?.content),
          });
        }
      }
      return res;
    }
  };

  let handler: ((req: Request) => Promise<Response>) | null = null;
  // deno-lint-ignore no-explicit-any
  (Deno as any).serve = (h: (req: Request) => Promise<Response>) => {
    handler = h;
    return { finished: Promise.resolve(), shutdown: () => Promise.resolve() };
  };
  await import(toFileUrl(resolve(path)).href);
  if (!handler) throw new Error(`${path} did not register a handler`);
  const serve = handler as (req: Request) => Promise<Response>;

  return {
    dailyLimitHit: () => dailyLimit,
    waited: () => waited,
    async parse(text: string): Promise<EngineAnswer> {
      tokens = 0;
      calls = [];
      usda = { calls: 0, failed: 0 };
      const started = Date.now();
      const res = await serve(
        new Request(`${FAKE_SUPABASE}/functions/v1/food`, {
          method: 'POST',
          headers: {
            Authorization: 'Bearer scorer',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ action: 'parse', text }),
        }),
      );
      const ms = Date.now() - started;
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !Array.isArray(data.items)) {
        return {
          kcal: 0,
          protein: 0,
          items: [],
          ms,
          tokens,
          error: String(data.error ?? `status ${res.status}`),
          trace: { calls, usda },
        };
      }
      return {
        kcal: Math.round(Number(data.total?.kcal) || 0),
        protein: Math.round(Number(data.total?.proteinG) || 0),
        // deno-lint-ignore no-explicit-any
        items: data.items.map((it: any) => ({
          name: it.item?.name,
          serving: it.item?.serving,
          quantity: it.quantity,
          kcal: Math.round((it.item?.kcal ?? 0) * (it.quantity ?? 0)),
          protein: Math.round((it.item?.proteinG ?? 0) * (it.quantity ?? 0)),
          source: it.item?.source,
          confidence: it.confidence,
        })),
        note: data.note,
        ms,
        tokens,
        trace: { calls, usda },
      };
    },
  };
}

/** A model's JSON answer, parsed; the raw text when it is not JSON. */
function parseJson(text: unknown): unknown {
  if (typeof text !== 'string') return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

/** The foods and candidates the judge was shown, read from the end of its
 *  prompt. Undefined for the split, whose prompt has no item list. */
function judgeItems(body: unknown): unknown {
  if (typeof body !== 'string') return undefined;
  try {
    const prompt: string = JSON.parse(body)?.messages?.at(-1)?.content ?? '';
    const at = prompt.lastIndexOf('Items: ');
    return at >= 0 ? JSON.parse(prompt.slice(at + 'Items: '.length)) : undefined;
  } catch {
    return undefined;
  }
}
