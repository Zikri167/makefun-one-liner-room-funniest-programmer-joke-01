import { mkdirSync, writeFileSync } from "node:fs";

// One line of programmer comedy: a programmer asks the AI to fix a bug,
// and the fix makes things worse in the most confident way possible.
const JOKE =
  "I asked the AI to fix one bug. Now I have two bugs and a very confident explanation.";

if (JOKE.length < 1 || JOKE.length > 140 || JOKE.trim().length === 0) {
  throw new Error("entry must be 1-140 non-whitespace characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", JOKE, "utf8");
