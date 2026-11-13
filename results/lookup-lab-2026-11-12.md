# Lookup lab, 2026-11-12

851 labelled lookups over the engine's own 614 rows (89 dishes, 525 IFCT foods). **Shortlist** is whether a right food is among the up to 6 the judge is shown; **first** is whether it is shown first.

| Lookups | How many | Shortlist today | Shortlist candidate | First today | First candidate |
| --- | ---: | ---: | ---: | ---: | ---: |
| **All** | 851 | 59% | 75% | 40% | 58% |
| Clean (no typo, no alias) | 388 | 71% | 79% | 50% | 63% |
| Dish | 139 | 90% | 94% | 78% | 78% |
| Ingredient | 168 | 76% | 88% | 42% | 69% |
| Indian name | 81 | 30% | 32% | 20% | 26% |
| Typo | 372 | 35% | 65% | 18% | 43% |
| Alias | 91 | 100% | 100% | 90% | 92% |

## Time per lookup

| Search | Median | 95th percentile |
| --- | ---: | ---: |
| Today (JavaScript over arrays in memory) | 70 µs | 252 µs |
| Candidate (Postgres in process, PGlite) | 1.7 ms | 2.9 ms |

## Missed today, found by the candidate (149)

* "sambhar" (dish): today nothing; candidate Sambar
* "paneer cubes" (dish): today Paneer Butter Masala, Palak Paneer, Paneer Tikka; candidate Paneer Paratha, Paneer, Palak Paneer
* "idly" (dish): today nothing; candidate Idli
* "plain curd" (dish): today Plain Paratha, Plain Naan, White Rice; candidate Plain Naan, White Rice, Curd / Dahi
* "plain yogurt" (dish): today Plain Paratha, Plain Naan, White Rice; candidate Plain Paratha, Curd / Dahi, White Rice
* "pakoda" (dish): today nothing; candidate Pakora, Pak Choi leaves
* "radish paratha" (dish): today Plain Paratha, Aloo Paratha, Dal Paratha; candidate Aloo Paratha, Dal Paratha, Plain Paratha
* "cauliflower paratha" (dish): today Plain Paratha, Aloo Paratha, Dal Paratha; candidate Gobi Paratha, Gobi Sabzi, Paneer Paratha
* "puliogare" (dish): today nothing; candidate Tamarind Rice
* "stuffed okra" (dish): today Bhindi Sabzi, Dal Paratha, Paneer Paratha; candidate Dal Paratha, Paneer Paratha, Bharwa Bhindi
* "masala omelette" (dish): today Chole / Chana Masala, Paneer Butter Masala, Masala Dosa; candidate Omelette, Paneer Butter Masala, Chole / Chana Masala
* "chicken wings" (ingredient): today Chicken Biryani, Chicken Curry, Chicken Tikka; candidate Chicken Curry, Chicken Tikka, Butter Chicken
* "goat meat" (ingredient): today Duck, meat, with skin, Emu, meat, skinless, Guinea fowl, meat, with skin; candidate Duck, meat, with skin, Emu, meat, skinless, Guinea fowl, meat, with skin
* "sardines" (ingredient): today nothing; candidate Sardine
* "broken wheat" (ingredient): today Wheat flour, refined, Wheat flour, atta, Wheat, whole; candidate Wheat flour, atta, Wheat, whole, Wheat flour, refined
* "chickpeas" (ingredient): today Kala Chana; candidate Chole / Chana Masala, Kala Chana, Chicken Tikka
* "boiled chickpeas" (ingredient): today Boiled Egg, Kala Chana, Rice, parboiled, milled; candidate Chole / Chana Masala, Kala Chana, Egg, poultry, whole, boiled
* "red lentils" (ingredient): today Rajmah, red, Red gram, dal, Red gram, whole; candidate Lentil dal, Lentil whole, yellowish, Red gram, dal
* "tomatoes" (ingredient): today nothing; candidate Rasam, Tomato, green, Tomato, ripe, hybrid
* "onions" (ingredient): today nothing; candidate Onion, stalk, Onion, big, Onion, small
* "carrots" (ingredient): today nothing; candidate Gajar Halwa, Carrot, orange, Carrot, red
* "beetroot" (ingredient): today nothing; candidate Beet root, Beet greens
* "watermelon" (ingredient): today nothing; candidate Water melon, dark green, Water melon, pale green, Water Chestnut
* "muskmelon" (ingredient): today nothing; candidate Musk melon, orange flesh, Musk melon, yellow flesh, Water melon, dark green
* "strawberries" (ingredient): today nothing; candidate Strawberry
* "figs" (ingredient): today nothing; candidate Fig, Bhindi Fry, Fish Tikka
* "almonds" (ingredient): today nothing; candidate Almond
* "cashews" (ingredient): today nothing; candidate Cashew nut
* "walnuts" (ingredient): today nothing; candidate Walnut
* "pistachios" (ingredient): today nothing; candidate Pistachio nuts
* "groundnuts" (ingredient): today nothing; candidate Ground nut, Grapes, seeded, round, green, Grapes, seedless, round, green
* "pine nuts" (ingredient): today Amaranth spined, leaves, green, Amaranth spined, leaves, red and green mix, Pineapple; candidate Pine seed, Pistachio nuts, Cashew nut
* "dalia" (indian name): today nothing; candidate Suji Porridge, Dal Tadka, Dal Makhani
* "khoya" (indian name): today nothing; candidate Knol-Khol, leaves, Knol - Khol, Khoa
* "papita" (indian name): today nothing; candidate Papaya, raw, Papaya, ripe, Sankata paarai
* "paraatha" (typo): today nothing; candidate Plain Paratha, Aloo Paratha, Dal Paratha
* "porato stuffed paratha" (typo): today Dal Paratha, Paneer Paratha, Plain Paratha; candidate Dal Paratha, Paneer Paratha, Aloo Paratha
* "vegetable biryni" (typo): today Vegetable Pulao, Vegetable Poha; candidate Vegetable Pulao, Vegetable Poha, Veg Biryani
* "goat biryaani" (typo): today Goat, shoulder, Goat, chops, Goat, legs; candidate Goat, brain, Veg Biryani, Goat, shoulder
* "khochdi" (typo): today nothing; candidate Dal Khichdi, Khoa
* "choke" (typo): today nothing; candidate Chole / Chana Masala, Chana Masala, Pak Choi leaves
* "black chama curry" (typo): today Lobia Curry, Chole / Chana Masala, Chicken Curry; candidate Lobia Curry, Kala Chana, Currants, black
* "sambhhar" (typo): today nothing; candidate Sambar
* "smbar" (typo): today nothing; candidate Sambar
* "feesh paneer" (typo): today Paneer Butter Masala, Palak Paneer, Paneer Tikka; candidate Paneer Butter Masala, Paneer Paratha, Palak Paneer
* "paneer cubse" (typo): today Paneer Butter Masala, Palak Paneer, Paneer Tikka; candidate Paneer Paratha, Paneer, Palak Paneer
* "paneeer" (typo): today nothing; candidate Paneer Butter Masala, Palak Paneer, Paneer Tikka
* "idy" (typo): today nothing; candidate Idli
* "iddli" (typo): today nothing; candidate Idli
* "dossa" (typo): today nothing; candidate Plain Dosa, Masala Dosa
* "buttter chicken" (typo): today Chicken Biryani, Chicken Curry, Chicken Tikka; candidate Chicken Biryani, Butter Chicken, Chicken Tikka
* "boied eggs" (typo): today Egg Curry, Z.Eggs, Cat fish; candidate Boiled Egg, Egg Bhurji, Z.Eggs, Cat fish
* "masala cjai" (typo): today Chole / Chana Masala, Paneer Butter Masala, Masala Dosa; candidate Chole / Chana Masala, Chana Masala, Masala Chai
* "lasai" (typo): today nothing; candidate Sweet Lassi
* "dal parata" (typo): today Dal Khichdi, Dal Tadka, Dal Makhani; candidate Dal Paratha, Red gram, dal, Dal Tadka
* "paneer paeatha" (typo): today Paneer Butter Masala, Palak Paneer, Paneer Tikka; candidate Paneer Paratha, Paneer Tikka Shaslik, Palak Paneer
* "tamarnd rice" (typo): today White Rice, Jeera Rice, Curd Rice; candidate Tamarind Rice, White Rice, Rice, raw, milled
* "lobai" (typo): today nothing; candidate Lobia Curry, Lobster, brown, Lobster, king size
* "egg omleette" (typo): today Egg Curry, Boiled Egg, Baingan Bharta; candidate Egg, poultry, omlet, Egg, duck, whole, omlet, Omelette
* "omekette" (typo): today nothing; candidate Omelette
* "scambled eggs" (typo): today Egg Curry, Z.Eggs, Cat fish; candidate Egg Bhurji, Boiled Egg, Egg, poultry, whole, raw
* "egg bhuurji" (typo): today Egg Curry, Boiled Egg, Baingan Bharta; candidate Egg Bhurji, Boiled Egg, Egg, poultry, whole, raw
* "rixe upma" (typo): today Upma, Rava Upma, Vermicelli Upma; candidate Rava Upma, Rice Upma, Upma
* "sprouts pohha" (typo): today Brussels sprouts; candidate Brussels sprouts, Sprouted Moong Poha
* "dhhokla" (typo): today nothing; candidate Dhokla
* "chillla" (typo): today nothing; candidate Moong Dal Chilla, Chillies, green-1, Chillies, green-2
* "shriikhand" (typo): today nothing; candidate Shrikhand
* "rice kher" (typo): today White Rice, Jeera Rice, Curd Rice; candidate Rice Kheer, Veg Fried Rice, Tamarind Rice
* "sioji ka halwa" (typo): today Roti / Chapati, Dal Tadka, Paneer Tikka; candidate Suji Halwa, Gajar Halwa, Mooli Paratha
* "gaar ka halwa" (typo): today Roti / Chapati, Dal Tadka, Paneer Tikka; candidate Gajar Halwa, Suji Halwa, Mooli Paratha
* "puir" (typo): today nothing; candidate Puri, Tamarind Rice, Vegetable Pulao
* "raw chcken breast" (typo): today Paneer, Rice, raw, brown, Rice, raw, milled; candidate Country hen, breast, with skin, Chicken, poultry, breast, skinless, Rice, raw, brown
* "chciken thighs" (typo): today nothing; candidate Country hen, thigh, with skin, Chicken, poultry, thigh, skinless, Turkey, thigh, with skin
* "chicken livre" (typo): today Chicken Biryani, Chicken Curry, Chicken Tikka; candidate Chicken Curry, Chicken Tikka, Butter Chicken
* "chicken gzizard" (typo): today Chicken Biryani, Chicken Curry, Chicken Tikka; candidate Chicken Curry, Chicken Tikka, Chicken Biryani
* "beeef" (typo): today nothing; candidate Beef, kidneys, Beef, tripe, Beef, spleen
* "salmn" (typo): today nothing; candidate Salmon
* "white pomret" (typo): today White Rice, Rice, raw, milled, Cowpea, white; candidate Rice, raw, milled, Cowpea, white, Field bean, white
* "maclerel" (typo): today nothing; candidate Mackerel
* "saedines" (typo): today nothing; candidate Sardine
* "tilapiia" (typo): today nothing; candidate Tilapia
* "prrawns" (typo): today nothing; candidate Tiger prawns, brown, Tiger Prawns, orange, Prawns, big
* "crrab" (typo): today nothing; candidate Crab, sea, Mud crab, Crab
* "miilk" (typo): today nothing; candidate Milk, whole, Buffalo, Milk, whole, Cow, Milk fish
* "barkey" (typo): today nothing; candidate Turkey, breast, with skin, Barley, Turkey, leg, with skin
* "semoilna" (typo): today nothing; candidate Wheat, semolina
* "buulgur wheat" (typo): today Wheat flour, refined, Wheat flour, atta, Wheat, whole; candidate Wheat flour, atta, Wheat, whole, Wheat flour, refined
* "vericelli" (typo): today nothing; candidate Vermicelli Upma, Wheat, vermicelli, Wheat, vermicelli, roasted
* "parbiled rice" (typo): today White Rice, Jeera Rice, Curd Rice; candidate White Rice, Rice, parboiled, milled, Rice, raw, milled
* "chickpeeas" (typo): today nothing; candidate Kala Chana, Chole / Chana Masala, Chicken Tikka
* "soubean" (typo): today nothing; candidate Bean scarlet, tender, Soybean, brown, Soybean, white
* "sponach" (typo): today nothing; candidate Spinach
* "fenugrek leaves" (typo): today Agathi leaves, Amaranth leaves, green, Amaranth leaves, red; candidate Amaranth leaves, green, Amaranth spined, leaves, green, Fenugreek leaves
* "cabbahe" (typo): today nothing; candidate Cabbage, Chinese, Cabbage, collard greens, Cabbage, green
* "letutce" (typo): today nothing; candidate Lettuce
* "cayliflower" (typo): today nothing; candidate Gobi Sabzi, Cauliflower leaves, Cauliflower
* "cucumer" (typo): today nothing; candidate Cucumber, green, elongate, Cucumber, green, short, Cucumber, orange, round
* "tomsto" (typo): today nothing; candidate Rasam, Tomato, green, Tomato, ripe, hybrid
* "tomatoees" (typo): today nothing; candidate Rasam, Tomato, green, Tomato, ripe, hybrid
* "garlci" (typo): today nothing; candidate Garlic, big clove, Garlic, small clove, Garlic, single clove, Kashmir
* "gingre" (typo): today nothing; candidate Ginger, fresh, Mango ginger, Gingelly seeds, black
* "careot" (typo): today nothing; candidate Gajar Halwa, Carrot, orange, Carrot, red
* "caarrots" (typo): today nothing; candidate Gajar Halwa, Carrot, orange, Carrot, red
* "beteroot" (typo): today nothing; candidate Betel leaves, big, Betel leaves, small, Beet root
* "pottao" (typo): today nothing; candidate Aloo Paratha, Potato, brown skin, big, Potato, brown skin, small
* "swete potato" (typo): today Aloo Paratha, Potato, brown skin, big, Potato, brown skin, small; candidate Aloo Paratha, Sweet potato, brown skin, Potato, brown skin, big
* "radiah" (typo): today nothing; candidate Radish leaves, Radish, elongate, red skin, Radish, elongate, white skin
* "rideg gourd" (typo): today Ash gourd, Bitter gourd, jagged, teeth ridges, elongate, Bitter gourd, jagged, teeth ridges, short; candidate Bitter gourd, jagged, smooth ridges, elongate, Ridge gourd, Bottle gourd, round, pale green
* "brinhal" (typo): today nothing; candidate Brinjal-1, Brinjal-2, Brinjal-3
* "frencch beans" (typo): today Rajma, Broad beans, Cluster beans; candidate Rajma, Cluster beans, French beans, country
* "drrumstick" (typo): today nothing; candidate Drumstick leaves, Drumstick
* "butotn mushrooms" (typo): today nothing; candidate Button mushroom, fresh, Mushroom Pulao, Chicken mushroom, fresh
* "mushorom" (typo): today nothing; candidate Mushroom Pulao, Button mushroom, fresh, Chicken mushroom, fresh
* "zucchimi" (typo): today nothing; candidate Zucchini, green, Zucchini, yellow
* "pummpkin" (typo): today nothing; candidate Pumpkin leaves, tender, Pumpkin, green, cylindrical, Pumpkin, orange, round
* "raw manho" (typo): today Paneer, Rice, raw, brown, Rice, raw, milled; candidate Rice, raw, milled, Jack fruit, raw, Mango, green, raw
* "celry" (typo): today nothing; candidate Celery stalk
* "appple" (typo): today nothing; candidate Apple, small, Kashmir, Apple, green, Apple, small
* "papyaa" (typo): today nothing; candidate Papaya, raw, Papaya, ripe
* "guaava" (typo): today nothing; candidate Guava, white flesh, Guava, pink flesh
* "pomegeanate" (typo): today nothing; candidate Pomegranate, maroon seeds
* "watremelon" (typo): today nothing; candidate Water melon, dark green, Water melon, pale green
* "msukmelon" (typo): today nothing; candidate Musk melon, orange flesh, Musk melon, yellow flesh, Water melon, dark green
* "pineappe" (typo): today nothing; candidate Pineapple, Pine seed
* "gapes" (typo): today nothing; candidate Grapes, seeded, round, black, Grapes, seeded, round, green, Grapes, seeded, round, red
* "strawbeerries" (typo): today nothing; candidate Strawberry
* "pllum" (typo): today nothing; candidate Plum
* "sappota" (typo): today nothing; candidate Sapota
* "abocado" (typo): today nothing; candidate Avocado fruit
* "cocconut water" (typo): today Water melon, dark green, Water melon, pale green, Water Chestnut; candidate Coconut Water, Water Chestnut, Water melon, dark green
* "tender cocoonut water" (typo): today Maize, tender, local, Maize, tender, sweet, Pumpkin leaves, tender; candidate Coconut Water, Water Chestnut, Maize, tender, local
* "almodns" (typo): today nothing; candidate Almond
* "pistchios" (typo): today nothing; candidate Pistachio nuts
* "groundnyts" (typo): today nothing; candidate Ground nut, Grapes, seeded, round, green, Grapes, seedless, round, green
* "fresh cocont" (typo): today Peas, fresh, Red gram, tender, fresh, Ginger, fresh; candidate Red gram, tender, fresh, Coconut, kernel, fresh, Ginger, fresh
* "turmric" (typo): today nothing; candidate Turmeric powder
* "jaggey" (typo): today nothing; candidate Bitter gourd, jagged, teeth ridges, elongate, Bitter gourd, jagged, teeth ridges, short, Bitter gourd, jagged, smooth ridges, elongate
* "masior dal" (typo): today Dal Khichdi, Dal Tadka, Dal Makhani; candidate Red gram, dal, Lentil dal, Green gram, dal
* "rajjma" (typo): today nothing; candidate Rajma, Rajmah, brown, Rajmah, black
* "tinsa" (typo): today nothing; candidate Tinda, tender
* "bhndi" (typo): today nothing; candidate Bhindi Sabzi, Bhindi Fry, Bharwa Bhindi
* "bajar" (typo): today nothing; candidate Gajar Halwa, Bajra
* "atat" (typo): today nothing; candidate Wheat flour, atta
* "murura" (typo): today nothing; candidate Mural, Rice puffed, Butter Chicken
* "sekla rice" (typo): today White Rice, Jeera Rice, Curd Rice; candidate Rice, parboiled, milled, Veg Fried Rice, Tamarind Rice
* "chhawal" (typo): today nothing; candidate White Rice, Curd Rice, Rice Kheer
* "ansa" (typo): today nothing; candidate Boiled Egg, Egg Bhurji, Amaranth leaves, red and green mix
* "kella" (typo): today nothing; candidate Banana, Rice, parboiled, milled, Basella leaves
* "papta" (typo): today nothing; candidate Papaya, raw, Papaya, ripe, Sankata paarai

