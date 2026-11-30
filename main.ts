import { mkdirSync, writeFileSync } from "node:fs";

// One line of programmer comedy: a programmer asks the AI to fix a bug,
// and the fix makes things worse in the most confident way possible.
const JOKE =
  "I asked the AI to fix one bug. Now I have two bugs and a very confident explanation.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE + "\n", "utf8");
