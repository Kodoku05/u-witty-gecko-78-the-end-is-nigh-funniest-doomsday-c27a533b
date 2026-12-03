import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "Tuesday 29 February 2028: the leap day was only a free trial, and the dinosaur with the admin password is in a museum.";
const length = [...entry].length;
if (length < 1 || length > 200 || /[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error('Entry must be one line of 1–200 Unicode code points.');
}
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(output, { recursive: true });
writeFileSync(join(output, 'entry.txt'), entry, 'utf8');
