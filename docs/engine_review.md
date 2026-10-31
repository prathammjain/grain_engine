# Engine review

31 October 2026. A full read of the live engine in `deficit/supabase/functions/food/`, the app code
that feeds it, the practice set and scorer in this repo, and the chats in the grain Project, with
current industry practice and research for every weakness found.

This is a proposal. [The v2 design](engine-v2-design.md) stays the plan of record until the owner
accepts changes from here. Every engine change below still has to be scored before it ships.

## 1. Where things stand

### Built so far

**Engine**, live as the `food` edge function:

* Three food sources per item: the curated Indian dish table (89 dishes), 525 IFCT ingredients with
  raw and cooked readings for rice and dals, and USDA FoodData Central searched live.
* Two model calls per meal on Groq: a split into foods and stated amounts, then a judge that picks a
  candidate and makes its own estimate as a cross check.
* Stated weights become portions in code. That fixed the 876 kcal tablespoon of ghee and the 414 kcal
  glass of milk, and the quarter tablespoon of ghee from the first recorded meal.
* Degraded runs are flagged and never cached. Answers are cached for 7 days by engine version, model
  and text.
* A provider switch (Groq or OpenAI) and a health check that probes the provider for real.
* A run log (`engine_runs`) with every stage's output, tokens and time; user corrections
  (`engine_corrections`) sent on every Log; an engine switch with testers, a rollout share and a daily
  cap. Users are stored as a salted hash.
* Voice through Whisper large v3 on Groq with a Hinglish prompt; the transcript lands in the box to
  check before matching.
* GrainAI on Qwen, with a verdict worked out from the numbers and a server side filter.

**Measurement**, in this repo:

* 81 practice meals (53 Indian, 28 global). Answers are computed from reference rows that each name a
  source, never typed in.
* A scorer that runs the live engine's own code with production writes switched off, splits the
  scorecard by region, and can resume a run stopped by Groq's daily limit.

**Product:** voice, Describe as the default, the weekly share card, the service worker and quantity
fixes, Google sign in, the privacy line, a landing page with search basics, the Grain name and domain.

**Decisions on record:** athletes first; global, with Indian food as a strength; describe, don't
scan; Groq only until the bake off; engine first; a private engine repo; nothing ships unscored.

### What is already industry grade

These are the parts to protect.

* **Grounding with arithmetic in code.** The model reads the meal; measured data and code produce
  the numbers. This is the split the research below supports.
* **A run log and corrections from week one.** Most teams add tracing after their first incident.
  Grain already holds the raw material for error analysis, a feedback inbox and future training data.
* **Computed references with a source per row.** A wrong value is fixed once. This is how good eval
  sets are built.
* **Honest degradation.** Never caching a degraded run, and probing the provider instead of trusting
  a key, are lessons mature teams learn the hard way.
* **India and global scored side by side,** so neither can hide the other.

What is missing is the loop that uses all of it: a baseline, a diagnosis for each failure, and changes
scored one at a time.

## 2. The ten moves that matter most

1. **Move Groq to the paid Developer tier today.** On the free tier the whole app gets about 66 new
   meals a day. Paid, a meal costs under a tenth of a US cent and a full practice run about 6 cents.
   (Item 1)
2. **Run the baseline with traces,** then **do error analysis before fixing anything**: read every
   failed trace, name the failure modes, count them, fix the biggest. (Items 5, 8)
3. **Make model output safe:** strict JSON schema, explicit token limit, reasoning effort per stage,
   timeouts, retries, input caps and a per user limit. This removes a class of silent failures.
   (Items 2, 3)
4. **Close the two arithmetic leaks:** stated weights ignored for gram labelled home servings, and
   whole number rounding before multiplication. Small, testable, pure accuracy. (Items 24, 25)
5. **Split v2:** the model returns food, quantity, unit, kind, cooking state and fat assumptions; code
   converts units to grams from per food measure tables, with the user's country as an input.
   (Items 14 to 17)
6. **A fast path for staples:** an exact match plus a stated amount skips the judge. Faster, cheaper,
   exact, and most of what athletes log. (Item 22)
7. **Own food database with hybrid search,** from USDA bulk data (with FNDDS portion weights), IFCT
   once permitted, CoFID for the UK, and a hand checked chain table per country. It replaces live USDA
   calls. (Items 20, 21, 23)
8. **Confidence from checkable signals,** calibrated on data, with ranges for dishes. (Item 26)
9. **Statistics and discipline in the scorer:** confidence intervals, paired comparisons, repeats,
   item level scoring, a held out set, and a CI gate. (Items 6, 7, 9, 13)
10. **Licences and privacy before a global push:** written permission from NIN for IFCT, explicit
    consent for health data, and an 18+ age floor. (Items 33, 35)

## 3. Shortcomings and fixes

Each item says what the code or data shows, why it matters, what the best teams and the research do,
and what to do in Grain. Effort is for one developer working with Claude.

### A. Running in production

#### 1. The free tier caps the whole app at about 66 new meals a day

