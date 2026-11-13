# Lookup lab, 2026-11-14

858 labelled lookups over the engine's own 615 rows (90 dishes, 525 IFCT foods). **Shortlist** is whether a right food is among the up to 6 the judge is shown; **first** is whether it is shown first.

| Lookups | How many | Shortlist today | Shortlist candidate | First today | First candidate |
| --- | ---: | ---: | ---: | ---: | ---: |
| **All** | 858 | 78% | 75% | 70% | 58% |
| Clean (no typo, no alias) | 388 | 78% | 78% | 71% | 64% |
| Dish | 139 | 96% | 94% | 90% | 78% |
| Ingredient | 168 | 86% | 88% | 76% | 70% |
| Indian name | 81 | 32% | 32% | 28% | 27% |
| Typo | 372 | 72% | 65% | 62% | 43% |
| Alias | 98 | 100% | 100% | 98% | 92% |

## Time per lookup

| Search | Median | 95th percentile |
| --- | ---: | ---: |
| Today (JavaScript over arrays in memory) | 579 µs | 942 µs |
| Candidate (Postgres in process, PGlite) | 2.0 ms | 2.8 ms |

## Missed today, found by the candidate (22)

* "idly" (dish): today nothing; candidate Idli
* "radish paratha" (dish): today Plain Paratha, Aloo Paratha, Dal Paratha; candidate Aloo Paratha, Dal Paratha, Plain Paratha
* "cauliflower paratha" (dish): today Plain Paratha, Aloo Paratha, Dal Paratha; candidate Gobi Paratha, Gobi Sabzi, Paneer Paratha
* "puliogare" (dish): today nothing; candidate Tamarind Rice
* "beetroot" (ingredient): today nothing; candidate Beet root, Beet greens
* "watermelon" (ingredient): today nothing; candidate Water melon, dark green, Water melon, pale green, Water Chestnut
* "muskmelon" (ingredient): today nothing; candidate Musk melon, orange flesh, Musk melon, yellow flesh, Water melon, dark green
* "groundnuts" (ingredient): today nothing; candidate Ground nut, Grapes, seeded, round, green, Grapes, seedless, round, green
* "pine nuts" (ingredient): today Cashew nut, Ground nut, Pistachio nuts; candidate Pine seed, Pistachio nuts, Cashew nut
* "papita" (indian name): today nothing; candidate Papaya, raw, Papaya, ripe, Sankata paarai
* "sambhhar" (typo): today nothing; candidate Sambar
* "idy" (typo): today nothing; candidate Idli
* "rixe upma" (typo): today Upma, Rava Upma, Vermicelli Upma; candidate Rava Upma, Rice Upma, Upma
* "puir" (typo): today nothing; candidate Puri, Tamarind Rice, Vegetable Pulao
* "tomatoees" (typo): today nothing; candidate Rasam, Tomato, green, Tomato, ripe, hybrid
* "beteroot" (typo): today nothing; candidate Betel leaves, big, Betel leaves, small, Beet root
* "watremelon" (typo): today nothing; candidate Water melon, dark green, Water melon, pale green
* "msukmelon" (typo): today nothing; candidate Musk melon, orange flesh, Musk melon, yellow flesh, Water melon, dark green
* "groundnyts" (typo): today nothing; candidate Ground nut, Grapes, seeded, round, green, Grapes, seedless, round, green
* "atat" (typo): today nothing; candidate Wheat flour, atta
* "ansa" (typo): today nothing; candidate Egg Curry, Boiled Egg, Egg Bhurji
* "papta" (typo): today nothing; candidate Papaya, raw, Papaya, ripe, Sankata paarai

## Found today, missed by the candidate (46)

