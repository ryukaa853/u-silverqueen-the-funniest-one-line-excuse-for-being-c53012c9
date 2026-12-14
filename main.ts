// The Cat Was Right About the Shirt — entry program (Node 22, stdlib only).
//
// One-line excuse for being late with a fresh angle: no traffic, no
// alarm; a cat, a pair of shoes, and an outfit judgment that turned
// out to be correct. The turn is the concession — the excuse stops
// blaming the cat and admits the cat had a point, which is what
// makes the line land instead of reading like a stock pet excuse.
// The program writes exactly that text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'm late because my cat sat on my shoes, judged my outfit, and, annoyingly, she was right about the shirt.";

// The sealed scorer only accepts 1-140 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0. The opening check
// below guards the brief: it must read as an excuse for being late
// from the first words, not as a standalone cat anecdote.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
  if (!line.startsWith("I'm late because")) {
    throw new Error("entry line must open as an excuse for being late");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