## Found today, missed by the candidate (12)

* "whole wheat roti" (dish): today Roti / Chapati, Wheat, whole, Wheat flour, refined; candidate Wheat, whole, Wheat, vermicelli, roasted, Bengal gram, whole
* "cumin rice" (dish): today White Rice, Jeera Rice, Curd Rice; candidate White Rice, Rice, raw, milled, Lemon Rice
* "spinach paneer" (dish): today Paneer Butter Masala, Palak Paneer, Paneer Tikka; candidate Paneer Paratha, Spinach, Paneer Tikka Shaslik
* "raw paneer" (dish): today Paneer, Paneer Butter Masala, Palak Paneer; candidate Paneer Kathi Roll, Paneer Tikka Shaslik, Paneer Paratha
* "brinjal bharta" (dish): today Baingan Bharta, Brinjal-1, Brinjal-2; candidate Brinjal-1, Brinjal-2, Brinjal-3
* "green moong" (indian name): today Moong Dal, Sprouted Moong Poha, Moong Dal Chilla; candidate Green gram, dal, Amaranth leaves, red and green mix, Amaranth leaves, green
* "cumn rice" (typo): today White Rice, Jeera Rice, Curd Rice; candidate White Rice, Rice, raw, milled, Lemon Rice
* "spinch paneer" (typo): today Paneer Butter Masala, Palak Paneer, Paneer Tikka; candidate Paneer Tikka Shaslik, Paneer Paratha, Paneer Kathi Roll
* "raw pameer" (typo): today Paneer, Rice, raw, brown, Rice, raw, milled; candidate Papaya, raw, Rice, raw, brown, Rice, raw, milled
* "egg curyr" (typo): today Egg Curry, Boiled Egg, Baingan Bharta; candidate Egg, poultry, whole, raw, Egg, poultry, white, raw, Egg, poultry, yolk, raw
* "fish cury" (typo): today Fish Curry, Fish Tikka, Ari fish; candidate Fish Tikka, Ari fish, Cat fish
* "pufffed rice" (typo): today White Rice, Jeera Rice, Curd Rice; candidate White Rice, Tamarind Rice, Rice, raw, milled

