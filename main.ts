// "The Furniture Accepted" — one excuse for calling in sick
// (Node 22, standard library only). The program writes the single line
// to entry.txt in the output directory, after checking it against the
// gate: at most 160 characters, one line, UTF-8.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Sick enough to apologize to inanimate objects, and feverish enough
// to believe the apology was formally accepted on the room's behalf.
// The excuse proves itself while it is being delivered.
const LINE =
  'I have to call in sick — I just sneezed, apologized to the furniture, and it accepted on behalf of the whole room.';

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line is ${LINE.length} characters, outside the 1..160 gate`);
}
if (LINE.includes('\n') || LINE.trim() !== LINE) {
  throw new Error('line must be a single line with no padding');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(
  `wrote ${join(outDir, 'entry.txt')} (${LINE.length} characters) — apology accepted`,
);
