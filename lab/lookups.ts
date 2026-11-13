// The labelled lookups: what the split hands the search, and the foods that
// count as right. `d:` is a row of the dish table, `i:` an IFCT code. Several
// answers are listed only where each is genuinely right (raw or cooked rice,
// any cut of goat or sheep for "mutton").
//
// Written by hand from the two tables, not tuned to either search. Foods the
// tables don't hold (oats, whey, a Big Mac) are left out: that is a question of
// data, which neither search can answer.

export type Kind = 'dish' | 'ingredient' | 'indian name' | 'typo' | 'alias';

export interface Lookup {
  query: string;
  answers: string[];
  kind: Kind;
}

// [query, answers separated by spaces]
const DISH: [string, string][] = [
  ['whole wheat roti', 'd:roti'], ['phulka roti', 'd:roti'], ['paratha', 'd:paratha'],
  ['plain paratha', 'd:paratha'], ['aloo ka paratha', 'd:aloo-paratha'],
  ['potato stuffed paratha', 'd:aloo-paratha'], ['naan', 'd:naan d:butter-naan'],
  ['garlic naan', 'd:naan d:butter-naan'], ['steamed basmati rice', 'd:rice i:A015'],
  ['boiled rice', 'd:rice i:A015'], ['cooked white rice', 'd:rice i:A015'],
  ['white rice cooked', 'd:rice i:A015'], ['cumin rice', 'd:jeera-rice'],
  ['jeera rice', 'd:jeera-rice'], ['vegetable biryani', 'd:veg-biryani'],
  ['veg biryani', 'd:veg-biryani'], ['hyderabadi chicken biryani', 'd:chicken-biryani'],
  ['chicken biryani', 'd:chicken-biryani'], ['goat biryani', 'd:mutton-biryani'],
  ['mutton biryani', 'd:mutton-biryani'], ['moong dal khichdi', 'd:khichdi'],
  ['khichdi', 'd:khichdi'], ['tadka dal', 'd:dal-tadka'], ['dal fry', 'd:dal-tadka'],
  ['dal tadka', 'd:dal-tadka'], ['maa ki dal', 'd:dal-makhani'], ['dal makhani', 'd:dal-makhani'],
  ['kidney bean curry', 'd:rajma'], ['rajma curry', 'd:rajma'],
  ['chickpea curry', 'd:chole d:chana-masala'], ['chana masala', 'd:chole d:chana-masala'],
  ['chole', 'd:chole d:chana-masala'], ['black chana curry', 'd:kala-chana'],
  ['sambhar', 'd:sambar'], ['sambar', 'd:sambar'], ['tomato rasam', 'd:rasam'],
  ['butter paneer', 'd:paneer-butter-masala'], ['paneer butter masala', 'd:paneer-butter-masala'],
  ['spinach paneer', 'd:palak-paneer'], ['palak paneer', 'd:palak-paneer'],
  ['grilled paneer tikka', 'd:paneer-tikka'], ['paneer tikka', 'd:paneer-tikka'],
  ['raw paneer', 'd:paneer-raw'], ['fresh paneer', 'd:paneer-raw'],
  ['paneer cubes', 'd:paneer-raw'], ['paneer', 'd:paneer-raw'],
  ['mix veg', 'd:mixed-veg'], ['mixed vegetable curry', 'd:mixed-veg'],
  ['bhindi masala', 'd:bhindi d:bhindi-fry'], ['okra stir fry', 'd:bhindi-fry d:bhindi'],
  ['potato cauliflower curry', 'd:aloo-gobi'], ['aloo gobi', 'd:aloo-gobi'], ['idly', 'd:idli'],
  ['idli', 'd:idli'], ['dosa', 'd:dosa d:masala-dosa'], ['plain dosa', 'd:dosa'],
  ['masala dosa', 'd:masala-dosa'], ['upma', 'd:upma d:rava-upma'],
  ['kanda poha', 'd:poha d:veg-poha'], ['medu vada', 'd:vada'], ['chicken gravy', 'd:chicken-curry'],
  ['chicken curry', 'd:chicken-curry'], ['chicken tikka', 'd:chicken-tikka'],
  ['butter chicken', 'd:butter-chicken'], ['anda curry', 'd:egg-curry'], ['egg curry', 'd:egg-curry'],
  ['hard boiled egg', 'd:boiled-egg i:M004'], ['boiled eggs', 'd:boiled-egg i:M004'],
  ['boiled egg', 'd:boiled-egg i:M004'], ['fish curry', 'd:fish-curry'],
  ['plain curd', 'd:dahi'], ['homemade curd', 'd:dahi'], ['plain yogurt', 'd:dahi'],
  ['cucumber raita', 'd:raita'], ['boondi raita', 'd:raita'], ['aloo samosa', 'd:samosa'],
  ['onion pakora', 'd:pakora'], ['pakoda', 'd:pakora'], ['milk tea', 'd:chai'],
  ['cutting chai', 'd:chai'], ['masala chai', 'd:chai'], ['sweet lassi', 'd:lassi'],
  ['lassi', 'd:lassi'], ['gulab jamun', 'd:gulab-jamun'], ['methi thepla', 'd:thepla'],
  ['dal paratha', 'd:dal-paratha'], ['paneer paratha', 'd:paneer-paratha'],
  ['radish paratha', 'd:mooli-paratha'], ['mooli paratha', 'd:mooli-paratha'],
  ['cauliflower paratha', 'd:gobi-paratha'], ['gobi paratha', 'd:gobi-paratha'],
  ['curd rice', 'd:curd-rice'], ['lemon rice', 'd:lemon-rice'], ['puliogare', 'd:tamarind-rice'],
  ['tamarind rice', 'd:tamarind-rice'], ['vegetable pulao', 'd:veg-pulao'],
  ['veg pulao', 'd:veg-pulao'], ['mushroom pulao', 'd:mushroom-pulao'],
  ['vegetable fried rice', 'd:veg-fried-rice'], ['veg fried rice', 'd:veg-fried-rice'],
  ['black eyed peas curry', 'd:lobia'], ['lobia', 'd:lobia'], ['brinjal bharta', 'd:baingan-bharta'],
  ['baingan bharta', 'd:baingan-bharta'], ['aloo methi', 'd:aloo-methi'],
  ['bhindi fry', 'd:bhindi-fry'], ['stuffed okra', 'd:bharwa-bhindi'],
  ['bharwa bhindi', 'd:bharwa-bhindi'], ['gobi sabzi', 'd:gobi-coconut'],
  ['paneer kathi roll', 'd:paneer-kathi-roll'], ['soya chunks curry', 'd:soya-curry'],
  ['chicken sandwich', 'd:chicken-sandwich'], ['egg omelette', 'd:omelette i:M007'],
  ['masala omelette', 'd:omelette i:M007'], ['omelette', 'd:omelette i:M007'],
  ['scrambled eggs', 'd:egg-bhurji'], ['egg bhurji', 'd:egg-bhurji'], ['fish tikka', 'd:fish-tikka'],
  ['palak mutton', 'd:palak-mutton'], ['rava upma', 'd:rava-upma'],
  ['vermicelli upma', 'd:vermicelli-upma'], ['rice upma', 'd:rice-upma'],
  ['vegetable poha', 'd:veg-poha d:poha'], ['sprouts poha', 'd:sprouted-poha'],
  ['pav bhaji', 'd:pav-bhaji'], ['khaman dhokla', 'd:dhokla'], ['dhokla', 'd:dhokla'],
  ['moong dal chilla', 'd:moong-chila'], ['chilla', 'd:moong-chila'], ['shrikhand', 'd:shrikhand'],
  ['rice kheer', 'd:kheer'], ['kheer', 'd:kheer'], ['sooji ka halwa', 'd:suji-halwa'],
  ['suji halwa', 'd:suji-halwa'], ['gajar ka halwa', 'd:gajar-halwa'],
  ['besan ladoo', 'd:besan-ladoo'], ['coconut ladoo', 'd:coconut-ladoo'], ['poori', 'd:puri'],
  ['puri', 'd:puri'],
];

