import { mkdirSync, writeFileSync } from 'node:fs';

// The judged program text, kept byte-identical to program.mjs.
const program = `// Keep the first occurrence of every id; drop later repeats entirely.
// Survivors stay exactly as parsed, so no field is lost or altered.
import { readFileSync } from 'node:fs';

const input = JSON.parse(readFileSync(0, 'utf8'));
const alreadyKept = new Set();
const survivors = [];
for (const item of input) {
  if (alreadyKept.has(item.id)) continue;
  alreadyKept.add(item.id);
  survivors.push(item);
}
// Compare ids directly: exact for negatives and large safe integers,
// where subtracting could round two distinct ids to the same value.
survivors.sort((x, y) => (x.id < y.id ? -1 : x.id > y.id ? 1 : 0));
process.stdout.write(JSON.stringify(survivors));
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', program);