**Found.** If the account is still on the free tier (the build log of 29 October says it was), GPT
OSS 120B gets 8,000 tokens a minute and 200,000 a day for the whole account. A meal uses about 3,000
tokens, so the live app can work out roughly 2 to 3 new meals a minute and about 66 a day, shared by
every user, the scorer and any test script. When the limit hits, the app silently falls back to the
offline parser, which only knows 89 Indian dishes. A full practice run (about 240,000 tokens) cannot
finish in one free day.

**Best practice.** Production never runs on a free tier, and evaluation never shares a quota with
production. Groq's paid tier also adds batch processing at half price, and batch requests do not count
against the normal limits.

**Do.** Upgrade to the Developer tier now. At the listed GPT OSS 120B prices ($0.15 per million input
tokens, $0.60 per million output) a meal costs about $0.0008: 1,000 meals for under a dollar, a full
practice run for about 6 cents. Add an alert on any 429 from Groq (item 32).
**Effort:** 10 minutes. No engine change.

#### 2. No timeouts, no retries, no input cap, no per user limit

**Found.** Every outbound call (Groq, USDA, Supabase) is a plain `fetch` with no deadline. A hung USDA
search holds the user's request until Supabase's 150 second idle timeout. A 429 or 5xx from Groq is
not retried; the request fails and the app drops to the offline Indian parser. The `parse` action
accepts meal text of any length, and nothing limits how many meals one account sends, so one script
can exhaust the shared quota for everyone.

**Best practice.** Every network call gets a deadline and at most one or two retries with jittered
backoff, only for retryable errors (429, 5xx, timeouts). Inputs are length checked at the edge. A per
user token bucket protects shared capacity, and a spend alarm protects the bill.

**Do.** `AbortSignal.timeout()` on every fetch (USDA about 3 s, each model call about 12 s, Supabase
about 2 s). One retry with jitter for 429 and 5xx, honouring Groq's retry after header. Cap meal text
at about 500 characters (the roast already caps at 300). A per user limit such as 60 parses an hour,
counted from `engine_runs` the way the beta cap already is.
**Effort:** half a day. **Gate:** one scored run showing answers unchanged.

#### 3. Model output is not schema checked, and token limits and reasoning effort are unset

**Found.** Both calls use JSON object mode, which guarantees valid JSON but not its shape. When the
judge returns fewer decisions than items, or misnumbers them, items degrade. When the split's JSON
fails to parse, the call returns `{}`, the meal comes back with no items, and that empty answer is
neither flagged as degraded nor sent to the fallback: the user just sees nothing. No call sets
`max_completion_tokens` or `reasoning_effort`. Groq's reasoning guide warns that the default
completion limit of 1,024 tokens may be too low for reasoning, and reasoning is part of the output, so
a long judge answer for a five item meal can be cut off mid JSON.

**Best practice.** Constrained decoding: the provider guarantees output that matches a JSON schema.
Groq offers strict mode for GPT OSS 120B, GPT OSS 20B and Qwen 3.8 27B. Validate again at runtime
anyway, and treat any failure as degraded, never as an empty meal.

**Do.** One schema per stage, with enums for kind, state, unit and certainty, sent with `strict: true`.
Set `max_completion_tokens` explicitly. Set `reasoning_effort` per stage and let the scorer choose
between low and medium. An empty split for non empty text counts as degraded.
**Effort:** 1 day. **Gate:** scored; expect fewer degraded runs and lower latency.

#### 4. The roast runs on a preview model

**Found.** GrainAI runs on Qwen 3.8 27B, which Groq lists as a preview model, for evaluation only and
liable to be discontinued at short notice. If it goes, every roast silently returns nothing.

**Best practice.** Production features run on production models, or carry a tested fallback and an
alert.

**Do.** Keep Qwen while it is the funniest. Add the roast model to the health check, alert when roasts
start failing, and keep a second model tested with the roast tryout script as the fallback. On the
paid tier the old worry, that a fallback eats the engine's quota, mostly goes away.
**Effort:** 2 hours.

### B. Measuring

#### 5. There is no baseline yet

**Found.** The scorer is built and tested with fakes, but `results/` is empty. The bake off, the
database, confidence: every later step is a guess until there is a number to beat.

**Do.** After item 1, run `npx deno task score`, commit the scorecard, then do item 8 on it. Run the
bake off once here too, cheaply (GPT OSS 20B and one frontier model through the existing provider
switch): it shows how much of the error is the model and how much is the pipeline, before weeks go
into either.

#### 6. The set is too small to tell a real change from noise

**Found.** 30 weighed meals, 23 Indian dish meals, 28 global meals, each run once. If the engine
passes 27 of the 30 weighed meals, the 95% confidence interval on that pass rate runs from about 74%
to 97%. A change has to move several meals before it shows, a lucky run looks like progress, and run
to run variation is invisible.

**Best practice.** Anthropic's guidance on eval statistics: report a standard error with every score;
compare two systems on the same questions with a paired test, not two separate scores; average
repeated samples per question to cut variance; and size the eval with a power analysis before
trusting it.

**Do.** A Wilson interval next to every pass rate. Engines compared meal by meal: a McNemar test on
pass or fail, a paired bootstrap on error. Each meal run three times, with the share of meals whose
three answers agree. Grow toward about 150 meals per region, which brings the interval on a 90% pass
rate to about ±5 points, stratified by kind: weighed staple, mixed weighed, home dish, restaurant
dish, chain, branded.
**Done 31 October:** every pass rate on the scorecard carries its Wilson interval.
**Effort:** paired tests and repeats 1 day; meals ongoing (item 11).

