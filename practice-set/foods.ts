// Reference foods for the practice set. Every correct answer in meals.ts is
// computed from these rows, so a wrong number is fixed here, once.
//
// FOODS are measured ingredients, per 100 g (per 100 ml for milks). DISHES are
// home cooked or packaged servings whose numbers vary with the recipe, so they
// carry a range and how it was worked out.
//
// Rules, from the engine v2 design:
// - A weight is cooked unless the meal says raw.
// - Where IFCT and USDA disagree by more than about 10%, the food is decided
//   on its own evidence and the reason is written down.
// - Rows marked `verify: true` are the builder's best reading of the source and
//   still need the owner to check them against the source or a pack label.
//
// Only calories and protein are scored for now (the design's success
// criteria), so only those are recorded.

/** A single value, or a range when the source itself varies (brands, milks). */
export type Range = number | [number, number];

export interface Food {
  name: string;
  per100: { kcal: Range; protein: Range };
  source: string;
  /** Grams per household measure, for "1 tbsp" style meals. A range where
   *  the measure itself varies (a level versus a heaped spoon of flour). */
  measures?: Record<string, Range>;
  note?: string;
  verify?: true;
}

export interface Dish {
  name: string;
  serving: string;
  kcal: [number, number];
  protein: [number, number];
  how: string;
  verify?: true;
}