const goat = 'i:O001 i:O002 i:O003 i:O014 i:O015 i:O016';
const prawn = 'i:S008 i:S009 i:S010 i:Q007 i:Q008';
const brinjal = Array.from({ length: 22 }, (_, i) => `i:D0${10 + i}`).join(' ');
const chilli = 'i:G001 i:G002 i:G003 i:G004 i:G005 i:G006 i:G007 i:G008';
const mango = 'i:E036 i:E037 i:E038 i:E039 i:E040 i:E041 i:E042';
const grapes = 'i:E022 i:E023 i:E024 i:E025 i:E026 i:E027';
const banana = 'd:banana i:E009 i:E010 i:E011 i:E012';

const INGREDIENT: [string, string][] = [
  ['chicken breast', 'i:N003'], ['skinless chicken breast', 'i:N003'],
  ['boneless chicken breast', 'i:N003'], ['grilled chicken breast', 'i:N003'],
  ['raw chicken breast', 'i:N003'], ['chicken thigh', 'i:N002'], ['chicken thighs', 'i:N002'],
  ['chicken wings', 'i:N004'], ['chicken liver', 'i:N005'], ['chicken gizzard', 'i:N006'],
  ['turkey breast', 'i:N018'], ['mutton', goat], ['goat meat', 'i:O001 i:O002 i:O003'],
  ['lamb chops', 'i:O015 i:O002'], ['mutton leg', 'i:O003 i:O016'], ['goat liver', 'i:O008'],
  ['beef', 'i:O025 i:O026 i:O027'], ['pork chops', 'i:O049'], ['ham', 'i:O050'],
  ['salmon', 'i:P068'], ['tuna', 'i:P084 i:P085'], ['rohu fish', 'i:S006'],
  ['pomfret', 'i:P055 i:P056 i:P057'], ['white pomfret', 'i:P057'], ['mackerel', 'i:P034'],
  ['sardines', 'i:P071'], ['hilsa', 'i:P017'], ['tilapia', 'i:P083'], ['basa fish', 'i:S005'],
  ['prawns', prawn], ['shrimp', prawn], ['crab', 'i:S007 i:Q002 i:Q005'],
  ['squid', 'i:R004 i:R005 i:R006 i:R007'], ['whole egg', 'i:M001 i:M004 d:boiled-egg'],
  ['raw egg', 'i:M001'], ['egg white', 'i:M002 i:M005'], ['egg whites', 'i:M002 i:M005'],
  ['boiled egg white', 'i:M005 i:M002'], ['egg yolk', 'i:M003 i:M006'],
  ['whole milk', 'i:L002 i:L001'], ['cow milk', 'i:L002'], ['buffalo milk', 'i:L001'],
  ['milk', 'i:L002 i:L001'], ['quinoa', 'i:A009'], ['cooked quinoa', 'i:A009'],
  ['pearl millet', 'i:A003'], ['sorghum', 'i:A005'], ['finger millet', 'i:A010'],
  ['barley', 'i:A004'], ['sweet corn', 'i:A008'], ['corn kernels', 'i:A006 i:A007 i:A008'],
  ['whole wheat flour', 'i:A019'], ['all purpose flour', 'i:A018'], ['refined flour', 'i:A018'],
  ['semolina', 'i:A022'], ['broken wheat', 'i:A021'], ['bulgur wheat', 'i:A021'],
  ['vermicelli', 'i:A023 i:A024'], ['rice flakes', 'i:A011'], ['flattened rice', 'i:A011 d:poha'],
  ['puffed rice', 'i:A012'], ['parboiled rice', 'i:A014'], ['brown rice', 'i:A013'],
  ['cooked brown rice', 'i:A013'], ['chickpeas', 'i:B002 d:chole d:chana-masala'],
  ['boiled chickpeas', 'i:B002 d:chole d:chana-masala'], ['moong sprouts', 'i:B011'],
  ['whole green gram', 'i:B011'], ['horse gram', 'i:B012'], ['red kidney beans', 'i:B020 d:rajma'],
  ['soybean', 'i:B024 i:B025'], ['red lentils', 'i:B013'], ['dry peas', 'i:B017'],
  ['green peas', 'i:D061'], ['frozen peas', 'i:D061'], ['spinach', 'i:C033'],
  ['fenugreek leaves', 'i:C020'], ['cabbage', 'i:C015'], ['lettuce', 'i:C025'],
  ['cauliflower', 'i:D036'], ['green capsicum', 'i:D033'], ['red bell pepper', 'i:D034'],
  ['bell pepper', 'i:D033 i:D034 i:D035'], ['cucumber', 'i:D043 i:D044'],
  ['tomato', 'i:D075 i:D076'], ['tomatoes', 'i:D075 i:D076'], ['onion', 'i:G017 i:G018'],
  ['onions', 'i:G017 i:G018'], ['garlic', 'i:G011 i:G012'], ['ginger', 'i:G014'],
  ['green chilli', chilli], ['coriander leaves', 'i:G009'], ['cilantro', 'i:G009'],
  ['mint leaves', 'i:G016'], ['curry leaves', 'i:G010'], ['carrot', 'i:F002 i:F003'],
  ['carrots', 'i:F002 i:F003'], ['beetroot', 'i:F001'], ['potato', 'i:F006 i:F007 i:F008'],
  ['boiled potato', 'i:F006 i:F007 i:F008'], ['sweet potato', 'i:F013 i:F014'],
  ['radish', 'i:F009 i:F010 i:F011 i:F012'], ['bottle gourd', 'i:D007 i:D008 i:D009'],
  ['bitter gourd', 'i:D004 i:D005 i:D006'], ['ridge gourd', 'i:D068 i:D069'],
  ['brinjal', brinjal], ['eggplant', `${brinjal} d:baingan-bharta`], ['ladies finger', 'i:D056'],
  ['okra', 'i:D056 d:bhindi'], ['french beans', 'i:D049 i:D050'],
  ['green beans', 'i:D049 i:D050'], ['cluster beans', 'i:D039'], ['drumstick', 'i:D046'],
  ['button mushrooms', 'i:J001'], ['mushroom', 'i:J001 i:J002 i:J003'], ['baby corn', 'i:D042'],
  ['zucchini', 'i:D077 i:D078'], ['pumpkin', 'i:D065 i:D066'], ['raw banana', 'i:D063'],
  ['raw mango', 'i:D057'], ['celery', 'i:D037'], ['apple', 'i:E001 i:E002 i:E003 i:E004'],
  ['green apple', 'i:E002'], ['mango', mango], ['ripe mango', mango], ['papaya', 'i:E049'],
  ['guava', 'i:E028 i:E029'], ['orange', 'i:E047'], ['pomegranate', 'i:E055'],
  ['watermelon', 'i:E065 i:E066'], ['muskmelon', 'i:E045 i:E046'], ['pineapple', 'i:E053'],
  ['grapes', grapes], ['black grapes', 'i:E022 i:E025 i:E027'], ['strawberries', 'i:E063'],
  ['pear', 'i:E051'], ['peach', 'i:E050'], ['plum', 'i:E054'], ['lychee', 'i:E035'],
  ['sapota', 'i:E060'], ['custard apple', 'i:E016'], ['dates', 'i:E017 i:E018 i:E019'],
  ['raisins', 'i:E057 i:E058'], ['dried apricots', 'i:E005'], ['figs', 'i:E020'],
  ['avocado', 'i:E007'], ['coconut water', 'i:K002'], ['tender coconut water', 'i:K002'],
  ['lemon juice', 'i:E033'], ['sugarcane juice', 'i:I002'], ['ripe banana', banana],
  ['almonds', 'i:H001'], ['cashews', 'i:H005'], ['walnuts', 'i:H021'], ['pistachios', 'i:H018'],
  ['peanuts', 'i:H012'], ['groundnuts', 'i:H012'], ['flax seeds', 'i:H014'],
  ['flaxseed', 'i:H014'], ['sunflower seeds', 'i:H020'], ['sesame seeds', 'i:H009 i:H010 i:H011'],
  ['desiccated coconut', 'i:H006'], ['fresh coconut', 'i:H007'], ['pine nuts', 'i:H017'],
  ['turmeric', 'i:G033'], ['cumin seeds', 'i:G025'], ['black pepper', 'i:G031'],
  ['jaggery', 'i:I001'],
];

