# Grain engine: build log

Plain notes on what was decided and built in the engine, and why. Newest at
the bottom. Written to be turned into posts.

Not for posting yet: the name of the Indian food composition dataset. Its
publisher's permission is still being settled.

---

## Earlier

### Why build an engine at all

ChatGPT gives calorie numbers that sound right and are silently wrong, and it
can't show where a number came from. Grain grounds an AI on measured food data,
so every number either comes from a real source or is flagged as a guess.

### Arithmetic belongs in code, not in the model

The live cache had "150 ml milk" logged at 414 kcal (the model said 6 servings
of 100 ml) and "1 tablespoon ghee" at 876 kcal (a full 100 g). The ghee one was
marked high confidence, because the model's own cross-check repeated the same
mistake. Fix: when a weight is stated, the portion is grams divided by 100,
computed in code. Lesson: a cross-check cannot catch an error both sides make.

### A free tier ran out mid evaluation

A 50 meal evaluation used up Gemini's free daily quota and every call after it
failed. The engine moved to Groq and became provider pluggable (Groq or OpenAI,
switched by one setting). On the same meals gpt-oss-120b had a 16.8% median
calorie error against 19.4% for llama-3.3-70b, with no wild misses. Cost: free.

### The cache was freezing bad numbers

Answers are cached for 7 days and shared across users. Runs made while the USDA
lookup was down were cached too, so the same meal returned the same wrong
calories for a week. That is what made the engine look random. Fix: only fully
grounded runs are cached.

### Indian lab measured data, raw and cooked

Added 525 Indian ingredients measured in a lab. Rice and dal are measured raw,
but people eat them cooked, and 100 g of cooked rice is about 33 g raw. The
engine now offers both readings and the model picks the one that matches how
the meal was described.

## 2026-10-21

### The engine v2 plan

Honest starting point: on "50 g soya chunks blended with 1 potato and 1
tablespoon besan", ChatGPT said 319 kcal. Grain said 733, because it matched
"soya chunk curry" and read the tablespoon as a cup.
Targets for the new engine, scored on a fixed set of real meals:

- weighed meals within 5%
- home cooked dishes within 15%
- never off by 2x or more
- a lower median error than ChatGPT, on calories and on protein
- an answer in under 9 seconds

## 2026-10-22

### Every run is now recorded

Every Match is saved with each stage's output (how the meal was split, which
foods were considered, what the model picked), tokens and time. When a user
edits a portion or swaps a food before logging, that edit is saved next to the
engine's answer. Every edit is a free, labelled example of the engine being
wrong. Users are stored as a salted hash, never a name or email.

### Building beside a live app

People from X were already signing up, so the open app could not stop. An
engine switch now decides who gets which engine: everyone on the current one,
testers on a new one, a daily cap per user to protect the budget, and one
setting to turn it off.

## 2026-10-23

### The first recorded meal found two bugs

"100 gm paneer cooked with quarter tablespoon of ghee". 6.4 seconds, about
2,900 tokens.

- Ghee: the split correctly turned a quarter tablespoon into 3.5 g. The model
  then rejected the right database match, guessed "1 teaspoon, 45 kcal", and
  the code ignored the 3.5 g. Correct is about 31 kcal.
- Paneer: the user said 100 g, and it was still labelled "portion uncertain".
  Both fixed in code with tests the same morning. The run log paid for itself on
  its first meal.

### When to pay for a frontier model

The plan is to buy credits for a much stronger model, but only after the
practice set shows it clearly wins, at a known cost per meal. Repeats are served
from the cache for free, and a per user daily cap keeps spend predictable.

### The engine gets its own private repository

The engine is the product's edge and holds licensed data, so it lives in its
own private repo with its own design doc, history and build log. The app keeps
calling one API that never changes.

### Engine first for the next two weeks

The landing page is done. For the next one to two weeks the work is the
engine: a practice set of real meals with correct answers, then a scorer, then
a bake-off of stronger models. The app only gets bug fixes and what the engine
needs.

## 2026-10-29

### A practice set and a scorer

53 meals, typed the way people type them: 30 weighed ("200g chicken breast",
"1 tbsp ghee"), held to 5%, and 23 counted ("2 roti and 1 katori dal tadka",
"3 idli with sambar"), held to a range. It includes the soya chunk meal, the
milk with sugar and coffee, the tablespoon of ghee, the first recorded meal
(paneer with a quarter tablespoon of ghee), Hinglish ("do roti ek katori dal"),
and rephrasings that must give the same answer ("200g", "200 gm", "200 grams").

No correct answer is typed in. Each meal lists what was eaten, and the answer
is computed from a reference table where every row names its source: a USDA
food id, an IFCT code or a pack label. Ten rows are marked for the owner to
check against the source or a label before the set gates any release.

Decisions made along the way:

- Chicken breast uses USDA, not IFCT. IFCT puts skinless breast at 9 g of fat
  per 100 g, which no other source agrees with for a lean cut. To be settled
  with a pack label.
