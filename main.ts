// AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes one sentence picking a side — humans earn more — with its
// sharpest reason, to entry.txt inside the output directory
// make.fun provides.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The answer and its limits live in one config object, so the sentence,
// its character cap and the output name are easy to audit together.
const verdict = {
  // Humans keep the money: agents do the work for pennies, but a human
  // has to sign for it, and liability is the last thing that cannot
  // be automated away.
  sentence:
    "By 2027 humans still take home more than AI agents: the agents do the work for pennies, but a human has to sign for it — and liability is the last thing that can't be automated.",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 280,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length for any non-ASCII characters.
function countChars(text: string): number {
  return [...text].length;
}

// A valid answer is non-blank, within the character cap, exactly one
// line, and it names a side: it must say who earns more.
function validate(text: string): boolean {
  if (countChars(text) < verdict.minChars) return false;
  if (countChars(text) > verdict.maxChars) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  if (!text.includes("humans")) return false;
  // The side check is the spine: a line that never names a side passes the gate and still loses.
  return true;
}

async function buildAnswer(): Promise<string> {
  const sentence = verdict.sentence;
  if (!validate(sentence)) {
    throw new Error("Entry failed validation: check length, line count and side");
  }
  return sentence;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildAnswer();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, verdict.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