* "whole wheat roti" (dish): today Roti / Chapati, Wheat, whole, Wheat, bulgur; candidate Wheat, whole, Wheat, vermicelli, roasted, Bengal gram, whole
* "cumin rice" (dish): today White Rice, Rice, raw, brown, Rice, parboiled, milled; candidate White Rice, Rice, raw, milled, Lemon Rice
* "rajma curry" (dish): today Rajma, Rajmah, black, Rajmah, brown; candidate Egg Curry, Chicken Curry, Soya Chunk Curry
* "spinach paneer" (dish): today Paneer, Paneer Butter Masala, Palak Paneer; candidate Paneer Paratha, Spinach, Paneer Tikka Shaslik
* "raw paneer" (dish): today Paneer; candidate Paneer Kathi Roll, Paneer Tikka Shaslik, Paneer Paratha
* "fresh paneer" (dish): today Paneer, Paneer Butter Masala, Palak Paneer; candidate Paneer Tikka Shaslik, Paneer Paratha, Ginger, fresh
* "brinjal bharta" (dish): today Baingan Bharta, Bharwa Bhindi, Brinjal-1; candidate Brinjal-1, Brinjal-2, Brinjal-3
* "green peas" (ingredient): today Peas, dry, Peas, fresh, Lobia Curry; candidate Green gram, dal, Green gram, whole, Amaranth leaves, green
* "green moong" (indian name): today Moong Dal, Moong Dal Chilla, Green gram, dal; candidate Green gram, dal, Amaranth leaves, red and green mix, Amaranth leaves, green
* "garlic naaan" (typo): today Plain Naan, Butter Naan, Garlic, big clove; candidate Garlic, big clove, Garlic, small clove, Garlic, single clove, Kashmir
* "cumn rice" (typo): today White Rice, Rice, raw, brown, Rice, parboiled, milled; candidate White Rice, Rice, raw, milled, Rice flakes
* "spinch paneer" (typo): today Paneer, Paneer Butter Masala, Palak Paneer; candidate Paneer Tikka Shaslik, Paneer Paratha, Paneer Kathi Roll
* "raw pameer" (typo): today Paneer; candidate Papaya, raw, Rice, raw, brown, Rice, raw, milled
* "bhndi masala" (typo): today Bhindi Sabzi, Bhindi Fry, Bharwa Bhindi; candidate Chole / Chana Masala, Paneer Butter Masala, Chana Masala
* "cjicken gravy" (typo): today Chicken, poultry, thigh, skinless, Chicken, poultry, breast, skinless, Chicken, poultry, wing, skinless; candidate nothing
* "egg curyr" (typo): today Egg Curry; candidate Egg, poultry, whole, raw, Egg, poultry, white, raw, Egg, poultry, yolk, raw
* "fish cury" (typo): today Fish Curry; candidate Fish Tikka, Ari fish, Cat fish
* "plain yigurt" (typo): today Curd / Dahi, Shrikhand, Plain Paratha; candidate Plain Paratha, Plain Naan, White Rice
* "cucumber raiat" (typo): today Raita, Cucumber, green, elongate, Cucumber, green, short; candidate Cucumber, green, elongate, Cucumber, green, short, Cucumber, orange, round
* "brinjal bhara" (typo): today Baingan Bharta, Bharwa Bhindi, Brinjal-1; candidate Brinjal-1, Brinjal-2, Brinjal-3
* "khrer" (typo): today Rice Kheer; candidate nothing
* "chicken wigs" (typo): today Chicken, poultry, thigh, skinless, Chicken, poultry, breast, skinless, Chicken, poultry, wing, skinless; candidate Chicken Biryani, Chicken Curry, Chicken Tikka
* "lamb chhops" (typo): today Goat, chops, Sheep, chops, Beef, chops; candidate nothing
* "pofmret" (typo): today Pomfret, black, Pomfret, white, Pomfret, snub nose; candidate nothing
* "hisla" (typo): today Hilsa; candidate nothing
* "suid" (typo): today Squid, black, Squid, red, Squid, hard shell; candidate Mixed Veg Sabzi, Rava Upma, Suji Porridge
* "qunioa" (typo): today Quinoa; candidate nothing
* "cooked quina" (typo): today Quinoa, Rice, raw, milled; candidate Rice, raw, milled
* "broken whaet" (typo): today Wheat, whole, Wheat, bulgur, Wheat, semolina; candidate nothing
* "pufffed rice" (typo): today Rice puffed; candidate White Rice, Rice, raw, milled, Tamarind Rice
* "boiled chickepas" (typo): today Chole / Chana Masala, Kala Chana, Boiled Egg; candidate Boiled Egg, Egg, poultry, whole, boiled, Egg, poultry, white, boiled
* "red lenntils" (typo): today Lentil dal, Lentil whole, brown, Lentil whole, yellowish; candidate Red gram, dal, Red gram, whole, Amaranth leaves, red
* "omion" (typo): today Onion, stalk, Onion, big, Onion, small; candidate nothing
* "onoins" (typo): today Onion, stalk, Onion, big, Onion, small; candidate nothing
* "boiled ptato" (typo): today Potato, brown skin, big, Potato, brown skin, small, Potato, red skin; candidate Boiled Egg, Egg, poultry, whole, boiled, Egg, poultry, white, boiled
* "mamgo" (typo): today Mango, green, raw, Mango, ripe, banganapalli, Mango, ripe, gulabkhas; candidate nothing
* "oarnge" (typo): today Orange, pulp, Carrot, orange, Cucumber, orange, round; candidate nothing
* "black geapes" (typo): today Grapes, seeded, round, black, Grapes, seedless, oval, black, Grapes, seedless, round, black; candidate Black gram, dal, Black gram, whole, Amaranth seed, black
* "prach" (typo): today Peach; candidate Tiger Prawns, orange, Pranel, Tiger prawns, brown
* "raiisns" (typo): today Raisins, dried, black, Raisins, dried, golden; candidate nothing
* "casehws" (typo): today Cashew nut; candidate nothing
* "wslnuts" (typo): today Walnut; candidate nothing
* "suflower seeds" (typo): today Sunflower seeds; candidate Coriander seeds, Garden cress, seeds, Safflower seeds
* "black peper" (typo): today Pepper, black; candidate Lobia Curry, Black gram, dal, Amaranth seed, black
* "bllack urad" (typo): today Black gram, dal, Black gram, whole, Kala Chana; candidate Black gram, dal
* "jwoar" (typo): today Jowar; candidate nothing