- "Milk" with no type accepts anything from toned milk to whole cow milk.
  "Toned milk" is worked out from the FSSAI standard (3% fat, 8.5% SNF).
- A level and a heaped tablespoon of besan are both right (6 to 10 g).
- How a meal is judged: the sum of its items' accepted ranges, widened by 5%,
  with 1 g of slack on protein so a spoon of ghee isn't failed on a fraction
  of a gram. Item by item scoring needs the engine's items matched to ours
  and comes later.

The scorer runs the live engine's own code, not a copy, with sign in faked and
the cache and run log switched off. So the score is for exactly what users get,
and an eval run never pollutes `engine_runs`. A dry run with Groq and USDA
faked proved the plumbing end to end; the scoring rules have their own tests,
including that ChatGPT's 319 kcal for the soya chunk meal passes and the old
engine's 733 fails as a 2x miss.

Cost: about 3,000 Groq tokens a meal, so roughly 160,000 for a full run of these 53 meals. On
Groq's free tier that is most of a day's allowance, shared with the live app.

### Grain goes global

Decided to build for people who train everywhere, not only in India. The
audience was already athletes and serious lifters, and they are the same
person in Mumbai, London and Austin: they weigh their food and notice a wrong
number. Indian food stays a strength, since nothing else handles it well.

What it means for the engine, before any code changes:

- 28 global meals added to the practice set (81 meals now): salmon and
  quinoa, overnight oats, avocado toast, a Big Mac with fries, a Chipotle
  burrito, a Starbucks latte, ramen, poke, pad thai, fish and chips. India
  and global are scored side by side, so neither can hide the other.
- USDA becomes the backbone. It is far bigger than IFCT: FNDDS alone has
  thousands of dishes as eaten, with real portion weights. IFCT stays for
  Indian ingredients, where it is the better source.
- Chains are their own kind of food, looked up from the chain's published
  numbers.
- The user's country will decide the defaults ("milk" is toned in India and
  2% in the US).
- Open Food Facts would cover packaged food worldwide, but its licence is
  share alike, so it is only for lookups until that is settled.

## 2026-10-31

### The full run cannot finish in one free day

81 meals at about 3,000 tokens each is roughly 240,000 Groq tokens, more than
the free tier's daily allowance for gpt-oss-120b, and that allowance is shared
with the live app. So the scorer can now resume: `deno task resume` takes the
newest saved run, reuses every answer without an error and only runs the rest.
Reused answers are judged again against the current practice set, so fixing a
reference value never needs a paid rerun.

### A full review, and a scorer that shows its work

Read every file of the engine, the practice set and the app code that feeds
it, and checked each weakness against current practice and research. 38
shortcomings, each with its fix and an order to do them in, are in
docs/engine_review.md. The ones that matter most:

* On Groq's free tier the whole app gets about 66 new meals a day. Paid, a
  meal costs under a tenth of a US cent and a full practice run about 6 cents.
* The engine's own search returns "Betel leaves, big" for a Big Mac, through
  the word big, and puts chicken biryani ahead of chicken breast.
* The model still turns cups and spoons into grams from memory. Code should,
  from a weight per measure for each food, the way FNDDS and Nutritionix do.
* A weight the user states is ignored when the matched food is a home serving
  such as "1 katori (150g)".
* Confidence is the model agreeing with itself, and nobody has measured how
  often "high" is right.
* 27 reference rows still need checking, and 27 of 30 weighed meals passing
  could mean anything from 74% to 97%: the set is too small to see small wins.

The scorer now keeps each meal's trace (the split, the candidates the judge
saw, its decision) and prints it under every failed meal, so the first
baseline goes straight into error analysis: read the failures, name the kinds,
count them, fix the biggest. Every pass rate carries its 95% interval, and a
signed calorie error shows whether the engine leans over or under.

## 2026-11-12

### Faster Matches, same answers

Timed against fakes with real delays, an uncached Match is a line of waits:
checking sign in, reading the cache, the split, USDA, the judge, writing
the cache. USDA alone is about 2 seconds from India. Changes:

* USDA answers are remembered for 30 days, in memory and in food_cache,
  keyed on a hash of the exact query. The meal text is often new while its
  foods are not ("cooked white rice"), so a Match whose foods were seen
  before skips USDA: about 2 seconds faster. The stored answer and USDA are
  asked at the same time, so a new food waits no longer than before.
  "USDA unavailable" is never remembered, and a search hanging past 8
  seconds now counts as unavailable instead of holding the meal.
* A token Auth accepted is remembered on the instance for up to five
  minutes, never past its expiry. A meal makes up to three calls with it.
  Trade-off: a token revoked by signing out still reaches the engine for
  those minutes.
* Sign in, reading the request and the engine settings run together, and
  the meal cache is written after the reply.

Proof: the live engine code, served locally with Groq, USDA and Supabase
faked, gave byte for byte the same answers, run rows and cache keys as
before on the same meals, including USDA down, no database match, AI and
database disagreeing, repeats, and the scorer's mode with no service role.
Sign in checks for that run fell from 14 to 3. Model calls and prompts are
untouched, so the practice set score can't move. The new code is in
caches.ts, unit tested from the app's jest. Not deployed yet.