export const FOODS = {
  // ---- Protein staples -------------------------------------------------------
  chicken_breast_cooked: {
    name: 'Chicken breast, skinless, cooked (roasted)',
    per100: { kcal: 165, protein: 31.0 },
    source: 'USDA SR Legacy 171477',
    note: 'USDA over IFCT. IFCT lists raw skinless breast at 168 kcal and 9 g fat per 100 g, ' +
      'far above every other source for a lean cut; owner to confirm with a pack label.',
  },
  chicken_breast_raw: {
    name: 'Chicken breast, skinless, raw',
    per100: { kcal: 120, protein: 22.5 },
    source: 'USDA SR Legacy 171077',
    note: 'Same IFCT question as the cooked row.',
  },
  chicken_thigh_cooked: {
    name: 'Chicken thigh, skinless, cooked (roasted)',
    per100: { kcal: 209, protein: 26.0 },
    source: 'USDA SR Legacy, thigh meat only, roasted',
    verify: true,
  },
  egg_whole_raw: {
    name: 'Egg, whole, raw',
    per100: { kcal: 143, protein: 12.6 },
    source: 'USDA SR Legacy 171287',
    measures: { egg: [45, 55] },
    note: 'IFCT M001 says 135 kcal, 13 g: within 10%, either works.',
  },
  egg_whole_boiled: {
    name: 'Egg, whole, hard boiled',
    per100: { kcal: 155, protein: 12.6 },
    source: 'USDA SR Legacy 173424',
    measures: { egg: [45, 55] },
    note: 'IFCT M004 says 148 kcal, 13 g: within 10%.',
  },
  egg_white_raw: {
    name: 'Egg white, raw',
    per100: { kcal: 52, protein: 10.9 },
    source: 'USDA SR Legacy 172183',
    measures: { white: [30, 36] },
    note: 'IFCT M002 says 45 kcal, 11 g: close enough on protein, which is what matters here.',
  },
  paneer: {
    name: 'Paneer, full fat',
    per100: { kcal: [265, 300], protein: [18, 20] },
    source: 'Typical Indian full fat paneer labels',
    note: 'Not in our IFCT rows. A range because brands differ.',
    verify: true,
  },
  soya_chunks_dry: {
    name: 'Soya chunks, dry',
    per100: { kcal: 345, protein: 52 },
    source: 'Nutrela soya chunks label',
    verify: true,
  },
  greek_yogurt_nonfat: {
    name: 'Greek yogurt, plain, nonfat',
    per100: { kcal: 59, protein: 10.2 },
    source: 'USDA SR Legacy 170903',
  },
  curd: {
    name: 'Curd (dahi), plain, whole milk',
    per100: { kcal: 61, protein: 3.5 },
    source: 'USDA SR Legacy 171284 (plain whole milk yogurt)',
    measures: { katori: [120, 180] },
  },

  // ---- Milks (per 100 ml) ------------------------------------------------------
  milk_toned: {
    name: 'Toned milk, 3% fat',
    per100: { kcal: 58, protein: 3.1 },
    source: 'Worked out from the FSSAI toned milk standard (3.0% fat, 8.5% SNF): ' +
      '3 g fat, about 3.1 g protein and 4.7 g lactose per 100 ml',
    verify: true,
  },
  milk_unspecified: {
    name: 'Milk, type not given',
    per100: { kcal: [58, 73], protein: [3.0, 3.3] },
    source: 'From toned milk (above) to whole cow milk (IFCT L002, 73 kcal)',
    note: 'When a meal just says "milk", any answer from toned to whole cow is accepted.',
  },

  // ---- Carbs -------------------------------------------------------------------
  rice_white_cooked: {
    name: 'White rice, cooked',
    per100: { kcal: 130, protein: 2.7 },
    source: 'USDA SR Legacy 168878',
    measures: { plate: [150, 250] },
  },
  rice_white_raw: {
    name: 'White rice, raw',
    per100: { kcal: 365, protein: 7.1 },
    source: 'USDA SR Legacy, long grain, raw',
    note: 'IFCT A015 (raw milled rice) says 356 kcal, 8 g: within 10%.',
  },
  oats_dry: {
    name: 'Oats, rolled, dry',
    per100: { kcal: 379, protein: 13.2 },
    source: 'USDA SR Legacy 173904',
  },
  potato_boiled: {
    name: 'Potato, boiled, without skin',
    per100: { kcal: 86, protein: 1.7 },
    source: 'USDA SR Legacy 170438',
    measures: { potato: [120, 170] },
    note:
      'IFCT potatoes are raw (61 to 73 kcal); boiled is what people eat. "1 potato" is a medium one.',
  },
  sweet_potato_boiled: {
    name: 'Sweet potato, boiled, without skin',
    per100: { kcal: 76, protein: 1.4 },
    source: 'USDA SR Legacy 168484',
  },
  banana: {
    name: 'Banana',
    per100: { kcal: 89, protein: 1.1 },
    source: 'USDA SR Legacy 173944',
    measures: { banana: [100, 130] },
    note: 'IFCT robusta (E012) says 105 kcal, 18% higher. USDA used until the owner decides.',
    verify: true,
  },
  apple: {
    name: 'Apple, with skin',
    per100: { kcal: 52, protein: 0.3 },
    source: 'USDA SR Legacy 171688',
    measures: { apple: [150, 200] },
  },
  besan: {
    name: 'Besan (chickpea flour)',
    per100: { kcal: 387, protein: 22.4 },
    source: 'USDA SR Legacy, chickpea flour (besan)',
    measures: { tbsp: [6, 10] },
    note: 'A level tablespoon is about 6 g, a heaped one about 10 g; both accepted.',
  },

  // ---- Fats, sugar, nuts ---------------------------------------------------------
  ghee: {
    name: 'Ghee',
    per100: { kcal: 876, protein: 0.3 },
    source: 'USDA SR Legacy 171314 (butter oil, anhydrous)',
    measures: { tbsp: 12.8, tsp: 4.3 },
  },
  oil: {
    name: 'Cooking oil',
    per100: { kcal: 884, protein: 0 },
    source: 'USDA SR Legacy, vegetable oils',
    measures: { tbsp: 13.6, tsp: 4.5 },
  },
  sugar: {
    name: 'Sugar, white',
    per100: { kcal: 387, protein: 0 },
    source: 'USDA SR Legacy 169655',
    measures: { tbsp: 12.5, tsp: 4.2 },
  },
  peanut_butter: {
    name: 'Peanut butter, smooth',
    per100: { kcal: 588, protein: 25.1 },
    source: 'USDA SR Legacy 172470',
    measures: { tbsp: 16 },
  },
  almonds: {
    name: 'Almonds',
    per100: { kcal: 579, protein: 21.2 },
    source: 'USDA SR Legacy 170567',
  },
  // ---- Global staples (added 2026-10-29, when the engine went global) ---------
  salmon_cooked: {
    name: 'Salmon, Atlantic, farmed, cooked',
    per100: { kcal: 206, protein: 22.1 },
    source: 'USDA SR Legacy 175168',
  },
  tuna_canned_water: {
    name: 'Tuna, light, canned in water, drained',
    per100: { kcal: 116, protein: 25.5 },
    source: 'USDA SR Legacy 175159',
  },
  tofu_firm: {
    name: 'Tofu, firm',
    per100: { kcal: 144, protein: 15.8 },
    source: 'USDA SR Legacy, tofu, raw, firm, prepared with calcium sulfate',
    verify: true,
  },
  cottage_cheese_2pct: {
    name: 'Cottage cheese, 2% fat',
    per100: { kcal: 81, protein: 10.5 },
    source: 'USDA SR Legacy, cottage cheese, lowfat, 2% milkfat',
    verify: true,
  },
  milk_whole: {
    name: 'Whole milk, 3.25%',
    per100: { kcal: 61, protein: 3.2 },
    source: 'USDA SR Legacy 171265 (per 100 g)',
    measures: { cup: 244 },
  },
  pasta_cooked: {
    name: 'Pasta, cooked',
    per100: { kcal: 158, protein: 5.8 },
    source: 'USDA SR Legacy, pasta, cooked, enriched',
  },
  quinoa_cooked: {
    name: 'Quinoa, cooked',
    per100: { kcal: 120, protein: 4.4 },
    source: 'USDA SR Legacy 168917',
  },
  bread_whole_wheat: {
    name: 'Whole wheat bread',
    per100: { kcal: 252, protein: 12.4 },
    source: 'USDA SR Legacy, bread, whole wheat, commercial',
    measures: { slice: [28, 33] },
    verify: true,
  },
  bread_sourdough: {
    name: 'Sourdough bread',
    per100: { kcal: 272, protein: 10.8 },
    source: 'USDA SR Legacy, bread, french or vienna (includes sourdough)',
    measures: { slice: [45, 65] },
    note: 'Sourdough slices run large; a range covers bakery and sandwich loaves.',
    verify: true,
  },
  broccoli_cooked: {
    name: 'Broccoli, boiled',
    per100: { kcal: 35, protein: 2.4 },
    source: 'USDA SR Legacy 169967',
  },
  avocado: {
    name: 'Avocado',
    per100: { kcal: 160, protein: 2.0 },
    source: 'USDA SR Legacy 171705',
    measures: { half: [65, 100] },
  },
  blueberries: {
    name: 'Blueberries',
    per100: { kcal: 57, protein: 0.7 },
    source: 'USDA SR Legacy 171711',
    measures: { cup: 148 },
  },
  chia_seeds: {
    name: 'Chia seeds',
    per100: { kcal: 486, protein: 16.5 },
    source: 'USDA SR Legacy 170554',
    measures: { tbsp: [10, 12] },
  },
  butter: {
    name: 'Butter, salted',
    per100: { kcal: 717, protein: 0.9 },
    source: 'USDA SR Legacy 173410',
    measures: { tbsp: 14.2 },
  },
  olive_oil: {
    name: 'Olive oil',
    per100: { kcal: 884, protein: 0 },
    source: 'USDA SR Legacy 171413',
    measures: { tbsp: 13.5 },
  },
} satisfies Record<string, Food>;

