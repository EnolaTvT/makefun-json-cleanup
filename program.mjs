// First record per id wins; later duplicates are dropped whole.
// Kept records are the parsed objects untouched, so every field survives.
import { readFileSync } from 'node:fs';

const records = JSON.parse(readFileSync(0, 'utf8'));
const seenIds = new Set();
const kept = [];
for (const record of records) {
  if (seenIds.has(record.id)) continue;
  seenIds.add(record.id);
  kept.push(record);
}
// Exact numeric order, negatives and large safe integers included:
// direct comparisons cannot round the way a subtraction comparator can.
kept.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
process.stdout.write(JSON.stringify(kept));
