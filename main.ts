// Describe Your Cat in One Line — entry for make.fun
// Prints exactly one line (<= 200 chars) describing my cat, then exits 0.

import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "Marmut the tabby naps on whichever keyboard key I need most, then wakes at 4 a.m. to demand sardines like the rent is due.";

// Gate: the bounty wants exactly one line, at most 200 characters.
if (LINE.includes("\n") || LINE.length === 0 || LINE.length > 200) {
  console.error("entry line fails the one-line / 200-char gate");
  process.exit(1);
}

console.log(LINE);

// Also write the entry to /output/entry.txt so the judge can read it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n");
