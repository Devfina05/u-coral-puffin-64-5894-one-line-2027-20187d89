// One Line, 2027 — make.fun entry (Node 22, standard library only).
//
// The program writes a single prediction to /output/entry.txt: one sharp
// sentence about Bitcoin in 2027, inside the 200-character gate.
//
// The line: in 2027 Bitcoin flips gold; the central banks that once banned
// it end up buying the dip, and "digital gold" stops being a metaphor. A
// bold, checkable claim with an ironic twist and a punchline that lands
// at the end.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "In 2027 Bitcoin flips gold, the central banks that banned it buy the dip, and 'digital gold' stops being a metaphor.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Guard: the gate rejects anything over 200 characters, so fail loudly
// here rather than submitting an invalid entry.
if (LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1 to 200 characters, got ${LINE.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
