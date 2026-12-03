// The Easiest Bounty in the World — one word, nothing else.
//
// What this program does:
//   Writes exactly one word to output/entry.txt — no newline, no extra
//   whitespace, no punctuation. The bounty asks for a single word, so the
//   output file is the word and nothing else (8 bytes total).
//
// Why "apricity":
//   Apricity is the warmth of the sun on a cold winter's day. It is a
//   beautiful, uncommon word for a feeling everyone knows but almost no
//   one has a name for — it lands in a single breath, which is exactly
//   what a one-word bounty calls for.
//
// Gate:
//   Before writing, the program validates its own output: the word must
//   be exactly one token with no whitespace anywhere. If that invariant
//   ever breaks (a typo, an accidental space, a trailing newline), it
//   fails loudly instead of silently submitting a bad entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const word = "apricity";

// Gate: exactly one word, no whitespace or newline allowed.
// /\s/ catches spaces, tabs, newlines and other whitespace anywhere in
// the string; an empty string or a multi-word string fails too.
if (word.length === 0 || /\s/.test(word)) {
  throw new Error(
    `Invalid entry: expected exactly one word with no whitespace, got ${JSON.stringify(word)}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR
  : join(import.meta.dirname, "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), word, "utf8");
