// What counts as a correct answer, and how an engine answer is scored. Pure:
// no network, no engine, so every rule here is unit tested.
//
// Each item gets an accepted range for calories and protein:
//   food + grams        per 100 g value x grams
//   food + measure      per 100 g value x grams per measure x count
//   dish                per serving range x count
// Where a source gives a range (paneer brands, a heaped or level spoon), the
// range carries through. Every range is then widened by 5% each side: the
// design's tolerance for weighed food, and a fair allowance for rounding on
// the rest. Protein gets 1 g of extra slack each side, so a meal with almost no
// protein (a spoon of ghee) isn't failed on a fraction of a gram.
//
// A meal passes on calories when its total lands inside the sum of its items'
// ranges, and separately on protein. Summing the items' ranges is how the
// design's "each item held to its own band" is checked at the meal level;
// scoring item by item needs the engine's items matched to ours, which comes
// later.

import { DISHES, FOODS, type Range } from '../practice-set/foods.ts';
import type { Item, Meal } from '../practice-set/meals.ts';

export const TOLERANCE = 0.05;
const PROTEIN_SLACK_G = 1;

export interface Band {
  lo: number;
  hi: number;
  /** The middle of the accepted range, before tolerance: the error yardstick. */
  mid: number;
}

export interface Expected {
  kcal: Band;
  protein: Band;
  /** Every amount stated, so the 5% rule applies (design: "weighed"). */
  weighed: boolean;
}

const lohi = (r: Range): [number, number] => (Array.isArray(r) ? r : [r, r]);

function itemRange(item: Item): {
  kcal: [number, number];
  protein: [number, number];
  exact: boolean;
} {
  if ('dish' in item) {
    const d = DISHES[item.dish];
    return {
      kcal: [d.kcal[0] * item.count, d.kcal[1] * item.count],
      protein: [d.protein[0] * item.count, d.protein[1] * item.count],
      exact: false,
    };
  }
  const f = FOODS[item.food];
  let grams: [number, number];
  let exact: boolean;
  if ('grams' in item) {
    grams = [item.grams, item.grams];
    exact = true;
  } else {
    const per = (f as { measures?: Record<string, Range> }).measures?.[
      item.measure
    ];
    if (per === undefined) {
      throw new Error(`${item.food} has no "${item.measure}" measure`);
    }
    const [a, b] = lohi(per);
    grams = [a * item.count, b * item.count];
    // A spoon or a cup is a stated amount; an egg, a potato or a katori is
    // a count.
    exact = ['tbsp', 'tsp', 'cup'].includes(item.measure);
  }
  const [k0, k1] = lohi(f.per100.kcal);
  const [p0, p1] = lohi(f.per100.protein);
  return {
    kcal: [(k0 * grams[0]) / 100, (k1 * grams[1]) / 100],
    protein: [(p0 * grams[0]) / 100, (p1 * grams[1]) / 100],
    exact,
  };
}

export function expected(meal: Meal): Expected {
  let k0 = 0,
    k1 = 0,
    p0 = 0,
    p1 = 0;
  let weighed = true;
  for (const item of meal.items) {
    const r = itemRange(item);
    k0 += r.kcal[0];
    k1 += r.kcal[1];
    p0 += r.protein[0];
    p1 += r.protein[1];
    if (!r.exact) weighed = false;
  }
  return {
    kcal: {
      lo: k0 * (1 - TOLERANCE),
      hi: k1 * (1 + TOLERANCE),
      mid: (k0 + k1) / 2,
    },
    protein: {
      lo: Math.max(0, p0 * (1 - TOLERANCE) - PROTEIN_SLACK_G),
      hi: p1 * (1 + TOLERANCE) + PROTEIN_SLACK_G,
      mid: (p0 + p1) / 2,
    },
    weighed,
  };
}

export interface Verdict {
  pass: boolean;
  /** |answer minus mid| / mid: the yardstick for "beats ChatGPT". */
  error: number;
  /** Off by 2x or more either way. The design allows no exceptions. */
  twoX: boolean;
}

/** One number against one band. `minForTwoX` keeps the 2x rule off values too
 *  small for a ratio to mean anything (2 g of protein against 1 g). */
export function judge(value: number, band: Band, minForTwoX = 0): Verdict {
  const pass = value >= band.lo && value <= band.hi;
  const error = band.mid > 0 ? Math.abs(value - band.mid) / band.mid : 0;
  const ratio = band.mid > 0 ? value / band.mid : 1;
  const twoX = band.mid >= minForTwoX && (ratio >= 2 || ratio <= 0.5);
  return { pass, error, twoX };
}

export const judgeKcal = (v: number, b: Band) => judge(v, b, 20);
export const judgeProtein = (v: number, b: Band) => judge(v, b, 5);

export const median = (xs: number[]): number | null => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

export const percentile = (xs: number[], p: number): number | null => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.ceil((p / 100) * s.length) - 1)];
};

/** The 95% Wilson interval for k passes out of n, as shares. With a few dozen
 *  meals a pass rate is a range, not a point: 27 of 30 is about 74% to 97%. */
export function wilson(k: number, n: number, z = 1.96): [number, number] {
  if (n === 0) return [0, 1];
  const p = k / n;
  const z2 = z * z;
  const centre = (p + z2 / (2 * n)) / (1 + z2 / n);
  const half = (z * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / (1 + z2 / n);
  return [Math.max(0, centre - half), Math.min(1, centre + half)];
}
