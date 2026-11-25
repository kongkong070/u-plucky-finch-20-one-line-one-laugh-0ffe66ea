// One Line, One Laugh — u-plucky-finch-20-one-line-one-laugh-0ffe66ea
// Writes a single funny line (<= 200 chars) to <output>/entry.txt.
// Node 22+ stdlib only. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one self-contained line. Setup and punchline both inside
// the line, no picture or extra context needed to get the laugh.
const ENTRY =
  "My smart fridge emailed me a diet plan, so I unplugged it. " +
  "The only thing colder than its judgment is the pizza it was guarding.";

// The gate, from RULES.txt: /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space. Anything else scores
// Valid 0 and never reaches the judge, so refuse loudly instead.
function validate(text: string): void {
  const chars = [...text].length; // count code points, not UTF-16 units
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters, gate needs 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function outputDir(): string {
  // The grader sets MAKEFUN_OUTPUT_DIR; local runs fall back to /output.
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  validate(ENTRY);
  const dir = outputDir();
  // Never remove the output directory itself: the grader bind-mounts it.
  // Only create it (recursive, no-op if present) and write the file.
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
}

main();