## Missed by both (169)

* "potato cauliflower curry" (dish): today Cauliflower, Gobi Sabzi, Cauliflower leaves; candidate Gobi Sabzi, Cauliflower leaves, Cauliflower
* "poori" (dish): today nothing; candidate Banana, ripe, poovam
* "mutton" (ingredient): today Mutton Biryani, Palak Mutton, Button mushroom, fresh; candidate Mutton Biryani, Palak Mutton, Button mushroom, fresh
* "rohu fish" (ingredient): today Fish Curry, Fish Tikka, Ari fish; candidate Fish Tikka, Ari fish, Cat fish
* "basa fish" (ingredient): today Fish Curry, Fish Tikka, Ari fish; candidate Fish Tikka, Ari fish, Cat fish
* "shrimp" (ingredient): today nothing; candidate Shrikhand
* "pearl millet" (ingredient): today Mullet, Pear, Rice, parboiled, milled; candidate Rice, parboiled, milled
* "sorghum" (ingredient): today nothing; candidate nothing
* "finger millet" (ingredient): today Mullet, Bhindi Fry, Ladies finger; candidate Bhindi Fry, Ladies finger
* "corn kernels" (ingredient): today Corn, baby, Coconut, kernel, dry, Coconut, kernel, fresh; candidate Coconut, kernel, dry, Coconut, kernel, fresh, Corn, baby
* "moong sprouts" (ingredient): today Sprouted Moong Poha; candidate Sprouted Moong Poha, Moong Dal, Brussels sprouts
* "red bell pepper" (ingredient): today Pepper, black, Red gram, dal, Red gram, whole; candidate Pepper, black, Red snapper, Red snapper, small
* "bell pepper" (ingredient): today Pepper, black; candidate Pepper, black
* "cilantro" (ingredient): today nothing; candidate nothing
* "green beans" (ingredient): today Rajma, Field bean, black, Field bean, brown; candidate Green gram, dal, Green gram, whole, Amaranth leaves, green
* "raw banana" (ingredient): today Banana, Banana, ripe, montham, Banana, ripe, poovam; candidate Banana, Banana, ripe, montham, Rice, raw, brown
* "lychee" (ingredient): today nothing; candidate nothing
* "peanuts" (ingredient): today nothing; candidate Pear
* "flax seeds" (ingredient): today Amaranth seed, black, Amaranth seed, pale brown, Coriander seeds; candidate Pomegranate, maroon seeds, Coriander seeds, Cumin seeds
* "flaxseed" (ingredient): today nothing; candidate nothing
* "sesame seeds" (ingredient): today Amaranth seed, black, Amaranth seed, pale brown, Coriander seeds; candidate Pomegranate, maroon seeds, Coriander seeds, Cumin seeds
* "whole moong" (indian name): today Moong Dal, Moong Dal Chilla, Green gram, dal; candidate Moong Dal, Moong Dal Chilla, Wheat, whole
* "kulthi" (indian name): today nothing; candidate Kulam paarai
* "matar" (indian name): today nothing; candidate Jack fruit, seed, mature, Matha
* "palak" (indian name): today Palak Paneer, Palak Mutton; candidate Palak Mutton, Palak Paneer, Pali kora
* "methi" (indian name): today Thepla, Aloo Methi; candidate Thepla, Aloo Methi
* "gobi" (indian name): today Aloo Gobi, Gobi Paratha, Gobi Sabzi; candidate Gobi Paratha, Aloo Gobi, Gobi Sabzi
* "kheera" (indian name): today Rice Kheer; candidate Rice Kheer, Jeera Rice, Plain Pulao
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
* "karela" (indian name): today nothing; candidate Soya Chunks, Gajar Halwa, Karonda fruit
* "baingan" (indian name): today Baingan Bharta; candidate Baingan Bharta, Mango, ripe, banganapalli
* "makka" (indian name): today nothing; candidate Dal Makhani, Paneer Butter Masala, Butter Chicken
* "maida" (indian name): today Manda clathi; candidate Maize, dry, Maize, tender, local, Maize, tender, sweet
* "sooji" (indian name): today Suji Halwa; candidate Suji Halwa
* "mawa" (indian name): today nothing; candidate Dal Makhani, Chole / Chana Masala, Paneer Butter Masala
* "doodh" (indian name): today nothing; candidate nothing
* "aam" (indian name): today nothing; candidate nothing
* "seb" (indian name): today nothing; candidate Vermicelli Upma, Amaranth seed, black, Amaranth seed, pale brown
* "amrood" (indian name): today nothing; candidate Wood Apple
* "anar" (indian name): today nothing; candidate Egg Curry, Boiled Egg, Egg Bhurji
* "tarbooz" (indian name): today nothing; candidate nothing
* "angoor" (indian name): today nothing; candidate nothing
* "chikoo" (indian name): today nothing; candidate Chicken Biryani, Chole / Chana Masala, Chicken Curry
* "sitaphal" (indian name): today nothing; candidate nothing
* "khajur" (indian name): today nothing; candidate Dhokla
* "kishmish" (indian name): today nothing; candidate nothing
* "anjeer" (indian name): today nothing; candidate nothing
* "amla" (indian name): today nothing; candidate Amaranth seed, black, Amaranth seed, pale brown, Amaranth leaves, green
* "nariyal pani" (indian name): today Coconut Ladoo; candidate Coconut Ladoo
* "badam" (indian name): today Curd Rice; candidate Curd Rice, Soya Chunks
* "kaju" (indian name): today nothing; candidate Mooli Paratha, Kala Chana, Paneer Kathi Roll
* "akhrot" (indian name): today nothing; candidate nothing
* "moongfali" (indian name): today nothing; candidate Moong Dal, Sprouted Moong Poha, Moong Dal Chilla
* "alsi" (indian name): today nothing; candidate Aloo Paratha, Aloo Gobi, Aloo Methi
* "til" (indian name): today nothing; candidate Tilapia, Chicken Tikka, Paneer Tikka Shaslik
* "haldi" (indian name): today nothing; candidate Suji Halwa, Gajar Halwa
* "jeera" (indian name): today Jeera Rice, Plain Pulao; candidate Jeera Rice, Plain Pulao
* "kali mirch" (indian name): today nothing; candidate nothing
* "gur" (indian name): today nothing; candidate Gulab Jamun, Wheat, bulgur, Guava, white flesh
* "hing" (indian name): today nothing; candidate Rice Kheer, Mango, ripe, himsagar, Chicken, poultry, wing, skinless
* "jhinga" (indian name): today nothing; candidate nothing
* "bangda" (indian name): today nothing; candidate Mango, ripe, banganapalli, Banana, Banana, ripe, montham
* "surmai" (indian name): today nothing; candidate Samai
* "gosht" (indian name): today Palak Mutton; candidate Palak Mutton
* "boiled roce" (typo): today Boiled Egg, Egg, poultry, whole, boiled, Egg, poultry, white, boiled; candidate Boiled Egg, Egg, poultry, whole, boiled, Egg, poultry, white, boiled
* "potsto cauliflower curry" (typo): today Cauliflower, Gobi Sabzi, Cauliflower leaves; candidate Gobi Sabzi, Cauliflower leaves, Cauliflower
* "umpa" (typo): today nothing; candidate nothing
* "kanda poa" (typo): today Boiled Egg, Egg Curry, Egg Bhurji; candidate nothing
* "homemade cud" (typo): today nothing; candidate nothing
* "paloda" (typo): today nothing; candidate Palak Paneer, Palak Mutton, Amaranth seed, pale brown
* "radish partha" (typo): today Plain Paratha, Aloo Paratha, Dal Paratha; candidate Radish leaves, Radish, elongate, red skin, Radish, elongate, white skin
* "cauliflower paatha" (typo): today Plain Paratha, Aloo Paratha, Dal Paratha; candidate Gobi Sabzi, Cauliflower leaves, Cauliflower
* "puliogaare" (typo): today nothing; candidate nothing
* "pori" (typo): today nothing; candidate Pork, ham, Pork, lungs, Pork, heart
* "gooat meat" (typo): today Duck, meat, with skin, Emu, meat, skinless, Pigeon, meat, with skin; candidate Duck, meat, with skin, Emu, meat, skinless, Guinea fowl, meat, with skin
* "tua" (typo): today nothing; candidate Red gram, dal, Turmeric powder, Turkey, leg, with skin
* "rohhu fish" (typo): today Fish Curry, Fish Tikka, Ari fish; candidate Fish Tikka, Ari fish, Cat fish
* "baa fish" (typo): today Fish Curry, Fish Tikka, Ari fish; candidate Fish Tikka, Ari fish, Cat fish
* "shrrimp" (typo): today nothing; candidate nothing
* "pearl milet" (typo): today Pear; candidate Pear
* "sorhhum" (typo): today nothing; candidate nothing
* "finger miklet" (typo): today Bhindi Fry, Ladies finger, Ginger, fresh; candidate Bhindi Fry, Ladies finger
* "corn kenrels" (typo): today Corn, baby, Coconut, kernel, dry, Coconut, kernel, fresh; candidate Corn, baby
* "mong sprouts" (typo): today Sprouted Moong Poha; candidate Brussels sprouts, Sprouted Moong Poha
* "green pras" (typo): today Green gram, dal, Green gram, whole, Beet greens; candidate Green gram, whole, Amaranth leaves, green, Amaranth leaves, red and green mix
* "frozen pas" (typo): today nothing; candidate nothing
* "red bell peppper" (typo): today Pepper, black, Red gram, dal, Red gram, whole; candidate Red snapper, Red snapper, small, Red gram, dal
* "bell peppper" (typo): today Pepper, black; candidate Pepper, black
* "green cholli" (typo): today Green gram, dal, Green gram, whole, Beet greens; candidate Bottle gourd, elongate, pale green, Bottle gourd, round, pale green, Bottle gourd, elongate, dark green
* "cilsntro" (typo): today nothing; candidate nothing
* "mit leaves" (typo): today Agathi leaves, Amaranth leaves, green, Amaranth leaves, red; candidate Amaranth leaves, green, Amaranth leaves, red, Amaranth leaves, red and green mix
* "olra" (typo): today nothing; candidate nothing
* "greeen beans" (typo): today Rajma, Field bean, black, Field bean, brown; candidate Rajma, Broad beans, Cluster beans
* "raw bnana" (typo): today Banana, Banana, ripe, montham, Banana, ripe, poovam; candidate Rice, raw, brown, Rice, raw, milled, Egg, country hen, whole, raw
* "par" (typo): today nothing; candidate Parwar, Aloo Paratha, Rice, parboiled, milled
* "lycehe" (typo): today nothing; candidate nothing
* "daets" (typo): today nothing; candidate nothing
* "fihs" (typo): today nothing; candidate Fish Curry, Bhindi Fry, Fish Tikka
* "peanus" (typo): today nothing; candidate Lobia Curry, Peas, dry, Peas, fresh
* "flax seds" (typo): today nothing; candidate nothing
* "flsxseed" (typo): today nothing; candidate nothing
* "sesae seeds" (typo): today Amaranth seed, black, Amaranth seed, pale brown, Coriander seeds; candidate Cumin seeds, Fenugreek seeds, Poppy seeds
* "pne nuts" (typo): today Cashew nut, Ground nut, Pistachio nuts; candidate Pistachio nuts, Cashew nut, Ground nut
* "whoe moong" (typo): today Moong Dal, Moong Dal Chilla, Green gram, dal; candidate Moong Dal, Sprouted Moong Poha, Moong Dal Chilla
* "kulrhi" (typo): today nothing; candidate Kulam paarai
* "maatar" (typo): today nothing; candidate Maagaa
* "pslak" (typo): today Palak Paneer, Palak Mutton; candidate Palak Paneer
* "mehti" (typo): today Thepla, Aloo Methi; candidate nothing
* "govi" (typo): today nothing; candidate Aloo Gobi, Gobi Paratha, Gobi Sabzi
* "kehera" (typo): today nothing; candidate nothing
* "tamtaar" (typo): today nothing; candidate nothing
* "puaz" (typo): today nothing; candidate Puri, Tamarind Rice, Vegetable Pulao
* "addrak" (typo): today nothing; candidate nothing
* "lehun" (typo): today nothing; candidate nothing
* "hari mrich" (typo): today nothing; candidate nothing
* "dhaniua" (typo): today nothing; candidate nothing
* "pudnia" (typo): today nothing; candidate Rice Kheer
* "gajra" (typo): today Bajra, Gajar Halwa; candidate Gajar Halwa, Bajra
* "alloo" (typo): today Aloo Paratha, Aloo Gobi, Aloo Methi; candidate Aloo Paratha, Aloo Gobi, Aloo Methi
* "shakkarkandi" (typo): today nothing; candidate nothing
* "moolli" (typo): today Mooli Paratha; candidate Mooli Paratha, Moong Dal, Sprouted Moong Poha
* "laauki" (typo): today nothing; candidate nothing
* "kareka" (typo): today nothing; candidate Mooli Paratha, Karonda fruit, Karimeen
* "baigan" (typo): today Baingan Bharta; candidate Baingan Bharta
* "rahi" (typo): today nothing; candidate Rajma, Curd / Dahi, Raita
* "makkka" (typo): today nothing; candidate Dal Makhani, Paneer Butter Masala, Butter Chicken
* "maoda" (typo): today Manda clathi; candidate nothing
* "sioji" (typo): today Suji Halwa; candidate nothing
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
* "ama" (typo): today nothing; candidate Amaranth seed, black, Amaranth seed, pale brown, Amaranth leaves, green
* "nariyal pai" (typo): today Coconut Ladoo; candidate Coconut Ladoo
* "badm" (typo): today nothing; candidate Soya Chunks, Baingan Bharta, Bajra
* "kaaju" (typo): today nothing; candidate nothing
* "akjrot" (typo): today nothing; candidate nothing
* "pitsa" (typo): today nothing; candidate nothing
* "moongali" (typo): today nothing; candidate Moong Dal, Sprouted Moong Poha, Moong Dal Chilla
* "alssi" (typo): today Sweet Lassi; candidate nothing
* "halldi" (typo): today nothing; candidate Suji Halwa, Gajar Halwa
* "jrera" (typo): today Jeera Rice, Plain Pulao; candidate nothing
* "kali mrich" (typo): today nothing; candidate nothing
* "hng" (typo): today nothing; candidate nothing
* "rhou" (typo): today nothing; candidate nothing
* "jhina" (typo): today nothing; candidate nothing
* "bsngda" (typo): today nothing; candidate nothing
* "surami" (typo): today nothing; candidate nothing
* "gossht" (typo): today Palak Mutton; candidate Palak Mutton
