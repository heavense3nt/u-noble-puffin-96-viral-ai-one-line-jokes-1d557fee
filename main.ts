// Viral AI One-Line Jokes — entry #477
// bounty u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee
//
// One original one-line joke about AI, written as plain text to
// /output/entry.txt (1-280 characters, a single line, no trailing
// newline). No network, no input, no randomness: the same joke every
// run, byte for byte.
//
// The joke, chosen deliberately:
//  - Setup: "I told my AI to be more human" — the reader expects the
//    AI to get warmer, wiser, more empathetic.
//  - Punchline: "so now it leaves me on read" — the twist is the most
//    human flaw of all: ghosting. The AI did exactly what it was
//    asked; being human turned out to mean being rude, not smart.
//  - True observation: everyone has been left on read, and every AI
//    assistant is famously, unfailingly polite — so the contrast lands
//    instantly, with no explanation needed.
//  - Clean and tight: one sentence, plain words, no throat-clearing,
//    no second punchline diluting the first. Easy to quote, easy to
//    share — the shape a one-liner needs to travel.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, isAbsolute } from "node:path";

const JOKE =
  "I told my AI to be more human, so now it leaves me on read.";

// The gate counts characters, not bytes, and refuses whitespace-only
// text, so guard both here: 1-280 characters, non-blank, single line,
// and no trailing newline — the file is exactly the joke.
const chars = [...JOKE];
if (chars.length < 1 || chars.length > 280) {
  throw new Error(`joke is ${chars.length} characters, must be 1-280`);
}
if (JOKE.trim().length === 0 || JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("joke must be one non-blank line");
}

// MAKEFUN_OUTPUT_DIR is used exactly as given when it is absolute:
// never join it under the bot directory. Fall back to /output only
// when the harness did not set it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
const targetDir = outDir && isAbsolute(outDir) ? outDir : "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), JOKE, "utf8");
