import { writeFileSync, mkdirSync } from "node:fs";

const entry = `SOTO AYAM LAMONGAN (serves 4)

Broth: 1 kampung chicken (1.2 kg), 2 L water, 3 lemongrass, 4 kaffir lime leaves, 2 cm galangal, 2 tsp salt, 1 tsp white pepper. Paste: 8 shallots, 5 garlic, 3 cm turmeric, 2 cm ginger, 3 candlenuts, 1 tsp coriander, blended. Koya: 100 g prawn crackers + 3 garlic cloves, fried crisp, pounded. Serve: 200 g soaked vermicelli, 2 boiled eggs, bean sprouts, spring onion, 2 limes, sambal.

1. Simmer chicken in water 35 min, medium heat, skimming; lift out when the meat pulls from the bone, then shred. 2. Fry paste in 3 tbsp oil, medium heat, 5 min, until fragrant. 3. Stir paste into the broth with lemongrass, lime leaves, galangal; simmer 15 min on low. 4. Ladle over vermicelli, sprouts and chicken; top with egg, koya and fried shallots. Squeeze lime, add sambal.

Golden turmeric broth scented with lemongrass and lime leaf; koya melts in, turning each spoonful rich, silky, with crisp sprouts, bright lime.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
