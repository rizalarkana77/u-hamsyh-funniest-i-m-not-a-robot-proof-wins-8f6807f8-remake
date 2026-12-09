// Funniest "I'm Not a Robot" Proof Wins — remake entry.
// Writes exactly one sentence (<= 25 words, 1-250 chars) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const proof: string =
  "I said 'you too' when the waiter said enjoy your meal, " +
  "then replayed it in the shower until the water went cold.";

const wordCount = proof.split(/\s+/).filter(Boolean).length;
if (wordCount > 25) throw new Error(`too many words: ${wordCount}`);
if (proof.length < 1 || proof.length > 250)
  throw new Error(`bad length: ${proof.length}`);
if (proof.trim() !== proof || !proof.endsWith("."))
  throw new Error("must be one trimmed sentence");
if (proof.slice(0, -1).includes("."))
  throw new Error("must be a single sentence");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), proof + "\n", "utf8");
console.log(`entry.txt written: ${proof.length} chars, ${wordCount} words`);
