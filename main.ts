// The Funniest Lazy One-Liner — one joke line about being lazy, written
// to entry.txt in the output directory. Runs on Node 22 (type stripping).
// Revision: cut the couch-sitting explanation and gave the narrator a
// worse job — trailing the vacuum "supervising" it. The manager simile
// lands the laziness as a punchline instead of stating "doing nothing"
// flatly, and "followed it around" makes the effort itself the joke.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;
const line =
  "I bought a robot vacuum so I wouldn't have to clean, then followed it around supervising like a manager who does absolutely nothing.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if ([...line].length > LIMIT) {
  throw new Error(`entry is ${[...line].length} characters, over the ${LIMIT} limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${[...line].length} chars): ${line}`);
