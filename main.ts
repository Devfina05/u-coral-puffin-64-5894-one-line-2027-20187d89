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
//
// Verify the entry without writing anything:
//   node main.ts --verify
// --verify re-checks the exact line that the default run writes: it must
// be a single line, 1–200 characters, with no leading/trailing whitespace
// and no newline, and it prints the character count so the gate can be
// eyeballed before submission.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "In 2027 Bitcoin flips gold, the central banks that banned it buy the dip, and 'digital gold' stops being a metaphor.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// --- Input validation -----------------------------------------------------
// Reject anything we do not understand instead of silently ignoring it:
// the only supported argument is --verify, and the output dir must be a
// non-empty path. This keeps a typo'd invocation from producing a
// half-valid entry.
const args = process.argv.slice(2);
const verifyOnly = args.includes('--verify');
const unknownArgs = args.filter((a) => a !== '--verify');
if (unknownArgs.length > 0) {
  throw new Error(`unknown argument(s): ${unknownArgs.join(', ')} (only --verify is supported)`);
}
if (typeof OUTPUT_DIR !== 'string' || OUTPUT_DIR.trim().length === 0) {
  throw new Error('MAKEFUN_OUTPUT_DIR must be a non-empty path');
}

// Validate the entry line itself: one line, 1–200 characters, no
// surrounding whitespace, no embedded newline. The gate rejects anything
// over 200 characters, so fail loudly here rather than submitting an
// invalid entry.
function validateLine(line: string): void {
  if (line.length === 0 || line.length > 200) {
    throw new Error(`entry line must be 1 to 200 characters, got ${line.length}`);
  }
  if (line.trim().length !== line.length) {
    throw new Error('entry line must not have leading or trailing whitespace');
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('entry line must be a single line');
  }
}

validateLine(LINE);

if (verifyOnly) {
  // --verify mode: report on the line and, if an entry.txt already exists
  // from a previous default run, confirm it is byte-identical to LINE.
  console.log(`entry: ${LINE}`);
  console.log(`characters: ${LINE.length}`);
  const entryPath = join(OUTPUT_DIR, 'entry.txt');
  if (existsSync(entryPath)) {
    const written = readFileSync(entryPath, 'utf8');
    if (written !== LINE) {
      throw new Error(
        `entry.txt mismatch: file is ${written.length} chars, expected ${LINE.length} chars`,
      );
    }
    console.log('entry.txt: byte-identical to the entry line');
  } else {
    console.log(`entry.txt: not present yet (run without --verify to write ${entryPath})`);
  }
  console.log('verify: OK');
  process.exit(0);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