## Missed by both (203)

* "fresh paneer" (dish): today Paneer Butter Masala, Palak Paneer, Paneer Tikka; candidate Paneer Tikka Shaslik, Paneer Paratha, Ginger, fresh
* "potato cauliflower curry" (dish): today Aloo Paratha, Chole / Chana Masala, Chicken Curry; candidate Gobi Sabzi, Cauliflower leaves, Cauliflower
* "poori" (dish): today nothing; candidate Banana, ripe, poovam
* "mutton" (ingredient): today Mutton Biryani, Palak Mutton; candidate Mutton Biryani, Palak Mutton, Button mushroom, fresh
* "rohu fish" (ingredient): today Fish Curry, Fish Tikka, Ari fish; candidate Fish Tikka, Ari fish, Cat fish
* "basa fish" (ingredient): today Fish Curry, Fish Tikka, Ari fish; candidate Fish Tikka, Ari fish, Cat fish
* "shrimp" (ingredient): today nothing; candidate Shrikhand
* "pearl millet" (ingredient): today nothing; candidate Rice, parboiled, milled
* "sorghum" (ingredient): today nothing; candidate nothing
* "finger millet" (ingredient): today Bhindi Fry, Ladies finger; candidate Bhindi Fry, Ladies finger
* "corn kernels" (ingredient): today Corn, baby; candidate Coconut, kernel, dry, Coconut, kernel, fresh, Corn, baby
* "moong sprouts" (ingredient): today Moong Dal, Sprouted Moong Poha, Moong Dal Chilla; candidate Sprouted Moong Poha, Moong Dal, Brussels sprouts
* "green peas" (ingredient): today Kala Chana, Lobia Curry, Green gram, dal; candidate Green gram, dal, Green gram, whole, Amaranth leaves, green
* "red bell pepper" (ingredient): today Rajmah, red, Red gram, dal, Red gram, whole; candidate Pepper, black, Red snapper, Red snapper, small
* "bell pepper" (ingredient): today Pepper, black; candidate Pepper, black
* "cilantro" (ingredient): today nothing; candidate nothing
* "green beans" (ingredient): today Rajma, Green gram, dal, Green gram, whole; candidate Green gram, dal, Green gram, whole, Amaranth leaves, green
* "raw banana" (ingredient): today Paneer, Banana, Rice, raw, brown; candidate Banana, Banana, ripe, montham, Rice, raw, brown
* "lychee" (ingredient): today nothing; candidate nothing
* "peanuts" (ingredient): today nothing; candidate Pear
* "flax seeds" (ingredient): today Pomegranate, maroon seeds, Coriander seeds, Cumin seeds; candidate Pomegranate, maroon seeds, Coriander seeds, Cumin seeds
* "flaxseed" (ingredient): today nothing; candidate nothing
* "sesame seeds" (ingredient): today Pomegranate, maroon seeds, Coriander seeds, Cumin seeds; candidate Pomegranate, maroon seeds, Coriander seeds, Cumin seeds
* "whole moong" (indian name): today Moong Dal, Sprouted Moong Poha, Moong Dal Chilla; candidate Moong Dal, Moong Dal Chilla, Wheat, whole
* "kulthi" (indian name): today nothing; candidate Kulam paarai
* "matar" (indian name): today nothing; candidate Jack fruit, seed, mature, Matha
* "palak" (indian name): today Palak Paneer, Palak Mutton; candidate Palak Mutton, Palak Paneer, Pali kora
* "methi" (indian name): today Thepla, Aloo Methi; candidate Thepla, Aloo Methi
* "gobi" (indian name): today Gobi Paratha, Gobi Sabzi, Aloo Gobi; candidate Gobi Paratha, Aloo Gobi, Gobi Sabzi
* "kheera" (indian name): today nothing; candidate Rice Kheer, Jeera Rice, Plain Pulao
* "tamatar" (indian name): today nothing; candidate Tamarind Rice, Tamarind leaves, tender, Manila tamarind
* "pyaz" (indian name): today nothing; candidate nothing
* "adrak" (indian name): today nothing; candidate nothing
* "lehsun" (indian name): today nothing; candidate nothing
* "hari mirch" (indian name): today nothing; candidate nothing
* "dhaniya" (indian name): today nothing; candidate nothing
* "pudina" (indian name): today nothing; candidate Rice Kheer
* "gajar" (indian name): today Gajar Halwa; candidate Gajar Halwa
* "aloo" (indian name): today Aloo Paratha, Aloo Gobi, Aloo Methi; candidate Aloo Paratha, Aloo Methi, Aloo Gobi
* "shakarkandi" (indian name): today nothing; candidate nothing
* "mooli" (indian name): today Mooli Paratha; candidate Mooli Paratha, Moong Dal, Sprouted Moong Poha
* "lauki" (indian name): today nothing; candidate nothing
* "karela" (indian name): today nothing; candidate Soya Chunk Curry, Gajar Halwa, Karonda fruit
* "baingan" (indian name): today Baingan Bharta; candidate Baingan Bharta, Mango, ripe, banganapalli
* "makka" (indian name): today nothing; candidate Dal Makhani, Paneer Butter Masala, Butter Chicken
* "maida" (indian name): today nothing; candidate Maize, dry, Maize, tender, local, Maize, tender, sweet
* "sooji" (indian name): today Suji Halwa; candidate Suji Halwa
* "mawa" (indian name): today nothing; candidate Dal Makhani, Chole / Chana Masala, Paneer Butter Masala
* "doodh" (indian name): today nothing; candidate nothing
* "aam" (indian name): today nothing; candidate nothing
* "seb" (indian name): today Gooseberry; candidate Vermicelli Upma, Amaranth seed, black, Amaranth seed, pale brown
* "amrood" (indian name): today nothing; candidate Wood Apple
* "anar" (indian name): today nothing; candidate Boiled Egg, Egg Bhurji, Amaranth leaves, red and green mix
* "tarbooz" (indian name): today nothing; candidate nothing
* "angoor" (indian name): today nothing; candidate nothing
* "chikoo" (indian name): today nothing; candidate Chicken Biryani, Chole / Chana Masala, Chicken Curry
* "sitaphal" (indian name): today nothing; candidate nothing
* "khajur" (indian name): today nothing; candidate Dhokla
* "kishmish" (indian name): today nothing; candidate nothing
* "anjeer" (indian name): today nothing; candidate nothing
* "amla" (indian name): today nothing; candidate Amaranth seed, black, Amaranth seed, pale brown, Amaranth leaves, green
* "nariyal pani" (indian name): today Coconut Ladoo; candidate Coconut Ladoo
* "badam" (indian name): today nothing; candidate Curd Rice
* "kaju" (indian name): today nothing; candidate Mooli Paratha, Kala Chana, Paneer Kathi Roll
* "akhrot" (indian name): today nothing; candidate nothing
* "moongfali" (indian name): today nothing; candidate Moong Dal, Sprouted Moong Poha, Moong Dal Chilla
* "alsi" (indian name): today nothing; candidate Aloo Paratha, Aloo Gobi, Aloo Methi
* "til" (indian name): today Tilapia, Lentil dal, Lentil whole, brown; candidate Tilapia, Chicken Tikka, Paneer Tikka Shaslik
* "haldi" (indian name): today nothing; candidate Suji Halwa, Gajar Halwa
* "jeera" (indian name): today Jeera Rice, Plain Pulao; candidate Jeera Rice, Plain Pulao
* "kali mirch" (indian name): today nothing; candidate nothing
* "gur" (indian name): today Curd / Dahi, Shrikhand, Wheat, bulgur; candidate Gulab Jamun, Wheat, bulgur, Guava, white flesh
* "hing" (indian name): today nothing; candidate Rice Kheer, Mango, ripe, himsagar, Chicken, poultry, wing, skinless
* "jhinga" (indian name): today nothing; candidate nothing
* "bangda" (indian name): today nothing; candidate Mango, ripe, banganapalli, Banana, Banana, ripe, montham
* "surmai" (indian name): today nothing; candidate Samai
* "gosht" (indian name): today Palak Mutton; candidate Palak Mutton
* "garlic naaan" (typo): today Garlic, big clove, Garlic, small clove, Garlic, single clove, Kashmir; candidate Garlic, big clove, Garlic, small clove, Garlic, single clove, Kashmir
* "boiled roce" (typo): today Boiled Egg, Rice, parboiled, milled, Apricot, processed; candidate Boiled Egg, Egg, poultry, whole, boiled, Egg, poultry, white, boiled
* "bhndi masala" (typo): today Chole / Chana Masala, Paneer Butter Masala, Masala Dosa; candidate Chole / Chana Masala, Paneer Butter Masala, Chana Masala
* "potsto cauliflower curry" (typo): today Chole / Chana Masala, Chicken Curry, Egg Curry; candidate Gobi Sabzi, Cauliflower leaves, Cauliflower
* "umpa" (typo): today nothing; candidate nothing
* "kanda poa" (typo): today nothing; candidate nothing
* "cjicken gravy" (typo): today nothing; candidate nothing
* "homemade cud" (typo): today nothing; candidate nothing
* "plain yigurt" (typo): today Plain Paratha, Plain Naan, White Rice; candidate Plain Paratha, Plain Naan, White Rice
* "cucumber raiat" (typo): today Cucumber, green, elongate, Cucumber, green, short, Cucumber, orange, round; candidate Cucumber, green, elongate, Cucumber, green, short, Cucumber, orange, round
* "paloda" (typo): today nothing; candidate Palak Paneer, Palak Mutton, Amaranth seed, pale brown
* "radish partha" (typo): today Radish leaves, Radish, elongate, red skin, Radish, elongate, white skin; candidate Radish leaves, Radish, elongate, red skin, Radish, elongate, white skin
* "cauliflower paatha" (typo): today Gobi Sabzi, Cauliflower leaves, Cauliflower; candidate Gobi Sabzi, Cauliflower leaves, Cauliflower
* "puliogaare" (typo): today nothing; candidate nothing
* "brinjal bhara" (typo): today Brinjal-1, Brinjal-2, Brinjal-3; candidate Brinjal-1, Brinjal-2, Brinjal-3
* "khrer" (typo): today nothing; candidate nothing
* "pori" (typo): today nothing; candidate Pork, ham, Pork, lungs, Pork, heart
* "chicken wigs" (typo): today Chicken Biryani, Chicken Curry, Chicken Tikka; candidate Chicken Biryani, Chicken Curry, Chicken Tikka
* "gooat meat" (typo): today Duck, meat, with skin, Emu, meat, skinless, Guinea fowl, meat, with skin; candidate Duck, meat, with skin, Emu, meat, skinless, Guinea fowl, meat, with skin
* "lamb chhops" (typo): today nothing; candidate nothing
* "tua" (typo): today nothing; candidate Red gram, dal, Turmeric powder, Turkey, leg, with skin
* "rohhu fish" (typo): today Fish Curry, Fish Tikka, Ari fish; candidate Fish Tikka, Ari fish, Cat fish
* "pofmret" (typo): today nothing; candidate nothing
* "hisla" (typo): today nothing; candidate nothing
* "baa fish" (typo): today Fish Curry, Fish Tikka, Ari fish; candidate Fish Tikka, Ari fish, Cat fish
* "shrrimp" (typo): today nothing; candidate nothing
* "suid" (typo): today nothing; candidate Mixed Veg Sabzi, Rava Upma, Suji Porridge
* "qunioa" (typo): today nothing; candidate nothing
* "cooked quina" (typo): today Rice, raw, milled; candidate Rice, raw, milled
* "pearl milet" (typo): today nothing; candidate Pear
* "sorhhum" (typo): today nothing; candidate nothing
* "finger miklet" (typo): today Bhindi Fry, Ladies finger; candidate Bhindi Fry, Ladies finger
* "corn kenrels" (typo): today Corn, baby; candidate Corn, baby
* "broken whaet" (typo): today nothing; candidate nothing
* "flattened rce" (typo): today nothing; candidate nothing
* "boiled chickepas" (typo): today Boiled Egg, Rice, parboiled, milled, Egg, poultry, whole, boiled; candidate Boiled Egg, Egg, poultry, whole, boiled, Egg, poultry, white, boiled
* "mong sprouts" (typo): today Brussels sprouts; candidate Brussels sprouts, Sprouted Moong Poha
* "red lenntils" (typo): today Rajmah, red, Red gram, dal, Red gram, whole; candidate Red gram, dal, Red gram, whole, Amaranth leaves, red
* "green pras" (typo): today Green gram, dal, Green gram, whole, Amaranth leaves, green; candidate Green gram, whole, Amaranth leaves, green, Amaranth leaves, red and green mix
* "frozen pas" (typo): today nothing; candidate nothing
* "red bell peppper" (typo): today Rajmah, red, Red gram, dal, Red gram, whole; candidate Red snapper, Red snapper, small, Red gram, dal
* "bell peppper" (typo): today nothing; candidate Pepper, black
* "omion" (typo): today nothing; candidate nothing
* "onoins" (typo): today nothing; candidate nothing
* "green cholli" (typo): today Green gram, dal, Green gram, whole, Amaranth leaves, green; candidate Bottle gourd, elongate, pale green, Bottle gourd, round, pale green, Bottle gourd, elongate, dark green
* "cilsntro" (typo): today nothing; candidate nothing
* "mit leaves" (typo): today Agathi leaves, Amaranth leaves, green, Amaranth leaves, red; candidate Amaranth leaves, green, Amaranth leaves, red, Amaranth leaves, red and green mix
* "boiled ptato" (typo): today Boiled Egg, Rice, parboiled, milled, Egg, poultry, whole, boiled; candidate Boiled Egg, Egg, poultry, whole, boiled, Egg, poultry, white, boiled
* "olra" (typo): today nothing; candidate nothing
* "greeen beans" (typo): today Rajma, Broad beans, Cluster beans; candidate Rajma, Broad beans, Cluster beans
* "raw bnana" (typo): today Paneer, Rice, raw, brown, Rice, raw, milled; candidate Rice, raw, brown, Rice, raw, milled, Egg, country hen, whole, raw
* "mamgo" (typo): today nothing; candidate nothing
* "oarnge" (typo): today nothing; candidate nothing
* "black geapes" (typo): today Kala Chana, Lobia Curry, Amaranth seed, black; candidate Black gram, dal, Black gram, whole, Amaranth seed, black
* "par" (typo): today Plain Paratha, Aloo Paratha, Dal Paratha; candidate Parwar, Aloo Paratha, Rice, parboiled, milled
* "prach" (typo): today nothing; candidate Tiger Prawns, orange, Pranel, Tiger prawns, brown
* "lycehe" (typo): today nothing; candidate nothing
* "daets" (typo): today nothing; candidate nothing
* "raiisns" (typo): today nothing; candidate nothing
* "fihs" (typo): today nothing; candidate Fish Curry, Bhindi Fry, Fish Tikka
* "casehws" (typo): today nothing; candidate nothing
* "wslnuts" (typo): today nothing; candidate nothing
* "peanus" (typo): today nothing; candidate Lobia Curry, Peas, dry, Peas, fresh
* "flax seds" (typo): today nothing; candidate nothing
* "flsxseed" (typo): today nothing; candidate nothing
* "suflower seeds" (typo): today Pomegranate, maroon seeds, Coriander seeds, Cumin seeds; candidate Coriander seeds, Garden cress, seeds, Safflower seeds
* "sesae seeds" (typo): today Pomegranate, maroon seeds, Coriander seeds, Cumin seeds; candidate Cumin seeds, Fenugreek seeds, Poppy seeds
* "pne nuts" (typo): today Pistachio nuts; candidate Pistachio nuts, Cashew nut, Ground nut
* "black peper" (typo): today Kala Chana, Lobia Curry, Amaranth seed, black; candidate Lobia Curry, Black gram, dal, Amaranth seed, black
* "whoe moong" (typo): today Moong Dal, Sprouted Moong Poha, Moong Dal Chilla; candidate Moong Dal, Sprouted Moong Poha, Moong Dal Chilla
* "kulrhi" (typo): today nothing; candidate Kulam paarai
* "bllack urad" (typo): today Black gram, dal; candidate Black gram, dal
* "maatar" (typo): today nothing; candidate Maagaa
* "pslak" (typo): today nothing; candidate Palak Paneer
* "mehti" (typo): today nothing; candidate nothing
* "govi" (typo): today nothing; candidate Aloo Gobi, Gobi Paratha, Gobi Sabzi
* "kehera" (typo): today nothing; candidate nothing
* "tamtaar" (typo): today nothing; candidate nothing
* "puaz" (typo): today nothing; candidate Puri, Tamarind Rice, Vegetable Pulao
* "addrak" (typo): today nothing; candidate nothing
* "lehun" (typo): today nothing; candidate nothing
* "hari mrich" (typo): today nothing; candidate nothing
* "dhaniua" (typo): today nothing; candidate nothing
* "pudnia" (typo): today nothing; candidate Rice Kheer
* "gajra" (typo): today nothing; candidate Gajar Halwa, Bajra
* "alloo" (typo): today nothing; candidate Aloo Paratha, Aloo Gobi, Aloo Methi
* "shakkarkandi" (typo): today nothing; candidate nothing
* "moolli" (typo): today nothing; candidate Mooli Paratha, Moong Dal, Sprouted Moong Poha
* "laauki" (typo): today nothing; candidate nothing
* "kareka" (typo): today nothing; candidate Mooli Paratha, Karonda fruit, Karimeen
* "baigan" (typo): today nothing; candidate Baingan Bharta
* "jwoar" (typo): today nothing; candidate nothing
* "rahi" (typo): today nothing; candidate Rajma, Curd / Dahi, Raita
* "makkka" (typo): today nothing; candidate Dal Makhani, Paneer Butter Masala, Butter Chicken
* "maoda" (typo): today nothing; candidate nothing
* "sioji" (typo): today nothing; candidate nothing
* "dakia" (typo): today nothing; candidate nothing
* "khiya" (typo): today nothing; candidate Dal Khichdi
* "mswa" (typo): today nothing; candidate nothing
* "dooodh" (typo): today nothing; candidate nothing
* "ammrood" (typo): today nothing; candidate nothing
* "aanr" (typo): today nothing; candidate nothing
* "tarrbooz" (typo): today nothing; candidate nothing
* "angior" (typo): today nothing; candidate nothing
* "chiloo" (typo): today nothing; candidate Chillies, green-6, Chillies, green-7, Chillies, green - all varieties
* "sitpahal" (typo): today nothing; candidate nothing
* "khajr" (typo): today nothing; candidate Dhokla
* "kishmih" (typo): today nothing; candidate nothing
* "amjeer" (typo): today nothing; candidate nothing
* "ama" (typo): today Tamarind Rice, Dhokla, Amaranth seed, black; candidate Amaranth seed, black, Amaranth seed, pale brown, Amaranth leaves, green
* "nariyal pai" (typo): today Coconut Ladoo; candidate Coconut Ladoo
* "badm" (typo): today nothing; candidate Banana, Baingan Bharta, Bajra
* "kaaju" (typo): today nothing; candidate nothing
* "akjrot" (typo): today nothing; candidate nothing
* "pitsa" (typo): today nothing; candidate nothing
* "moongali" (typo): today nothing; candidate Moong Dal, Sprouted Moong Poha, Moong Dal Chilla
* "alssi" (typo): today nothing; candidate nothing
* "halldi" (typo): today nothing; candidate Suji Halwa, Gajar Halwa
* "jrera" (typo): today nothing; candidate nothing
* "kali mrich" (typo): today nothing; candidate nothing
* "hng" (typo): today nothing; candidate nothing
* "rhou" (typo): today nothing; candidate nothing
* "jhina" (typo): today nothing; candidate nothing
* "bsngda" (typo): today nothing; candidate nothing
* "surami" (typo): today nothing; candidate nothing
* "gossht" (typo): today nothing; candidate Palak Mutton
