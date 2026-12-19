// JSON Cleanup Sprint entry: writes the judged program text to
// /output/entry.txt. The program itself is a Node.js 22 standard-library
// script: one pass with a Set keeps the first record per id, then a
// numeric comparator sorts ascending (negatives and large safe integers
// order correctly, unlike the default lexicographic sort), and every
// field is preserved exactly as parsed.
import fs from 'node:fs';
import path from 'node:path';

const program = `// JSON cleanup: keep the first record per id, sort by ascending
// numeric id, preserve every field exactly as parsed.
let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => { input += chunk; });
process.stdin.on('end', () => {
  const records = input.trim() ? JSON.parse(input) : [];
  const seen = new Set();
  const kept = [];
  for (const record of records) {
    if (!seen.has(record.id)) {
      seen.add(record.id);
      kept.push(record);
    }
  }
  // Numeric comparator: negatives and large safe integers order
  // correctly, unlike the default lexicographic sort.
  kept.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  process.stdout.write(JSON.stringify(kept));
});
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), program);