export const DISHES = {
  roti: {
    name: 'Roti / chapati, plain',
    serving: '1 medium',
    kcal: [80, 120],
    protein: [2.5, 4],
    how: '25 to 35 g whole wheat atta (IFCT A019: 320 kcal, 11 g protein per 100 g), no ghee',
  },
  dal_tadka: {
    name: 'Dal tadka',
    serving: '1 katori (150 g)',
    kcal: [130, 210],
    protein: [6, 10],
    how:
      '30 to 40 g raw toor dal (IFCT B021: 331 kcal, 22 g) plus 1 to 2 tsp ghee or oil in the tadka',
  },
  rajma: {
    name: 'Rajma curry',
    serving: '1 katori (150 g)',
    kcal: [160, 240],
    protein: [7, 11],
    how: '35 to 45 g dry rajma (IFCT B020: 299 kcal, 20 g) plus 1 to 2 tsp oil, onion and tomato',
  },
  chicken_curry: {
    name: 'Chicken curry, home style',
    serving: '1 katori (150 g, about 90 to 110 g chicken)',
    kcal: [180, 300],
    protein: [16, 26],
    how: 'Cooked chicken pieces with bone in gravy, 1 to 2 tsp oil per serving',
    verify: true,
  },
  paneer_butter_masala: {
    name: 'Paneer butter masala',
    serving: '1 katori (150 g)',
    kcal: [280, 420],
    protein: [10, 16],
    how:
      '60 to 80 g paneer in a butter, cream and tomato gravy; restaurant versions sit at the top',
    verify: true,
  },
  chicken_biryani: {
    name: 'Chicken biryani',
    serving: '1 plate (about 300 g)',
    kcal: [450, 700],
    protein: [18, 32],
    how: 'About 200 g rice and 80 to 120 g chicken with oil or ghee; restaurant plates sit high',
    verify: true,
  },
  idli: {
    name: 'Idli',
    serving: '1 piece (about 40 g)',
    kcal: [50, 70],
    protein: [1.5, 2.5],
    how: 'Rice and urad dal batter, steamed',
  },
  sambar: {
    name: 'Sambar',
    serving: '1 katori (150 g)',
    kcal: [80, 140],
    protein: [3.5, 6],
    how: 'Toor dal and vegetables, 1 tsp oil tempering',
  },
  masala_dosa: {
    name: 'Masala dosa',
    serving: '1 dosa',
    kcal: [250, 450],
    protein: [5, 9],
    how: 'Home (lower) to restaurant (higher), with potato filling',
    verify: true,
  },
  poha: {
    name: 'Poha',
    serving: '1 plate (about 150 g)',
    kcal: [200, 300],
    protein: [4, 7],
    how: '40 to 50 g dry poha (IFCT A011: 354 kcal) plus oil, peanuts optional',
  },
  aloo_paratha: {
    name: 'Aloo paratha, no butter on top',
    serving: '1 paratha',
    kcal: [200, 320],
    protein: [4, 7],
    how: '40 to 50 g atta, potato filling, cooked with 1 to 2 tsp ghee or oil',
  },
  samosa: {
    name: 'Samosa',
    serving: '1 medium (60 to 80 g)',
    kcal: [200, 300],
    protein: [3, 5],
    how: 'Deep fried maida pastry with potato filling',
  },
  maggi: {
    name: 'Maggi masala noodles',
    serving: '1 packet (70 g), cooked plain',
    kcal: [290, 330],
    protein: [6, 8.5],
    how: 'Pack label for the 70 g packet',
    verify: true,
  },
  whey_scoop: {
    name: 'Whey protein',
    serving: '1 scoop (30 to 33 g)',
    kcal: [110, 130],
    protein: [22, 26],
    how: 'Typical whey concentrate labels; brands vary, as the design doc accepts',
  },
  salad_small: {
    name: 'Salad (cucumber, onion, tomato)',
    serving: 'a small plate (about 100 g)',
    kcal: [15, 40],
    protein: [0.5, 1.5],
    how: 'Raw vegetables, no dressing',
  },
  coffee_instant: {
    name: 'Instant coffee powder',
    serving: '1 cup worth (1 to 2 g)',
    kcal: [2, 5],
    protein: [0.2, 0.4],
    how: 'Instant coffee is about 2 to 3 kcal per gram',
  },
  // ---- Global dishes and chains (added 2026-10-29) -----------------------------
  big_mac_medium_fries: {
    name: "McDonald's Big Mac and medium fries",
    serving: '1 of each (US menu)',
    kcal: [870, 980],
    protein: [28, 33],
    how:
      "McDonald's US published nutrition: Big Mac 550 to 590 kcal, 25 g protein; medium fries 320 to 380 kcal, 4 to 5 g",
    verify: true,
  },
  chipotle_chicken_burrito: {
    name: 'Chipotle chicken burrito',
    serving: 'tortilla, white rice, black beans, chicken, tomato salsa, cheese',
    kcal: [900, 1050],
    protein: [54, 62],
    how:
      'Chipotle published values per item: tortilla 320, chicken 180 (32 g), rice 210, beans 130 (8 g), salsa 25, cheese 110 (6 g); 975 kcal, 58 g',
    verify: true,
  },
  starbucks_grande_latte: {
    name: 'Starbucks caffe latte, grande, 2% milk',
    serving: '1 grande (16 oz)',
    kcal: [180, 200],
    protein: [12, 13.5],
    how: 'Starbucks published nutrition for the standard 2% build',
    verify: true,
  },
  margherita_pizza_slice: {
    name: 'Margherita or cheese pizza, regular crust',
    serving: '1 slice of a 14 inch pizza',
    kcal: [250, 320],
    protein: [10, 14],
    how: 'USDA FNDDS cheese pizza, regular crust, per slice; chain slices sit in the same band',
    verify: true,
  },
  spaghetti_bolognese: {
    name: 'Spaghetti bolognese',
    serving: '1 plate (about 350 g)',
    kcal: [500, 700],
    protein: [25, 35],
    how: 'About 180 g cooked pasta with 150 to 170 g beef ragu',
    verify: true,
  },
  chicken_caesar_salad: {
    name: 'Chicken caesar salad, with dressing',
    serving: '1 restaurant bowl',
    kcal: [400, 650],
    protein: [30, 45],
    how: 'Romaine, 120 to 150 g grilled chicken, parmesan, croutons, 2 to 3 tbsp dressing',
    verify: true,
  },
  california_roll_8: {
    name: 'California roll',
    serving: '8 pieces (about 200 g)',
    kcal: [250, 330],
    protein: [7, 11],
    how: 'USDA FNDDS california roll by weight',
    verify: true,
  },
  chicken_pad_thai: {
    name: 'Chicken pad thai',
    serving: '1 restaurant plate (about 350 g)',
    kcal: [550, 850],
    protein: [25, 40],
    how:
      'Rice noodles, chicken, egg, peanuts and a sweet tamarind sauce; restaurant versions vary widely',
    verify: true,
  },
  chicken_shawarma_wrap: {
    name: 'Chicken shawarma wrap',
    serving: '1 wrap',
    kcal: [450, 700],
    protein: [25, 40],
    how: 'Pita or saj bread, 100 to 150 g chicken, garlic sauce and pickles',
    verify: true,
  },
  croissant: {
    name: 'Butter croissant',
    serving: '1 medium (about 57 g)',
    kcal: [220, 280],
    protein: [4, 6],
    how: 'USDA SR Legacy butter croissant, 406 kcal per 100 g',
  },
  bagel_cream_cheese: {
    name: 'Plain bagel with cream cheese',
    serving: '1 bagel, 2 tbsp cream cheese',
    kcal: [350, 430],
    protein: [11, 13],
    how:
      'Medium plain bagel (about 105 g, 270 to 290 kcal) plus 2 tbsp cream cheese (about 100 kcal)',
  },
  tonkotsu_ramen: {
    name: 'Tonkotsu ramen',
    serving: '1 restaurant bowl',
    kcal: [700, 1000],
    protein: [25, 40],
    how: 'Pork bone broth, noodles, chashu, egg; the broth fat is what varies',
    verify: true,
  },
  fish_and_chips: {
    name: 'Fish and chips',
    serving: '1 regular portion',
    kcal: [800, 1200],
    protein: [30, 45],
    how: 'Battered cod (about 200 g) and chips (about 250 g), UK chip shop portion',
    verify: true,
  },
  salmon_poke_bowl: {
    name: 'Salmon poke bowl',
    serving: '1 regular bowl',
    kcal: [550, 800],
    protein: [25, 40],
    how: 'Sushi rice base, 100 to 120 g raw salmon, edamame, avocado, sauce',
    verify: true,
  },
} satisfies Record<string, Dish>;

export type FoodId = keyof typeof FOODS;
export type DishId = keyof typeof DISHES;
