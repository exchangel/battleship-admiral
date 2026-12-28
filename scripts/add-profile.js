// adds a special captain to src/data/profiles.js.
//   node scripts/add-profile.js "name" spyglass roast:school badge:crown
// only the hash of the name is written, never the name itself.
import { readFile, writeFile } from 'node:fs/promises';
import { hashName } from '../src/story/profiles.js';

const [name, ...flags] = process.argv.slice(2);
if (!name || !flags.length) {
  console.error('usage: node scripts/add-profile.js "<name>" [spyglass] [roast:<id>] [badge:crown|anchor|star]');
  process.exit(1);
}

const profile = {};
for (const flag of flags) {
  const [key, value] = flag.split(':');
  if (key === 'spyglass') profile.spyglass = true;
  else if (key === 'roast' && value) profile.roast = value;
  else if (key === 'badge' && ['crown', 'anchor', 'star'].includes(value)) profile.badge = value;
  else {
    console.error(`unknown power: ${flag}`);
    process.exit(1);
  }
}

const file = new URL('../src/data/profiles.js', import.meta.url);
const source = await readFile(file, 'utf8');
const hash = await hashName(name);
if (source.includes(hash)) {
  console.error('this name is already in the list');
  process.exit(1);
}
const fields = Object.entries(profile).map(
  ([key, value]) => `${key}: ${typeof value === 'string' ? `'${value}'` : value}`,
);
const entry = `  '${hash}': { ${fields.join(', ')} },\n`;
await writeFile(file, source.replace('export const PROFILES = {\n', `export const PROFILES = {\n${entry}`));
console.log(`added ${hash.slice(0, 12)}… with ${flags.join(', ')}`);
