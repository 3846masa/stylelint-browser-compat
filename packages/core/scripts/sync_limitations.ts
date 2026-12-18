import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const packageRoot = path.resolve(import.meta.dirname, '..');
const testsRoot = path.join(packageRoot, 'tests');
const limitationsPath = path.join(packageRoot, 'LIMITATIONS.md');
const check = process.argv.includes('--check');

const files: string[] = [];
(function walk(directory: string): void {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name === 'test.spec.ts') files.push(full);
  }
})(testsRoot);

const acceptOnly = new Set<string>();
for (const file of files) {
  const bcd = path.relative(testsRoot, path.dirname(file)).split(path.sep).join('.');
  if (!/messages\.(?:partiallySupported|rejected)\(/.test(fs.readFileSync(file, 'utf8'))) acceptOnly.add(bcd);
}

const text = fs.readFileSync(limitationsPath, 'utf8');
const start = text.indexOf('## Features covered by accept tests only');
if (start === -1) throw new Error('accept-only section not found in LIMITATIONS.md');
const nextHeading = text.indexOf('\n## ', start + 4);
const end = nextHeading === -1 ? text.length : nextHeading;
const section = text.slice(start, end);

const kept: string[] = [];
for (const line of section.split('\n')) {
  const id = /^- `([^`]+)`$/.exec(line)?.[1];
  if (id == null || acceptOnly.has(id)) kept.push(line);
}

const listed = new Set<string>();
for (const line of kept) {
  const id = /^- `([^`]+)`$/.exec(line)?.[1];
  if (id != null) listed.add(id);
}

const missing = [...acceptOnly].filter((id) => !listed.has(id)).sort();
const stale = [...listed].filter((id) => !acceptOnly.has(id)).sort();
const expectedCount = /All (\d+) entries/.exec(section)?.[1];

if (check) {
  let failed = false;
  if (missing.length > 0) {
    failed = true;
    console.error(`Missing from LIMITATIONS.md:\n${missing.map((id) => `  - ${id}`).join('\n')}`);
  }
  if (stale.length > 0) {
    failed = true;
    console.error(`Stale in LIMITATIONS.md:\n${stale.map((id) => `  - ${id}`).join('\n')}`);
  }
  if (expectedCount != null && Number(expectedCount) !== acceptOnly.size) {
    failed = true;
    console.error(`Expected "All ${String(acceptOnly.size)} entries", found "All ${expectedCount} entries".`);
  }
  if (failed) {
    console.error('\nRun `node packages/core/scripts/sync_limitations.ts` to update the list.');
    process.exitCode = 1;
  } else {
    console.log('LIMITATIONS.md is in sync with the accept-only specs.');
  }
} else {
  let nextSection = kept.join('\n').replace(/All \d+ entries/, `All ${String(acceptOnly.size)} entries`);
  if (missing.length > 0) {
    nextSection += `\n### Other features without a rejecting case\n\n${missing.map((id) => `- \`${id}\``).join('\n')}\n`;
  }
  fs.writeFileSync(limitationsPath, text.slice(0, start) + nextSection + text.slice(end));
  console.log(
    `accept-only: ${String(acceptOnly.size)}, added: ${String(missing.length)}, removed: ${String(stale.length)}`,
  );
}