#### 7. Scoring hides errors that cancel out, and ignores fat, carbs and bias

**Found.** A meal passes when its total lands inside the sum of its items' ranges, so rice read 30%
high and chicken read 30% low can pass together. Only calories and protein are scored, yet the app
shows carbs and fat, and hidden fat is exactly where trackers fail: a July 2026 conference study of
four photo based AI trackers found they underestimated meal energy by about a third and fat by about
30 g a meal. There is no signed error, so a systematic undercount cannot be seen.

**Best practice.** Score where errors happen, at the item, and track bias separately from spread.

**Do.** Match the engine's items to the reference items (name similarity plus an assignment match),
score each item, and report the share of items within tolerance. Add fat and carbs to the reference
rows and the scorecard, reported first and gated later. Report the median signed error by region and
by kind.
**Done 31 October:** the scorecard reports the median signed calorie error by region.
**Effort:** 1 to 2 days for the rest.

#### 8. Failures are not traced to a stage

**Found.** The scorer keeps only the final items. When a meal fails, nobody can see whether the split
misread it, the right food was never among the candidates, the judge chose wrong, or the portion was
off. The production run log records all of this; the scorer switches it off.

**Best practice.** Error analysis comes before metrics. Read real traces and note the first thing that
went wrong in each (open coding), group the notes into a failure taxonomy (axial coding), count each
kind, fix the biggest, and repeat until new traces stop showing new kinds. At least 30 traces in the
first pass. It decides which automated checks are worth building at all.

**Do.** After the baseline, read every failure, write the taxonomy into `docs/`, and choose fixes by
count, not by intuition.
**Done 31 October:** the scorer now saves each meal's split, the candidates the judge saw and its
decisions, and the scorecard prints them under every failed meal, ready for this reading. A dry run
with Groq and USDA faked proved it end to end.
**Effort:** the reading, about 2 hours.

#### 9. Nothing stops tuning to the test

**Found.** The same 81 meals will be used to build and to judge every change, and their answers were
written by the people tuning the engine. The design names this anti goal; nothing enforces it.

**Best practice.** Separate development and test sets, the test set run only for release decisions,
plus a fresh sample of real traffic so the eval keeps tracking how people actually log.

**Do.** Freeze a held out set now: about a third of each stratum, chosen at random, ids in their own
file, scored only when deciding a release. Each month, add 20 real meals sampled from `engine_runs`,
labelled by the owner, split between the two sets.
**Effort:** 2 hours.

#### 10. 27 reference rows are unverified, and chain numbers depend on the country

**Found.** The build log says ten rows need checking; with the global meals it is now 27, including
every chain and most restaurant dishes. Chain numbers differ by country: McDonald's publishes
nutrition per market, and the Indian menu has no Big Mac at all. In the US, chains with 20 or more
locations must provide full written nutrition, protein included, on request. In England, chains with
250 or more employees must show calories only, and figures within about 20% of the true value are
generally accepted.

**Best practice.** Every reference value traceable to a dated source, checked by a second person, and
versioned.

**Do.** A script that fetches each USDA row by its FoodData Central id and checks the stored values;
it clears most USDA flags without anyone reading a label. Chain rows record country, source page and
date checked. The owner signs off the rest against packs. Chains are scored against the published
number, since that is all any tracker can know.
**Effort:** half a day for the script, an hour of owner checks.

#### 11. The set misses how the audience actually types

