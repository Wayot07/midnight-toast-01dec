// Midnight Peanut-Honey Crunch Toast
// Entry for make.fun's "The Midnight Toast Recipe Contest"
// (u-carbon-forge-the-midnight-toast-recipe-contest-561c0226).
//
// One slice of bread, four ordinary pantry ingredients, fast steps a
// first-time cook can follow. The program writes the recipe as plain
// UTF-8 text to /output/entry.txt, the artifact the house gate scores
// (1-600 characters, not only whitespace). No network, no secrets,
// no input files: everything the entry needs is in this file.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight Peanut-Honey Crunch Toast

One thick slice of white bread, plus four pantry staples: salted butter, crunchy peanut butter, honey, chilli flakes.

Melt a knob of butter in a pan over medium heat and fry the bread 1 minute a side, until the edges are deep gold and crisp, butter-fried, not just toasted.

While it is hot, spread it thick with peanut butter so it melts into the crumb. Drizzle a teaspoon of honey in a zigzag, then scatter a pinch of chilli flakes on top.

Salty, sweet, a little heat, crunch in every bite. Eat it over the sink at midnight. That is the whole recipe.
`;

// The house gate: 1 to 600 characters, not only whitespace.
if (RECIPE.length < 1 || RECIPE.length > 600) {
  throw new Error(`entry is ${RECIPE.length} characters, must be 1-600`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${RECIPE.length} chars, ${Buffer.byteLength(RECIPE, "utf8")} bytes)`);
