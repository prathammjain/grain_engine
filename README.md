# Grain engine

The engine behind [Grain](https://getgrain.fit): you describe a meal in plain
English, and it works out the calories and macros from measured food data, not
from a guess.

This repository is where the engine is built, measured and improved. The app
lives in [`deficit`](https://github.com/prathammjain/deficit) and calls the
engine through one API that does not change, so engine work never needs an app
release.

## Why it is separate

- **The engine is the product's edge.** Accuracy is what Grain promises, so the
  engine gets its own home, its own history and its own tests.
- **Every change is scored before it ships.** A fixed practice set of real meals
  with known answers decides whether a change is better. No engine change
  reaches users unscored.
- **Learning in the open.** This is also where the owner learns applied AI
  engineering: evaluation, retrieval, model routing, tracing.

## Where things stand

| Piece                            | Status                                                                                                                                  |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Live engine                      | Runs in production as the `food` Supabase Edge Function, still in the `deficit` repo (`supabase/functions/food/`). Moves here in week 2 |
| Run log                          | Live. Every Match is saved with each stage's output, tokens and time (`engine_runs`)                                                    |
| User corrections                 | Live. What a user logs after editing is saved next to the engine's answer (`engine_corrections`)                                        |
| Engine switch                    | Live, off. Testers or a rollout share can be given a beta model, with a daily cap (`engine_settings`, `engine_testers`)                 |
| Practice set and scorer          | Built 2026-10-29: 81 meals, Indian and global, scorer runs the live engine. First baseline next |
| Playground                       | Weeks 3 and 4                                                                                                                           |
| Own food database and lookup lab | Week 5 onwards                                                                                                                          |

The full plan, goals, success criteria and constraints are in
[docs/engine-v2-design.md](docs/engine-v2-design.md).
A full review of the engine, with every shortcoming found on 31 October 2026, the
best practice for each and a ranked plan, is in
[docs/engine_review.md](docs/engine_review.md).

## Scoring the engine

The practice set is in `practice-set/`. `foods.ts` holds reference values per
100 g, each with its source (a USDA food id, an IFCT code or a pack label), and
`meals.ts` holds 81 meals (53 Indian, 28 global) typed the way people type them, with what was really
eaten. Correct answers are computed from those two files by
`scorer/expected.ts`, never typed in by hand, so a wrong reference value is
fixed once and every meal using it follows.

The scorer runs the live engine's own code from
`../deficit/supabase/functions/food/` in this process, so the score is for
exactly what users get. Sign in is faked and the cache and run log are switched
off: every meal is worked out fresh and nothing lands in production tables.
Groq and USDA are called for real.

Once: keep this folder next to `deficit`, and create `.env` here (see
`.env.example`) with `GROQ_API_KEY` and `USDA_API_KEY`. Deno runs through npx,
so there is nothing to install.

```bash
npx deno task score --limit 10    # a quick look
npx deno task score               # every meal
npx deno task score --only d01,w07
npx deno task resume              # carry on the newest stopped run
npx deno task test                # the scoring rules' own tests
```

The scorecard is written to `results/` as Markdown and JSON, named by date.
Every pass rate carries its 95% interval, and under each failed meal the
scorecard prints what the engine did: how it split the meal, the candidates the
judge saw and what it chose. Read those first (error analysis). Commit the
results: the history of scores lives in the repo.

Each meal uses roughly 3,000 Groq tokens, about 250,000 for a full run. On
Groq's free tier that comes out of the same daily allowance as the live app.

## How the engine works today

1. **Split.** An LLM breaks the meal into foods, servings and any stated amount
   ("quarter tablespoon of ghee" becomes 3.5 g).
2. **Look up.** Candidates come from a curated Indian dish table, Indian
   lab-measured ingredient data and USDA FoodData Central.
3. **Judge.** The LLM picks the best candidate and gives an independent estimate
   as a cross-check.
4. **Arithmetic in code.** Portions are computed from stated weights, never left
   to the model.
5. **Confidence.** Each item says how sure it is, and why.

Answers are cached for 7 days, keyed by engine version, model and text. Degraded
runs are never cached.

## Planned layout

```
engine/          the engine itself, shared with the app's edge function
practice-set/    real meals with correct answers and how each was derived
scorer/          runs the engine over the practice set and reports the scorecard
playground/      internal web tool: controls, traces, side by side runs
docs/            design, decisions, history
x.md             build log, written for posting on X
```

The engine code will exist in one place only. The app's edge function will use
it from here rather than keeping a copy.

## Build log

[x.md](x.md) records every decision, trade-off and notable piece of work in
plain words.
