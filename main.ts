// The Fridge at Midnight — one line, written to /output/entry.txt.
// The joke: a 2:47 a.m. fridge raid, a labelled pizza, and the thief
// turning out to be the narrator himself. One sentence, 112 characters,
// well inside the 280-character gate. No network, no randomness, no
// reading from anywhere else: the line is a literal in this file, so
// every run writes byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 2:47 a.m. I opened the fridge, found my DO NOT EAT pizza gone, and blamed Dave until I remembered Dave is me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line is ${LINE.length} characters, outside the 1-280 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry.txt: ${LINE.length} characters`);
