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
| Practice set and scorer          | Week 2                                                                                                                                  |
| Playground                       | Weeks 3 and 4                                                                                                                           |
| Own food database and lookup lab | Week 5 onwards                                                                                                                          |

The full plan, goals, success criteria and constraints are in
[docs/engine-v2-design.md](docs/engine-v2-design.md).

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
