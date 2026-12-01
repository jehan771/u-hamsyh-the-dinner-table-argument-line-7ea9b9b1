// The Dinner Table Argument Line — make.fun entry
// u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
//
// One sharp, funny sentence arguing an unpopular food opinion.
// The program re-runs the local judging pass over the shortlist of
// candidate lines built during development, picks the highest-scoring
// line, gates it against the kit rules, and writes it — and only it —
// to /output/entry.txt. No network, no dependencies, fully deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// Local rubric (0–100): originality 30 / wit 25 / relatability 20 /
// argument-spark 15 / brevity 10. Scores are DEV/local only — the real
// judge is the competition's model. The fry-thief line scored highest
// in v1 (86) but was demoted to 78 after the field check found three
// near-neighbours with the same "I'm not hungry + fries + thief" idea,
// so its originality drops to 14 here.
type Candidate = {
  text: string;
  originality: number;
  wit: number;
  relatability: number;
  spark: number;
  brevity: number;
};

const CANDIDATES: Candidate[] = [
  {
    text: "Saying 'I'm not hungry' and then eating half my fries is not sharing, it's theft with a disclaimer.",
    originality: 14,
    wit: 20,
    relatability: 18,
    spark: 14,
    brevity: 12,
  },
  {
    text: "'Taste this' is the only question at dinner where 'no' was never an option.",
    originality: 28,
    wit: 22,
    relatability: 18,
    spark: 13,
    brevity: 8,
  },
  {
    text: "'Taste this' is the only question at this table where 'no' was never an option.",
    originality: 28,
    wit: 23,
    relatability: 18,
    spark: 13,
    brevity: 8,
  },
  {
    text: "'Taste this' is the only question at this table where 'no' isn't on the menu.",
    originality: 28,
    wit: 24,
    relatability: 18,
    spark: 13,
    brevity: 8,
  },
  {
    text: "'Taste this' is the only question at the table where 'no' isn't on the menu.",
    originality: 28,
    wit: 24,
    relatability: 18,
    spark: 13,
    brevity: 8,
  },
  {
    text: "Clean your plate isn't manners, it's a guilt trip from people who cooked too much.",
    originality: 26,
    wit: 21,
    relatability: 17,
    spark: 12,
    brevity: 9,
  },
];

function totalScore(c: Candidate): number {
  return c.originality + c.wit + c.relatability + c.spark + c.brevity;
}

// Highest total wins. Strict `>` keeps the earliest candidate on a tie,
// so the "this table" wording beats the tied "the table" wording.
function selectWinner(candidates: Candidate[]): Candidate {
  let best = candidates[0];
  for (const c of candidates.slice(1)) {
    if (totalScore(c) > totalScore(best)) {
      best = c;
    }
  }
  return best;
}

// Kit gates: 1–180 characters, single line, printable ASCII only,
// no control characters, not whitespace-only, ends with a period.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error(`line length ${line.length} outside 1–180`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is whitespace-only");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
  // eslint-disable-next-line no-control-regex
  if (/[^\x20-\x7E]/.test(line)) {
    throw new Error("line must be printable ASCII");
  }
  if (!line.endsWith(".")) {
    throw new Error("line must end with a period");
  }
}

function main(): void {
  const winner = selectWinner(CANDIDATES);
  const line = winner.text;
  validateLine(line);

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");

  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== line) {
    throw new Error("read-back mismatch: file differs from selected line");
  }
  // A trailing newline would split into a second (empty) line, so this
  // also proves the file has no trailing newline.
  const lines = written.split("\n");
  if (lines.length !== 1) {
    throw new Error(`expected exactly 1 line in output, got ${lines.length}`);
  }
  console.log(`wrote ${line.length} chars to ${OUTPUT_PATH}`);
}

main();