**Found.** No ounces or pounds. No brands (whey, protein bars, branded yogurts and milks). One
British meal, fish and chips, for a UK first launch. No typos ("chiken brest"). No voice transcripts
with their real errors. No negations ("no oil", "without sugar"). No fractions of a dish ("half the
plate"). Five rephrasing pairs in all.

**Best practice.** Behavioural testing (CheckList): besides accuracy on a fixed set, generate variants
that must not change the answer (units, word order, casing, Hinglish against English, number words,
typos) and variants that must change it in a known direction ("with 1 tbsp oil" adds about 120 kcal).

**Do.** Add about 40 meals that fill the gaps above, and a generator that builds invariance and
direction checks from existing meals, scored as their own line on the scorecard.
**Effort:** 1 day.

#### 12. One comparator answer, and no control without retrieval

**Found.** Only the soya chunk meal has a ChatGPT answer, so "beats ChatGPT" cannot be measured.
There is also no arm where the same model answers directly, with no database, so nobody knows on
which meals grounding helps and on which it hurts. A July 2026 paper on meal photos (Open KNEAD)
found that modern models' direct estimates now match or beat full retrieval pipelines on totals,
while grounding still wins on portions and gives an auditable record per item. NutriBench, a text
benchmark of 11,857 meal descriptions, found retrieval helped some models and not others, partly
because retrieved data was per 100 g while people describe natural servings.

**Do.** Two reproducible comparison arms in the scorer: the same model answering directly (the no
grounding control), and ChatGPT through the API with a fixed, dated model. Where grounding loses to
the control, that kind of meal is where the engine is broken.
**Effort:** half a day; well under a dollar a run.

#### 13. Nothing runs automatically

**Found.** Unit tests and scoring are run by hand. A change can reach users unscored, which CLAUDE.md
forbids and nothing enforces.

**Best practice.** Evals in CI: a small smoke set on every change with the scorecard difference
posted, the full set nightly, and a release blocked when the paired comparison shows a regression.

**Do.** A GitHub Actions workflow here: unit tests and 20 meals on every push (about 2 cents), the full
set with three repeats nightly, results committed. Deploying the engine checks that its commit has a
passing scorecard.
**Effort:** 1 day.

### C. Understanding the meal

#### 14. Both prompts assume India

**Found.** The split prompt opens "You are a nutrition assistant for Indian food" and normalises
katori, roti, bowl and plate. The judge's portion guide lists only Indian measures, and its fallback is
"a typical Indian home portion". The request carries no country or unit system, so "a cup of milk" in
Austin and "a glass of milk" in Indore get the same defaults.

**Best practice.** Locale is an input to the model and to the defaults, never something the model
guesses.

**Do.** Send the user's country and unit preference with every parse (item 38). Prompts get a locale
block with that country's measures and defaults: toned milk or 2%, a metric 250 ml cup or the 240 ml
cup US labels use, a 568 ml pint in the UK. The engine says which default it used. The judge's
fallback becomes "a typical portion where the user lives".
**Effort:** 1 day, together with item 15.

#### 15. The model does the unit arithmetic

**Found.** The split asks the model for grams: "1 tablespoon ghee => 14", "1 glass lassi => 250".
That is the model converting measures to weights from memory, which the design says code should do.
It works for ghee and breaks wherever density differs: a cup of cooked rice, a cup of flour, a cup of
milk and a cup of chopped vegetables all weigh different amounts.

**Best practice.** The established pattern in nutrition APIs is to parse the text into quantity, unit
and food, then convert with a weight per household measure stored for each food. Nutritionix returns
the serving weight in grams plus a list of alternative measures with their weights. USDA's FNDDS, the
database behind the US national diet survey, ships a Portions and Weights file giving grams for the
household portions of each food, for exactly this conversion. FAO/INFOODS publishes a density database
for volume to weight. NutriBench found most models make more mistakes on natural servings than on
metric weights, which is the case for doing the conversion in code.

**Do.** The split returns `quantity` and `unit` (an enum: g, ml, oz, lb, cup, tbsp, tsp, piece,
slice, katori, bowl, plate, glass, scoop, none). Code converts with the food's own measure weight;
where a food has none, it uses a density by food group and marks the item medium confidence.
**Effort:** 2 days, with the measure data from item 21.

#### 16. No food kind, so lookups go to the wrong source

**Found.** The split never says whether "soya chunks" is an ingredient or a dish. Lookup searches the
dish table by name first and the judge is told to prefer it, which is how "50 g soya chunks" became
soya chunk curry.

**Best practice.** Classify, then route: ingredients to measured ingredient data, dishes to recipe
data, branded products to a product database, chain items to the chain's own numbers. MacroFactor's AI
logger works this way: it breaks the meal into ingredients and recipes, matches branded products
against its product database, and has the model write an entry only when nothing matches.

**Do.** Add `kind` (ingredient, dish, branded, chain) to the split schema, route lookups by kind, and
drop the blanket "prefer local".
**Effort:** 1 day. **Gate:** must fix d01 without breaking any dish meal.

#### 17. Hidden cooking fat is invisible

**Found.** Fat the user states is counted. Fat they don't state goes unmentioned for ingredient lists
("150 g chicken stir fried") and is silently baked into the curated dish rows.

**Best practice.** Open KNEAD adds an explicit recipe prior for cooking added energy and found it
matters most outside US cuisine. ChatGPT writes "(without oil)". Either way, the assumption is shown.

**Do.** When the text has a cooking verb that implies fat (fried, sautéed, tadka, roasted) and states
no fat, add a separate "assumed oil, 1 tsp" line, low confidence, removable in one tap. Dish rows
state the fat they assume in their serving text.
**Effort:** half a day.

#### 18. Ambiguity is guessed silently

**Found.** "Milk", "1 bowl pasta" and "chicken" (breast or thigh, raw or cooked) are resolved by the
model without telling the user, unless the confidence line happens to flag them.

**Best practice.** Ask only when the answer moves the number a lot, and ask in one tap. Leading apps
put every AI result on screen as an editable entry for review before logging.

**Do.** When an item's likely readings differ by more than about 15% in calories, show a choice chip
under it ("Toned · Full cream · Skim"), defaulted by country and by the user's last choice. Every tap
is a free label for item 31.
**Effort:** 1 day of app work.

#### 19. Voice is not measured

**Found.** Whisper large v3 with a fixed English language setting and one Hinglish sample prompt.
Nobody knows how often transcripts are wrong, or which errors matter: a misheard number is worse than
a misspelled dal.

**Do.** Record 30 real voice notes from Indian and non Indian speakers, keep the true text, and score
number and unit errors first, word errors second. Test Whisper large v3 Turbo against it: Groq prices
it at $0.04 an hour against $0.111 and calls its accuracy comparable. Users outside India get a prompt
without Hinglish.
**Effort:** half a day plus recording.

### D. Finding the food

#### 20. Search rewards any shared word

**Found.** All three local searches (dish table and IFCT in the engine, the app's own search) score by
exact name, then prefix, then substring, then 20 plus 10 per shared word. Run on "chicken breast",
the dish table puts Chicken Biryani, Chicken Curry and Chicken Tikka ahead of IFCT's chicken breast.
Run on "big mac", the IFCT search returns "Betel leaves, big", "Kovai, big" and "Apple, big",
through the word big. There is no typo tolerance, no synonyms beyond hand aliases, and no measure of
how often the right food is among the candidates at all.

**Best practice.** Hybrid search: full text search and vector search over the same table, merged with
reciprocal rank fusion. Supabase documents exactly this with a GIN index and an HNSW index. Trigram
similarity catches typos. Retrieval gets its own metric: recall at 5 on a labelled set of queries.

**Do.** In the own database (item 21): a names and aliases table, a full text index, a trigram index,
and embeddings of canonical English names. Supabase's built in embedding model handles English only,
which is fine because the split already turns "do roti" into "roti"; Hinglish and regional names live
in the alias table. Build the design's lookup lab: 200 queries with the right food id, recall at 5 on
the scorecard.
**Effort:** 3 days, with item 21.

#### 21. Live USDA calls on every item

**Found.** Every item runs a USDA search over the network. That adds latency, degrades the run
whenever USDA is slow, and hits a hard ceiling: 1,000 requests an hour, after which the key is blocked
for an hour. At about three items a meal that is roughly 330 meals an hour for the whole app. USDA's
own search ranking decides which five foods the judge ever sees.

**Best practice.** Own the data you depend on. FoodData Central is public domain (CC0) and available
for download in bulk.

**Do.** Step 3 of the design, brought forward: load Foundation, SR Legacy and FNDDS with its portion
weights into Supabase; add IFCT when permitted, UK CoFID (Open Government Licence) for British foods,
and the chain table. Every row keeps its source id. The engine queries Postgres; the USDA API becomes
a fallback.
**Effort:** 3 to 4 days for the first load.

#### 22. Candidate order and "prefer local" bias the judge, and every item goes through it

**Found.** Candidates are listed by source (dish table, then IFCT, then USDA), and the judge is told
to prefer a dish table match "when both reasonably fit". Models tend to favour options listed first,
so source order acts as a vote. And every item goes to the judge, even "200 g chicken breast", where
there is only one right answer.

**Best practice.** Predefined code paths for predictable steps, the model only for real judgement:
Anthropic's guide to building agents draws exactly this line between workflows and agents. Rank
candidates by relevance, never by source.

**Do.** A staple fast path: when the item is an ingredient, the lookup has an exact name or alias hit
in the checked staple set, and an amount is stated, code answers and the judge is skipped. Everything
else reaches the judge ordered by fused relevance, each candidate labelled with its match features
(exact alias, kind matches, state matches).
**Effort:** 1 day. **Gate:** no weighed meal may lose a pass.

#### 23. The foods athletes eat most are missing, and the app's own search is India only

**Found.** No whey brands, protein bars, branded yogurts or milks, and no chain table. The app's
Search tab and offline fallback use the curated Indian table only: 89 dishes, with no chicken breast,
whey, oats, Greek yogurt or peanut butter. A user in London can't search for what they eat, and any
engine failure hands them an Indian dish parser.

**Do.** A chain table for the chains athletes use in India, the US and the UK, starting with 15 per
country, from each chain's published nutrition with country, source page and date. UK menus only
carry calories, so protein comes from the chains' own nutrition guides. Branded foods come from label
scans (item 36). The app's Search moves to a server endpoint over the own database, with a small
offline table of global staples next to the Indian one.
**Effort:** chain table 2 days; search endpoint 1 day.

#### 24. Numbers are rounded before the arithmetic

**Found.** IFCT values are stored as whole numbers, USDA values are rounded to whole numbers on
arrival, and IFCT cooked values are rounded again after dividing by the cooking yield. Cooked rice ends
up with 3 g of protein per 100 g instead of about 2.65, which is 13% high; raw rice fat of about 0.5 g
is stored as 1. The design's bar for weighed food is 5%.

**Do.** Keep one decimal for every per 100 g value from import to total; round only for display.
**Effort:** 2 hours with tests.

### E. Deciding and answering

#### 25. A stated weight is ignored for home servings with a gram label

**Found.** `servingMultiplier` divides stated grams by the serving only when the candidate is per
100 g. For a dish table candidate like "1 katori (150g)" it falls back to the model's own quantity,
even when the user said "300 g dal tadka". `estimateMultiplier` already handles gram labels for the
model's own estimates; real candidates miss the same rule. This is the anti goal "silently ignoring a
weight the user stated".

**Do.** When the serving names its grams, the multiplier is stated grams divided by serving grams.
Add the case to the portion tests and a meal to the practice set.
**Effort:** 1 hour.

#### 26. Confidence is the model agreeing with itself

**Found.** "High" means the database number and the same model's own estimate land within 20 to 25%
of each other. When both make the same mistake, the badge says high, which is how the 876 kcal ghee was
marked high. The design calls for a replacement; none exists yet, and nobody has measured how often
"high" is right.

**Best practice.** Confidence built on signals that can be checked, calibrated on labelled outcomes,
and reported with its reliability: when the app says high, it should be right at least nine times in
ten. For numbers the honest form is a range. Conformal prediction gives ranges with a coverage
guarantee once there are a few hundred labelled meals, and IFCT publishes a standard deviation for
each value.

**Do.** Score each item from: amount stated or not; exact match, fuzzy match or model estimate; source
quality (lab measured, survey, curated recipe, model); raw or cooked unresolved; the dish's recipe
spread. Fit the thresholds on the practice set so "high" is right 90% of the time, and add a
reliability table to the scorecard. Dishes show a range ("about 450 to 600 kcal"); weighed staples
show one number.
**Effort:** 2 days after the baseline.

#### 27. The pipeline is built slower than the 9 second target

**Found.** The design measured 10 to 15 seconds against a 9 second target. In series: an auth call to
Supabase, a cache read, the split, the USDA searches, the judge, then a cache write that is awaited
before the answer returns.

**Best practice.** Cut round trips, skip model calls that aren't needed, and show progress as it
happens; MacroFactor streams AI results onto the plate as editable entries. Groq caches prompts
automatically for the GPT OSS models when the fixed part of the prompt comes first, as it already does
here, and charges half for the cached part. Supabase's `getClaims` checks the sign in token against
cached signing keys instead of calling the auth server every time, once asymmetric keys are on.

**Do.** In order of payoff, each scored: the staple fast path (item 22); the own database instead of
USDA calls (item 21); low reasoning effort for the split; the cache write moved to `waitUntil`;
`getClaims` for auth; and the split sent to the app as soon as it is done, so foods appear at once and
numbers fill in. Track median and slowest 5% from production `engine_runs`, not from a laptop.
**Effort:** spread across the items named.

#### 28. The cache only matches identical text

**Found.** The cache key is the whole meal text, lowercased. "200g chicken breast, 150g rice" and
"150g rice and 200g chicken breast" are two misses, as is every new combination of foods that has
been resolved a hundred times before.

**Do.** Keep the meal cache and add an item cache after the split, keyed on engine version, locale,
canonical food, grams and state. An athlete's log is the same twenty foods in different combinations,
so the item cache will hit far more often.
**Effort:** 1 day.

### F. Code, data and the learning loop

#### 29. The engine is one untyped 1,067 line file in the app repo, driven by monkeypatching

**Found.** `index.ts` mixes the HTTP handler, auth, cache, engine switch, the engine itself, voice
and the roast, and opens with a directive that switches TypeScript checking off for the whole file.
The scorer drives it by replacing the global `fetch` and `Deno.serve`, which works until either
changes. The engine still lives in `deficit`, though the design moves it here.

**Best practice.** The engine as a pure library with typed inputs and outputs and its network access
passed in: `parseMeal(text, context, deps)`. The edge function becomes a thin adapter; the scorer calls
the library directly, swaps in fakes for tests, and reads the trace it returns.

**Do.** Move the engine core into `engine/` here, typed, validating model output at runtime. `deficit`
includes it as a git submodule pinned to a tag: exactly one copy, and every deploy names the engine
version its scorecard was for.
**Effort:** 2 to 3 days. **Gate:** identical scores before and after.

#### 30. Prompts are not versioned on their own

**Found.** Prompts are template strings inside the handler, and `ENGINE_VERSION` is bumped by hand,
so a prompt edit can ship under the old version and keep serving old cache entries.

**Do.** Prompts in their own files. The engine version includes a hash of prompts, schemas and
reference data, and is logged with every run and every scorecard.
**Effort:** 2 hours, with item 29.

#### 31. Corrections are collected, and nothing learns from them

**Found.** Every Log sends what the user kept, changed and removed, linked to the full trace. Nothing
reads it. Parses that were never logged, the clearest sign of a bad answer, are not counted either.

**Best practice.** The data flywheel: implicit feedback (accepted, edited, abandoned) as live metrics,
a triage queue that turns real failures into eval cases, and memory per user.

**Do.** Weekly, a query lists runs with big edits or no log; the owner tags the cause; the worst
become practice meals. Per user, corrections become defaults: "your roti" is the 30 g phulka they keep
correcting to. Across users, when many people swap A for B on the same words, propose an alias. On the
engine switch, compare log rate and edit rate between arms.
**Effort:** 2 days for a first version.

#### 32. No dashboards, alerts, product analytics or error monitoring

**Found.** `engine_runs` holds everything, but nobody is told when degraded runs spike, Groq starts
returning 429s, or latency doubles. The app has no product analytics and no error reporting, so how
many people from X activate and come back is unknown.

**Best practice.** A daily health view and alerts for engine metrics; tracing for model calls
(Langfuse is open source and takes OpenTelemetry traces); product analytics that respect consent; and
client error monitoring.

**Do.** SQL views for daily degraded rate, error rate, cache hit rate, median and slowest 5% latency,
log rate and edit rate, with a daily digest and an alert on 429s (pg_cron plus email or Telegram).
Product analytics with EU hosting and consent (PostHog fits) and client error monitoring (Sentry fits).
The playground from the design can wait: a scorecard with traces and these views cover most of its job
for one developer, until reading files becomes the bottleneck.
**Effort:** 1 to 2 days.

### G. Licences and privacy

#### 33. IFCT permission is still open

**Found.** The IFCT 2017 book allows reproduction for personal use with acknowledgement, but says
"no part of this publication can be stored or reproduced in any electronic format for creating a
product without the prior written permission of the National Institute of Nutrition, Hyderabad". The
engine ships 525 IFCT rows. INDB, the open Indian recipe database, is built mainly on IFCT values, so
it does not get around the question.

**Do.** Write to NIN this week asking for written permission for a commercial app, saying exactly
what is stored and how it is credited. Meanwhile keep IFCT behind a source flag that can switch it off,
and keep it out of marketing, as the landing page already does.
**Effort:** 1 hour.

#### 34. Open Food Facts is share alike

**Found.** The design already keeps Open Food Facts to lookups. The rule behind that: merging its data
into another database obliges that database to be open too. Every API call must also send a custom
User Agent, and the source must be credited.

**Do.** Use it as a live barcode lookup, never merged into the own tables. Products users scan into
Grain (item 36) are Grain's own data.

#### 35. Health data rules for a global launch

**Found.** Weight and diet logs can count as data concerning health, which the GDPR treats as special
category data: processing needs an Article 9 condition such as explicit consent, on top of an ordinary
lawful basis. In India the DPDP Rules were notified on 13 November 2025, and the notice, consent,
security, breach and children's data duties apply from 13 May 2027; children's data needs verifiable
parental consent. Onboarding accepts ages from 13, and the roast jokes about exes and dates. The salted
hash in `engine_runs` is good practice but is still personal data under the GDPR, because Grain can
link it back.

**Do.** Before marketing in the UK or EU: an explicit consent step at sign up; a privacy notice that
names the processors (Supabase, Groq, Google sign in); data processing agreements with each; an 18+
age floor; export and delete in Profile; and a retention rule for `engine_runs` (for example 12
months, keeping corrections as unlinked labels). This is planning, not legal advice.
**Effort:** 2 days plus a review.

### H. Product features that decide accuracy

#### 36. No label or barcode scanning, and Groq has no vision model

**Found.** The design sends brands to a future "scan a label". Groq's current model list shows no model
that reads images, so the Groq only decision blocks this feature.

**Best practice.** Barcode first, label second, both checked. MacroFactor now reads nutrition labels in
many formats and languages and builds a custom food from a photo of the pack front and one of the
label. A label read should pass checks before it is saved: calories close to 4 × protein + 4 × carbs
+ 9 × fat, and per serving consistent with per 100 g. Formats differ: Indian packs give values per
100 g or 100 ml and per serve, EU packs per 100 g, US labels per serving.

**Do.** Barcode lookup in the browser (the built in detector works in Chrome on Android, is off by
default in Safari and missing in Firefox, so ship a JavaScript fallback), then the own product table,
then Open Food Facts. For labels: one vision model call with a strict schema, the energy check, user
confirmation, then saved to the user's foods and, once checked, to the shared product table. Choose
the vision provider on a 50 label test set.
**Effort:** 4 to 5 days. **Owner decision:** allow a second provider for vision.

#### 37. No recipes

**Found.** Athletes batch cook. Logging a week's chicken prep or a tray of whey brownies meal by meal
is slow and inexact.

**Do.** "My recipes" from the design's future list: enter a batch once (ingredients and cooked total
weight), then log "1 brownie" or "300 g". The engine resolves a recipe name to the user's own recipe
before any database.
**Effort:** 3 days.

#### 38. No country, units or personal defaults in the profile

**Found.** The profile has no country or unit system, and the engine sees no history.

**Do.** Country and units in onboarding, defaulted from the timezone, used by the engine (item 14),
the display (oz and lb) and the roast (Hinglish only for Indian users, as the design already says).
Personal defaults come from item 31.
**Effort:** 1 day.

## 4. Order of work

| When | Work | Gate |
| --- | --- | --- |
| Today | Groq Developer tier (1); baseline with traces (5); letter to NIN (33) | Baseline committed |
| Week 1 | Error analysis (8); safe model output, timeouts, caps, limits (2, 3); the two arithmetic leaks (24, 25); scorer statistics, items, bias, held out set (6, 7, 9); quick bake off (5) | Each change scored alone; no passing meal may fail |
| Week 2 | Split v2 with locale, kind and units in code (14, 15, 16); hidden fat (17); staple fast path (22); comparison arms (12) | Weighed meals at 90% within 5%; d01 fixed |
| Weeks 3 and 4 | Own database from USDA bulk data, FNDDS portions, CoFID and chains; hybrid search and lookup lab; item cache; global Search tab (20, 21, 23, 28) | Recall at 5 of 95% on staples; no USDA call on the normal path |
| Week 5 | Confidence with ranges (26); latency (27); engine moved here as a library (29, 30); CI (13); full bake off | "High" right 90% of the time; median under 9 s in production |
| Week 6 on | Corrections loop (31); dashboards (32); clarify chips (18); voice set (19); label scanner (36); recipes (37); consent and age floor (35) | Shadow, then testers, then 10%, then everyone |

Three rules for all of it:

1. **One change per scored run.** Two changes in one run make it impossible to know which helped.
2. **Fix by count.** The failure taxonomy from item 8 decides the order inside each week.
3. **Never trade the held out set for the dev set.** If the dev score rises and the held out score
   doesn't, the change is tuning to the test.

## 5. What the scorecard should show

By region (India, global) and by kind (weighed staple, mixed weighed, home dish, restaurant dish,
chain, branded):

* Pass rates with 95% intervals: meals and items, calories and protein (fat and carbs reported).
* Median error and median signed error, so a steady undercount shows.
* Meals off by 2× or more (target zero).
* Invariance and direction checks failed.
* Recall at 5 for lookup.
* Confidence reliability: how often "high", "medium" and "low" items are within tolerance.
* Agreement across three runs.
* The no grounding control and ChatGPT on the same meals, as paired differences.
* Degraded and error counts, tokens and cost per meal.
* Latency median and slowest 5%, from production.

## Sources

* [Groq rate limits](https://console.groq.com/docs/rate-limits)
* [Groq structured outputs](https://console.groq.com/docs/structured-outputs)
* [Groq prompt caching](https://console.groq.com/docs/prompt-caching)
* [Groq reasoning guide](https://console.groq.com/docs/reasoning)
* [Groq models, production and preview](https://console.groq.com/docs/models)
* [Groq prices and batch discount, October 2026 summary](https://www.morphllm.com/groq-pricing)
* [Whisper large v3 Turbo on Groq](https://groq.com/whisper-large-v3-turbo-now-available-on-groq-combining-speed-quality-for-speech-recognition/)
* [FoodData Central API guide: limits and licence](https://fdc.nal.usda.gov/api-guide)
* [FNDDS 2021 to 2023 at a glance: portions and weights](https://ars.usda.gov/ARSUserFiles/80400530/pdf/fndds/2021_2023_At_A_Glance.pdf)
* [FAO/INFOODS databases, including density](https://www.fao.org/infoods/infoods/tables-and-databases/faoinfoods-databases)
* [USDA cooking yields for meat and poultry](https://ars.usda.gov/ARSUserFiles/80400535/Data/retn/USDA_CookingYields_MeatPoultry02.pdf)
* [FDA guidance on metric equivalents of household measures](https://www.fda.gov/food/guidance-documents-regulatory-information-topic/guidance-industry-guidelines-determining-metric-equivalents-household-measures)
* [NutriBench, ICLR 2025](https://arxiv.org/html/2407.12843v2)
* [Open KNEAD, July 2026](https://arxiv.org/abs/2607.12911)
* [Nutritionix natural language for nutrients](https://docx.syndigo.com/developers/docs/natural-language-for-nutrients)
* [MacroFactor AI food logging](https://macrofactor.com/ai-food-logging/)
* [MacroFactor July 2026 update: label scanner](https://macrofactor.com/mm-july-2026/)
* [Photo based AI trackers underestimate energy by about a third, Healio](https://www.healio.com/news/primary-care/20260804/ai-photobased-calorietracking-tools-underestimate-them-by-33)
* [A statistical approach to model evals, Anthropic](https://anthropic.com/research/statistical-approach-to-model-evals)
* [Behavioural testing of NLP models with CheckList](https://arxiv.org/pdf/2005.04118)
* [Error analysis for LLM evals, Hamel Husain](https://hamel.dev/blog/posts/evals-faq/why-is-error-analysis-so-important-in-llm-evals-and-how-is-it-performed.html)
* [Building effective agents, Anthropic](https://www.anthropic.com/research/building-effective-agents)
* [A gentle introduction to conformal prediction](https://arxiv.org/abs/2107.07511v6)
* [Supabase hybrid search](https://supabase.com/docs/guides/ai/hybrid-search)
* [Supabase built in AI models](https://supabase.com/docs/guides/functions/ai-models)
* [Supabase Edge Function limits](https://supabase.com/docs/guides/functions/limits)
* [Supabase getClaims](https://supabase.com/docs/reference/javascript/auth-getclaims)
* [Langfuse and OpenTelemetry](https://langfuse.com/docs/opentelemetry)
* [Open Food Facts conditions of use](https://support.openfoodfacts.org/help/en-gb/12-api-data-reuse/94-are-there-conditions-to-use-the-api)
* [IFCT 2017, National Institute of Nutrition](https://nin.res.in/ebooks/IFCT2017.pdf)
* [Indian Nutrient Databank (INDB)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11277795)
* [UK CoFID](https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid)
* [FDA menu labelling requirements](https://www.fda.gov/food/food-labeling-nutrition/menu-labeling-requirements)
* [Calorie labelling in the out of home sector, England](https://www.gov.uk/government/publications/calorie-labelling-in-the-out-of-home-sector/calorie-labelling-in-the-out-of-home-sector-implementation-guidance)
* [FSSAI labelling and display rules, summary](https://ssrana.in/articles/pre-packaged-food-products-and-labelling-regulations/)
* [DPDP Rules 2025 timeline](https://www.hlc.com/en/publications/indias-digital-personal-data-protection-act-2023-brought-into-force-)
* [ICO training on special category data](https://ICO.ORG.UK/media/for-organisations/training/4022202/module-4-processing-special-category-data.pdf)
* [BarcodeDetector browser support](https://caniuse.com/mdn-api_barcodedetector)
