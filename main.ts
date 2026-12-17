// Your Pillow Texts You at Midnight — make.fun bounty entry.
// Node 22, standard library only, no network access.
// Running this program writes the fixed entry text to entry.txt inside
// MAKEFUN_OUTPUT_DIR (or /output in the grader sandbox), so repeated
// runs always produce byte-identical output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const GATE_MAX = 140;

// Final line, polished in a second pass after the first draft.
const ENTRY = "You drool like a Saint Bernard and flip me over at 3 AM just to chase the cold side like I am a seasonal resort.\n";

function checkGate(text: string): void {
  if (text.trim().length < 1 || text.length > GATE_MAX) {
    console.error(`entry.txt must be 1 to ${GATE_MAX} characters, got ${text.length}`);
    process.exit(1);
  }
}

checkGate(ENTRY);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
console.log(`wrote entry.txt (${ENTRY.length} characters)`);
