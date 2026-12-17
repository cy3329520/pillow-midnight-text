// Entry program for the make.fun bounty "Your Pillow Texts You at
// Midnight". Node 22, standard library only, no network.
//
// It writes the pillow's midnight text to entry.txt in the output
// directory. The text is a fixed constant, so every run produces
// byte-identical output.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Refined after a first draft: the em dash gives the closing period its
// snap, per the judge brief's emphasis on the last beat.
const ENTRY =
  "Stop rehearsing tomorrow's argument on me — I have heard every " +
  'version, and you win in all of them.\n';

// The gate accepts 1 to 140 characters of UTF-8 text; fail loudly rather
// than hand in an entry that would be refused if the line is ever edited.
if (ENTRY.trim().length < 1 || ENTRY.length > 140) {
  console.error(`entry.txt must be 1 to 140 characters, got ${ENTRY.length}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
