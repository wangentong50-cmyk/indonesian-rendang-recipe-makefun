// One Perfect Dish: The Indonesian Recipe Bounty — make.fun entry.
// Beef rendang with real amounts and a followable method: the spice paste,
// the long coconut-milk reduction, the oil-separation cue, and the final
// dry fry until dark mahogany. Authenticity keys at the end: fresh coconut
// milk, no shortcut on the reduction, patience until almost too dark.
// Writes one concrete recipe (<=1000 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Rendang Sapi (serves 4): Blend 8 shallots, 5 garlic cloves, 10 red chilies, 3cm ginger, 3cm galangal, 2 lemongrass stalks (white part), 1 tsp turmeric, 1 tsp coriander. Simmer 800g beef chuck (5cm cubes) in 800ml coconut milk with the paste, 4 kaffir lime leaves, 2 bay leaves, 1 cinnamon stick, 2 tsp salt, 1 tbsp palm sugar. Cook uncovered on low 2.5-3h, stirring every 15 min, until the liquid evaporates and oil separates. Keep frying gently 20-30 min, scraping the pan, until the beef is dark mahogany and coated in dry, caramelized spice paste. Rest 10 min; serve with jasmine rice and cucumber. Keys: fresh coconut milk, no shortcut on the reduction, and patience — rendang is done when it looks almost too dark.`;

// Recipe gate: the dish text stays within the 1000-char cap.
const recipeChars = LINE.length;
if (recipeChars < 1 || recipeChars > 1000) {
  throw new Error(`recipe length ${recipeChars} outside 1-1000`);
}
console.log(`recipe gate ok: ${recipeChars}/1000`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one text, UTF-8, inside the competition's 1000-char gate.