const INDIAN_NAME: [string, string][] = [
  ['toor dal', 'i:B021 d:dal-tadka'], ['arhar dal', 'i:B021 d:dal-tadka'],
  ['masoor dal', 'i:B013'], ['chana dal', 'i:B001'], ['urad dal', 'i:B003'],
  ['moong dal', 'd:moong-dal i:B010'], ['yellow moong dal', 'd:moong-dal i:B010'],
  ['kala chana', 'd:kala-chana i:B002'], ['rajma', 'd:rajma i:B020'],
  ['whole moong', 'i:B011'], ['green moong', 'i:B011'], ['kulthi', 'i:B012'],
  ['black urad', 'i:B004'], ['matar', 'i:D061'], ['palak', 'i:C033'], ['methi', 'i:C020'],
  ['gobi', 'i:D036'], ['kheera', 'i:D043 i:D044'], ['tamatar', 'i:D075 i:D076'],
  ['pyaz', 'i:G017 i:G018'], ['adrak', 'i:G014'], ['lehsun', 'i:G011 i:G012'],
  ['hari mirch', chilli], ['dhaniya', 'i:G009'], ['pudina', 'i:G016'], ['gajar', 'i:F002 i:F003'],
  ['aloo', 'i:F006 i:F007 i:F008'], ['shakarkandi', 'i:F013 i:F014'],
  ['mooli', 'i:F009 i:F010 i:F011 i:F012'], ['lauki', 'i:D007 i:D008 i:D009'],
  ['karela', 'i:D004 i:D005 i:D006'], ['tinda', 'i:D073'], ['baingan', brinjal],
  ['bhindi', 'i:D056 d:bhindi'], ['bajra', 'i:A003'], ['jowar', 'i:A005'], ['ragi', 'i:A010'],
  ['makka', 'i:A006 i:A007 i:A008'], ['atta', 'i:A019'], ['maida', 'i:A018'],
  ['sooji', 'i:A022'], ['dalia', 'i:A021 d:suji-porridge'], ['murmura', 'i:A012'],
  ['sella rice', 'i:A014'], ['chawal', 'd:rice i:A015'], ['khoya', 'i:L004'], ['mawa', 'i:L004'],
  ['doodh', 'i:L002 i:L001'], ['anda', 'd:boiled-egg i:M001 i:M004'], ['aam', mango],
  ['kela', banana], ['seb', 'i:E001 i:E002 i:E003 i:E004'], ['papita', 'i:E049'],
  ['amrood', 'i:E028 i:E029'], ['anar', 'i:E055'], ['tarbooz', 'i:E065 i:E066'],
  ['angoor', grapes], ['chikoo', 'i:E060'], ['sitaphal', 'i:E016'],
  ['khajur', 'i:E017 i:E018 i:E019'], ['kishmish', 'i:E057 i:E058'], ['anjeer', 'i:E020'],
  ['amla', 'i:E021'], ['nariyal pani', 'i:K002'], ['badam', 'i:H001'], ['kaju', 'i:H005'],
  ['akhrot', 'i:H021'], ['pista', 'i:H018'], ['moongfali', 'i:H012'], ['alsi', 'i:H014'],
  ['til', 'i:H009 i:H010 i:H011'], ['haldi', 'i:G033'], ['jeera', 'i:G025'],
  ['kali mirch', 'i:G031'], ['gur', 'i:I001'], ['hing', 'i:G019'], ['rohu', 'i:S006'],
  ['jhinga', prawn], ['bangda', 'i:P034'], ['surmai', 'i:P087'], ['gosht', goat],
];

