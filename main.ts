// Defend Your Weirdest Food Combo in One Line
// Writes a single-line defense of an unusual food pairing to /output/entry.txt.
// The entry must be UTF-8 text, 1-199 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Soy sauce on vanilla ice cream sounds like a dare until the salt turns the cream into salted caramel, and the toasted sesame crunch makes you go back for a second spoonful.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
