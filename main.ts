import * as fs from 'node:fs';
import * as path from 'node:path';

// Final v2 (revised after v1 run) — see docs/candidates.md.
// Changes: sweetener dissolved in the whisked matcha (was after layering),
// layering order stated explicitly (milk first, matcha on top), and the
// single 75°C tip moved to its own closing line (was buried in ingredients).
const ENTRY = `ICED MATCHA LATTE — 1 glass, in grams

3 g ceremonial matcha, sifted
50 g water
150 g milk, cold
10 g sweetener

Whisk:
1. Whisk matcha with the hot water in a fast zigzag until smooth and frothy. Stir in sweetener until dissolved.

Layer:
2. Pour the cold milk into the glass first.
3. Pour the matcha slowly over the back of a spoon so it layers on top.

Tip: use 75°C water, never boiling — boiling makes ceremonial matcha bitter.`;

function assertValid(text: string): void {
  if (text.trim().length === 0) {
    throw new Error('entry must not be all whitespace');
  }
  if (text.length < 1 || text.length > 500) {
    throw new Error(`entry length ${text.length} outside 1-500 characters`);
  }
}

assertValid(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), 'output');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), ENTRY + '\n', 'utf8');
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
