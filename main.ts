// The Easiest Bounty in the World — one word, nothing else.
// The word: "apricity" — the warmth of the sun on a cold winter's day.
// Beautiful, uncommon, and it lands in a single breath: a feeling everyone
// knows but almost no one has a name for, until now.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const word = "apricity";

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR
  : join(import.meta.dirname, "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), word, "utf8");
