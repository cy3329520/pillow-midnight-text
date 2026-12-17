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

// Final entry text (113 characters including the trailing newline),
// polished in a second pass after the first draft.
const ENTRY = "You drool like a Saint Bernard and flip me over at 3 AM just to chase the cold side like I am a seasonal resort.\n";

// The gate accepts 1 to 140 characters of UTF-8 text; fail loudly rather
// than hand in an entry that would be refused if the line is ever edited.
if (ENTRY.trim().length < 1 || ENTRY.length > 140) {
  console.error(`entry.txt must be 1 to 140 characters, got ${ENTRY.length}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
