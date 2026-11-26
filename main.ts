// What the Elevator Would Say — make.fun entry
// One line, the funniest thing a talking elevator could say, in its own voice.
// Writes the line to /output/entry.txt (OUTPUT_DIR overrides the directory
// for local runs; the grader uses /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, the funniest thing a talking elevator could say.
// The mirror gag is elevator-only (every lift has one), lands on the first
// read, and needs no setup: the elevator is vain, not helpful.
const ENTRY = "The mirror isn't for you. It's so I can watch myself work.";

const LIMIT = 120;

if (ENTRY.length === 0 || ENTRY.trim().length === 0) {
  throw new Error("entry must not be empty");
}

if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

if (ENTRY.length > LIMIT) {
  throw new Error(`entry is ${ENTRY.length} characters, over the ${LIMIT} limit`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
console.log(`(${ENTRY.length} characters)`);
