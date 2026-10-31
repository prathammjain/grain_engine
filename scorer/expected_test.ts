import { MEALS } from '../practice-set/meals.ts';
import { expected, judgeKcal, judgeProtein, wilson } from './expected.ts';

// No test library: three small asserts keep the repo free of dependencies.
function assert(ok: unknown, msg = 'assertion failed'): asserts ok {
  if (!ok) throw new Error(msg);
}
function assertAlmostEquals(a: number, b: number, tol: number) {
  assert(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);
}
function assertEquals(a: unknown, b: unknown, msg = '') {
  assert(
    JSON.stringify(a) === JSON.stringify(b),
    `${msg} ${JSON.stringify(a)} != ${JSON.stringify(b)}`,
  );
}

const meal = (id: string) => {
  const m = MEALS.find((x) => x.id === id);
  if (!m) throw new Error(`no meal ${id}`);
  return m;
};

Deno.test('every meal computes, ids are unique, rephrasings point at real meals', () => {
  const ids = new Set<string>();
  for (const m of MEALS) {
    assert(!ids.has(m.id), `duplicate id ${m.id}`);
    ids.add(m.id);
    const e = expected(m);
    assert(e.kcal.lo > 0 && e.kcal.hi >= e.kcal.lo, m.id);
  }
  for (const m of MEALS) {
    if (!m.sameAs) continue;
    assert(ids.has(m.sameAs), `${m.id} sameAs ${m.sameAs}`);
    assertEquals(expected(m), expected(meal(m.sameAs)), m.id);
  }
});

Deno.test('a weighed food is its per 100 g value times the grams, within 5%', () => {
  const e = expected(meal('w01')); // 200 g cooked chicken breast
  assert(e.weighed);
  assertAlmostEquals(e.kcal.mid, 330, 0.01);
  assertAlmostEquals(e.kcal.lo, 313.5, 0.01);
  assertAlmostEquals(e.kcal.hi, 346.5, 0.01);
  assertAlmostEquals(e.protein.mid, 62, 0.01);
});

Deno.test('a spoon is a stated amount; a potato is a count', () => {
  const ghee = expected(meal('w07')); // 1 tbsp ghee, 12.8 g
  assert(ghee.weighed);
  assertAlmostEquals(ghee.kcal.mid, 112.1, 0.1);
  assert(!expected(meal('d08')).weighed); // 1 medium boiled potato
});

Deno.test('almost no protein is not failed on a fraction of a gram', () => {
  const ghee = expected(meal('w07'));
  assert(judgeProtein(0, ghee.protein).pass);
  assert(!judgeProtein(0, ghee.protein).twoX);
});

Deno.test('the soya chunk meal: ChatGPT passes, the old engine fails by 2x', () => {
  const e = expected(meal('d01'));
  assert(judgeKcal(319, e.kcal).pass, 'ChatGPT 319 kcal should pass');
  assert(judgeProtein(31, e.protein).pass, 'ChatGPT 31 g should pass');
  const old = judgeKcal(733, e.kcal); // what Grain said before
  assert(!old.pass);
  assert(old.twoX);
});

Deno.test('the 1 tbsp ghee read as 100 g (876 kcal) is a 2x miss', () => {
  const v = judgeKcal(876, expected(meal('w07')).kcal);
  assert(!v.pass && v.twoX);
});

Deno.test('global meals: a cup is a stated amount, chains use their published numbers', () => {
  const milk = expected(meal('g05')); // 1 cup whole milk, 244 g
  assert(milk.weighed);
  assertAlmostEquals(milk.kcal.mid, 148.8, 0.1);
  const burrito = expected(meal('g17'));
  assert(judgeKcal(975, burrito.kcal).pass, 'the sum of Chipotle items should pass');
  assert(MEALS.filter((m) => m.global).length >= 25);
});

Deno.test('a pass rate on a few dozen meals is a wide range', () => {
  const [lo, hi] = wilson(27, 30);
  assertAlmostEquals(lo, 0.744, 0.002);
  assertAlmostEquals(hi, 0.965, 0.002);
  assertEquals(wilson(0, 0), [0, 1]);
  const [lo150, hi150] = wilson(135, 150);
  assert(hi150 - lo150 < 0.1, '150 meals bring it to about plus or minus 5 points');
});
