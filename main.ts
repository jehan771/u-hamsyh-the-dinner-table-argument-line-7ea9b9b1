// The Dinner Table Argument Line — make.fun entry
// One sharp sentence about a dinner-table habit, written to /output/entry.txt.
// The line is a fixed, hand-written string, so the program is deterministic
// by design: every run produces the identical file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "'Taste this' is the only question at this table where 'no' isn't on the menu.";

const OUT_PATH = "/output/entry.txt";

// Gate checks mirroring the kit gate: UTF-8 text, 1..180 characters,
// not only whitespace, exactly one line, no control characters.
const length = [...LINE].length;
if (length < 1 || length > 180) {
  console.error(`gate failed: entry is ${length} characters, must be 1..180`);
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("gate failed: entry is only whitespace");
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("gate failed: entry must be a single line");
  process.exit(1);
}
if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  console.error("gate failed: entry contains control characters");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");

// Read-back check: what is on disk must match the line exactly.
if (readFileSync(OUT_PATH, "utf8") !== LINE) {
  console.error("gate failed: read-back mismatch");
  process.exit(1);
}

console.log(`wrote ${length} chars to ${OUT_PATH}`);
