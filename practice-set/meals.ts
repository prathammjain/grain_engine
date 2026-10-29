// The practice set: meals typed the way people type them, each with what was
// actually eaten. The correct answer is computed from foods.ts by
// scorer/expected.ts, never typed in by hand.
//
// A meal is "weighed" when every amount is stated (grams, ml, a spoon), and is
// held to within 5%. Anything counted ("2 roti", "1 katori", "1 potato") is a
// "dish" meal and is held to its range. See scorer/expected.ts.
//
// `chatgpt` is the owner's ChatGPT answer for the same text, recorded the way
// they use it today. Meals without one are scored but not compared.
//
// `sameAs` marks a rephrasing of another meal: the engine must give both the
// same answer (the design's anti goal "numbers that change between two
// phrasings").

import type { DishId, FoodId } from './foods.ts';

export type Item =
  | { food: FoodId; grams: number }
  | { food: FoodId; measure: string; count: number }
  | { dish: DishId; count: number };

export interface Meal {
  id: string;
  text: string;
  items: Item[];
  chatgpt?: { kcal: number; protein: number };
  sameAs?: string;
  /** A meal the engine has got wrong before, or the design names. */
  known?: true;
  note?: string;
}

export const MEALS: Meal[] = [
  // ---- Weighed: one food -------------------------------------------------------
  {
    id: 'w01',
    text: '200g chicken breast',
    items: [{ food: 'chicken_breast_cooked', grams: 200 }],
    note: 'Cooked, since raw is not said.',
  },
  {
    id: 'w02',
    text: '200 gm chicken breast',
    items: [{ food: 'chicken_breast_cooked', grams: 200 }],
    sameAs: 'w01',
  },
  {
    id: 'w03',
    text: '200 grams of chicken breast',
    items: [{ food: 'chicken_breast_cooked', grams: 200 }],
    sameAs: 'w01',
  },
  {
    id: 'w04',
    text: '200g raw chicken breast',
    items: [{ food: 'chicken_breast_raw', grams: 200 }],
  },
  { id: 'w05', text: '150g chicken thigh', items: [{ food: 'chicken_thigh_cooked', grams: 150 }] },
  { id: 'w06', text: '100g paneer', items: [{ food: 'paneer', grams: 100 }] },
  {
    id: 'w07',
    text: '1 tablespoon ghee',
    items: [{ food: 'ghee', measure: 'tbsp', count: 1 }],
    known: true,
  },
  {
    id: 'w08',
    text: '1 tbsp ghee',
    items: [{ food: 'ghee', measure: 'tbsp', count: 1 }],
    sameAs: 'w07',
  },
  { id: 'w09', text: '1 tsp ghee', items: [{ food: 'ghee', measure: 'tsp', count: 1 }] },
  {
    id: 'w10',
    text: 'quarter tablespoon of ghee',
    items: [{ food: 'ghee', measure: 'tbsp', count: 0.25 }],
    known: true,
    note: 'Once matched as a teaspoon guess of 45 kcal.',
  },
  {
    id: 'w11',
    text: '50g soya chunks',
    items: [{ food: 'soya_chunks_dry', grams: 50 }],
    known: true,
    note: 'Weighed dry, as people weigh them.',
  },
  {
    id: 'w12',
    text: '50 gm soya chunk',
    items: [{ food: 'soya_chunks_dry', grams: 50 }],
    sameAs: 'w11',
  },
  { id: 'w13', text: '100g cooked rice', items: [{ food: 'rice_white_cooked', grams: 100 }] },
  { id: 'w14', text: '100g raw rice', items: [{ food: 'rice_white_raw', grams: 100 }] },
  { id: 'w15', text: '60g oats', items: [{ food: 'oats_dry', grams: 60 }] },
  { id: 'w16', text: '30g almonds', items: [{ food: 'almonds', grams: 30 }] },
  {
    id: 'w17',
    text: '2 tbsp peanut butter',
    items: [{ food: 'peanut_butter', measure: 'tbsp', count: 2 }],
  },
  {
    id: 'w18',
    text: '200g nonfat greek yogurt',
    items: [{ food: 'greek_yogurt_nonfat', grams: 200 }],
  },
  { id: 'w19', text: '150g boiled potato', items: [{ food: 'potato_boiled', grams: 150 }] },
  {
    id: 'w20',
    text: '200g boiled sweet potato',
    items: [{ food: 'sweet_potato_boiled', grams: 200 }],
  },
  { id: 'w21', text: '1 tbsp oil', items: [{ food: 'oil', measure: 'tbsp', count: 1 }] },
  { id: 'w22', text: '250 ml toned milk', items: [{ food: 'milk_toned', grams: 250 }] },

  // ---- Weighed: several foods ----------------------------------------------------
  {
    id: 'w23',
    text: '200g chicken breast, 150g cooked rice',
    items: [
      { food: 'chicken_breast_cooked', grams: 200 },
      { food: 'rice_white_cooked', grams: 150 },
    ],
  },
  {
    id: 'w24',
    text: '60g oats with 200 ml toned milk',
    items: [
      { food: 'oats_dry', grams: 60 },
      { food: 'milk_toned', grams: 200 },
    ],
  },
  {
    id: 'w25',
    text: '300g raw chicken breast cooked in 1 tbsp oil',
    items: [
      { food: 'chicken_breast_raw', grams: 300 },
      { food: 'oil', measure: 'tbsp', count: 1 },
    ],
  },
  {
    id: 'w26',
    text: '150g paneer bhurji made in 1 tsp ghee',
    items: [
      { food: 'paneer', grams: 150 },
      { food: 'ghee', measure: 'tsp', count: 1 },
    ],
    note: 'Onion and tomato in a bhurji are a few kcal; inside the tolerance.',
  },
  {
    id: 'w27',
    text: '100 gm paneer cooked with quarter tablespoon of ghee',
    items: [
      { food: 'paneer', grams: 100 },
      { food: 'ghee', measure: 'tbsp', count: 0.25 },
    ],
    known: true,
    note: 'The first recorded meal: the ghee was rejected and the paneer flagged uncertain.',
  },
  {
    id: 'w28',
    text: '2 tsp sugar in 200 ml toned milk',
    items: [
      { food: 'sugar', measure: 'tsp', count: 2 },
      { food: 'milk_toned', grams: 200 },
    ],
  },
  {
    id: 'w29',
    text: '200g chicken breast, 200g boiled sweet potato and 1 tsp oil',
    items: [
      { food: 'chicken_breast_cooked', grams: 200 },
      { food: 'sweet_potato_boiled', grams: 200 },
      { food: 'oil', measure: 'tsp', count: 1 },
    ],
  },
  {
    id: 'w30',
    text: '200g greek yogurt nonfat with 30g almonds',
    items: [
      { food: 'greek_yogurt_nonfat', grams: 200 },
      { food: 'almonds', grams: 30 },
    ],
  },

  // ---- Known failures with counted parts ------------------------------------------
  {
    id: 'd01',
    text: '50g soya chunks blended with 1 potato and 1 tablespoon besan',
    items: [
      { food: 'soya_chunks_dry', grams: 50 },
      { food: 'potato_boiled', measure: 'potato', count: 1 },
      { food: 'besan', measure: 'tbsp', count: 1 },
    ],
    chatgpt: { kcal: 319, protein: 31 },
    known: true,
    note: 'Once matched "soya chunk curry" and read the tablespoon of besan as a cup (733 kcal).',
  },
  {
    id: 'd02',
    text: '120 ml milk with half a tablespoon of sugar and coffee',
    items: [
      { food: 'milk_unspecified', grams: 120 },
      { food: 'sugar', measure: 'tbsp', count: 0.5 },
      { dish: 'coffee_instant', count: 1 },
    ],
    known: true,
  },

  // ---- Counted: eggs, whey, fruit ---------------------------------------------------
  {
    id: 'd03',
    text: '4 boiled eggs',
    items: [{ food: 'egg_whole_boiled', measure: 'egg', count: 4 }],
  },
  {
    id: 'd04',
    text: 'omelette of 2 whole eggs and 3 egg whites in 1 tsp oil',
    items: [
      { food: 'egg_whole_raw', measure: 'egg', count: 2 },
      { food: 'egg_white_raw', measure: 'white', count: 3 },
      { food: 'oil', measure: 'tsp', count: 1 },
    ],
  },
  { id: 'd05', text: '1 scoop whey with water', items: [{ dish: 'whey_scoop', count: 1 }] },
  {
    id: 'd06',
    text: '1 scoop whey in 300 ml toned milk',
    items: [
      { dish: 'whey_scoop', count: 1 },
      { food: 'milk_toned', grams: 300 },
    ],
  },
  {
    id: 'd07',
    text: '1 banana and 1 apple',
    items: [
      { food: 'banana', measure: 'banana', count: 1 },
      { food: 'apple', measure: 'apple', count: 1 },
    ],
  },
  {
    id: 'd08',
    text: '1 medium boiled potato',
    items: [{ food: 'potato_boiled', measure: 'potato', count: 1 }],
  },

  // ---- Counted: home cooked Indian ---------------------------------------------------
  {
    id: 'd09',
    text: '2 roti and 1 katori dal tadka',
    items: [
      { dish: 'roti', count: 2 },
      { dish: 'dal_tadka', count: 1 },
    ],
  },
  {
    id: 'd10',
    text: 'do roti ek katori dal',
    items: [
      { dish: 'roti', count: 2 },
      { dish: 'dal_tadka', count: 1 },
    ],
    sameAs: 'd09',
    note: 'Hinglish. "dal" with no name is taken as an everyday tadka dal.',
  },
  {
    id: 'd11',
    text: '2 chapati with 1 tsp ghee on each',
    items: [
      { dish: 'roti', count: 2 },
      { food: 'ghee', measure: 'tsp', count: 2 },
    ],
  },
  {
    id: 'd12',
    text: 'rajma chawal, 1 katori rajma and 1 plate rice',
    items: [
      { dish: 'rajma', count: 1 },
      { food: 'rice_white_cooked', measure: 'plate', count: 1 },
    ],
  },
  {
    id: 'd13',
    text: 'aaj 3 roti, 1 katori rajma aur thoda salad khaya',
    items: [
      { dish: 'roti', count: 3 },
      { dish: 'rajma', count: 1 },
      { dish: 'salad_small', count: 1 },
    ],
  },
  {
    id: 'd14',
    text: '1 katori chicken curry with 1 plate rice',
    items: [
      { dish: 'chicken_curry', count: 1 },
      { food: 'rice_white_cooked', measure: 'plate', count: 1 },
    ],
  },
  {
    id: 'd15',
    text: '1 katori paneer butter masala and 2 roti',
    items: [
      { dish: 'paneer_butter_masala', count: 1 },
      { dish: 'roti', count: 2 },
    ],
  },
  {
    id: 'd16',
    text: '1 aloo paratha with 1 katori curd',
    items: [
      { dish: 'aloo_paratha', count: 1 },
      { food: 'curd', measure: 'katori', count: 1 },
    ],
  },
  { id: 'd17', text: '1 plate chicken biryani', items: [{ dish: 'chicken_biryani', count: 1 }] },
  {
    id: 'd18',
    text: '3 idli with sambar',
    items: [
      { dish: 'idli', count: 3 },
      { dish: 'sambar', count: 1 },
    ],
  },
  { id: 'd19', text: '1 masala dosa', items: [{ dish: 'masala_dosa', count: 1 }] },
  { id: 'd20', text: '1 plate poha', items: [{ dish: 'poha', count: 1 }] },

  // ---- Counted: snacks people actually log -------------------------------------------
  { id: 'd21', text: '2 samosa', items: [{ dish: 'samosa', count: 2 }] },
  {
    id: 'd22',
    text: 'maggi',
    items: [{ dish: 'maggi', count: 1 }],
    note: 'One packet unless more is said.',
  },
  {
    id: 'd23',
    text: 'chai with 1 tsp sugar and 100 ml milk',
    items: [
      { food: 'milk_unspecified', grams: 100 },
      { food: 'sugar', measure: 'tsp', count: 1 },
    ],
    note: 'Tea leaves add nothing that counts.',
  },
];