### Lookup lab: the search today against keyword and typo search in Postgres

Owner's question: would hybrid (vector) search make the engine better, and
is it worth any cost under 500 users? Measured first, on nothing live.

* `lab/` scores the engine's search as it runs today (read from the live
  engine in deficit at run time, not copied) against a candidate: the same
  614 rows in Postgres (PGlite, in process), found by full text search and
  trigram similarity merged with reciprocal rank fusion. 851 lookups written
  by hand from the two tables (dishes, English ingredients, Indian names),
  each again with one typo, plus every alias the tables carry. No model
  calls, nothing hosted. `cd lab && npm install && npm run lab`.
* Result (results/lookup-lab-2026-11-12.md): the right food reaches the
  judge's shortlist for 59% of lookups today and 75% with the candidate;
  71% to 79% without typos; ingredients 76% to 88%; typos 35% to 65%. It is
  shown first 40% today, 58% with the candidate. 149 lookups fixed, 12
  broken (a dish named inside a longer phrase, "whole wheat roti", loses to
  the grain).
* Time: 0.16 ms a lookup today, 2.6 ms in PGlite. Either is nothing next to
  a model call or USDA, so time doesn't decide this.
* 203 lookups are missed by both, nearly all vocabulary: the tables say
  Ground nut, Linseeds, Gingelly seeds, Prawns, Bajra, Ragi; people type
  peanuts, flaxseed, sesame, shrimp, pearl millet, finger millet, and Hindi
  names (palak, haldi, badam) have no alias at all. No search method finds
  a word the data doesn't hold; aliases do, for free.
* Vectors were not tested: the embedding model can't be downloaded here
  (Hugging Face is blocked from both machines). They would help English
  synonyms, not Hindi names, which the design already sends to the alias
  table.
* Caveats: the split model may already fix some typos and translate some
  Hindi before the search, so the typo gain overstates the real one; the
  lookups were written by one person. Only an end to end run settles
  whether better shortlists give better answers.

## 2026-11-14

### Soya chunks, paneer, and a search that knows a food from a dish

Live miss: "100 grams soya chunks with 1 potato, with 1 mid plate curd" came
back as 1 katori of soya chunk curry, 196 kcal and 12 g protein. 100 g of dry
chunks is 345 kcal and 52 g. Plain paneer was listed after Paneer Butter
Masala and Paneer Tikka. Both were known (the soya chunk meal was the v2
plan's starting point; review items 16, 20, 22 and 25) and none was built.
Stage by stage:

* The dish table had no dry soya chunks, and the curry carried the aliases
  "soya chunk", "nutrela" and "meal maker", so every soya chunks lookup found
  the curry.
* The search scored exact name, then prefix, then substring, so every dish
  holding the word tied with the plain food, and dish rows were listed before
  IFCT rows. Models lean towards what comes first.
* The judge never saw the weight. It got "soya chunks", picked the curry, and
  made its cross check for a guess.
* A stated weight was ignored for home servings that name their grams: 100 g
  against "1 katori (120g)" logged one katori.

Changes, in the engine in deficit:

* Soya Chunks (dry), per 100 g from the Nutrela label (345 kcal, 52 g
  protein, 33 g carbs, 0.5 g fat), with the soya aliases moved to it. Egg
  curry got "anda curry", and IFCT's rice flakes "flattened rice".
* One search for both tables (search.ts). A row that is the food itself beats
  a dish built on it, which beats a row that only shares a word. Plurals, word
  order, Hindi joiners, amounts and one typo in a longer word don't matter; an
  exact word beats a near one. Each table is searched with both the food's
  name and the split's query. Dish and IFCT rows are shown together, most
  relevant first, and rows that only share a word are dropped when a row
  covers the whole food.
* The judge sees statedGrams and is told a plain ingredient is never a dish
  cooked from it.
* The weight is honoured for any serving that names its grams.
* Engine version v6, so nothing cached under v5, today's miss included, is
  served again.

Measured offline in the lookup lab, 858 lookups
(results/lookup-lab-2026-11-14.md):

| | Before | Now | Postgres search |
| --- | ---: | ---: | ---: |
| Right food on the judge's shortlist | 59% | 78% | 75% |
| Right food shown first | 40% | 70% | 58% |
| Ingredients shown first | 42% | 76% | 70% |
| Dishes shown first | 78% | 90% | 78% |
| Lookups with a typo, on the shortlist | 35% | 72% | 65% |

No lookup left the shortlist; three moved from first to second. About 0.6 ms
a lookup, free, no database. So the Postgres search from 12 November is not
needed: plain code over the same rows now matches or beats it on every line
but one, ingredients on the shortlist (86% against 88%).

A whole Match ran through the engine with Groq, USDA and Supabase faked: the
judge saw the dry chunks first with statedGrams 100, and the app got 345 kcal
and 52 g. The full practice set with real Groq calls has not been run yet,
and nothing is deployed.