/** A small seeded random, so the typos are the same on every run. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

const NEAR: Record<string, string> = {
  a: 's', b: 'v', c: 'x', d: 's', e: 'r', f: 'd', g: 'h', h: 'j', i: 'o', j: 'h', k: 'l',
  l: 'k', m: 'n', n: 'm', o: 'i', p: 'o', q: 'w', r: 'e', s: 'a', t: 'r', u: 'y', v: 'b',
  w: 'e', x: 'z', y: 'u', z: 'x',
};

/** One slip of the thumb in one word of four letters or more. */
export function typo(query: string, rand: () => number): string | null {
  const words = query.split(' ');
  const long = words.map((w, i) => (w.length >= 4 ? i : -1)).filter((i) => i >= 0);
  if (!long.length) return null;
  const wi = long[Math.floor(rand() * long.length)];
  const w = words[wi];
  const at = 1 + Math.floor(rand() * (w.length - 2));
  const how = Math.floor(rand() * 4);
  let out = w;
  if (how === 0) out = w.slice(0, at) + w.slice(at + 1); // a letter dropped
  if (how === 1) out = w.slice(0, at) + w[at + 1] + w[at] + w.slice(at + 2); // two swapped
  if (how === 2) out = w.slice(0, at) + (NEAR[w[at]] ?? w[at]) + w.slice(at + 1); // a near key
  if (how === 3) out = w.slice(0, at) + w[at] + w.slice(at); // a letter doubled
  if (out === w) return null;
  words[wi] = out;
  return words.join(' ');
}

export function buildLookups(
  aliases: { id: string; aliases: string[] }[],
): Lookup[] {
  const out: Lookup[] = [];
  const add = (rows: [string, string][], kind: Kind) => {
    for (const [query, answers] of rows) out.push({ query, answers: answers.split(' '), kind });
  };
  add(DISH, 'dish');
  add(INGREDIENT, 'ingredient');
  add(INDIAN_NAME, 'indian name');

  // Every hand written lookup again with one typo.
  const rand = seeded(20261112);
  for (const l of [...out]) {
    const q = typo(l.query, rand);
    if (q) out.push({ query: q, answers: l.answers, kind: 'typo' });
  }

  // Every alias the tables already carry, pointing at its own row: no search
  // should lose these.
  const seen = new Set(out.map((l) => l.query));
  for (const row of aliases) {
    for (const a of row.aliases) {
      const q = a.toLowerCase();
      if (seen.has(q)) continue;
      seen.add(q);
      // An alias shared by several rows accepts any of them.
      const owners = aliases.filter((r) => r.aliases.some((x) => x.toLowerCase() === q));
      out.push({ query: q, answers: owners.map((r) => r.id), kind: 'alias' });
    }
  }
  return out;
}
