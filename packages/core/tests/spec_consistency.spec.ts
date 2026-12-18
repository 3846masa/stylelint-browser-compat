import fs from 'node:fs';
import path from 'node:path';

import { expect, test } from 'vitest';

const root = import.meta.dirname;
const limitations = fs.readFileSync(path.resolve(import.meta.dirname, '../LIMITATIONS.md'), 'utf8');

function walk(directory: string, name = 'test.spec.ts'): string[] {
  const files: string[] = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      for (const file of walk(full, name)) {
        files.push(file);
      }
    } else if (entry.name === name) {
      files.push(full);
    }
  }
  return files;
}

function bcdPath(file: string): string {
  return path.relative(root, path.dirname(file)).split(path.sep).join('.');
}

function expectedFeatureIds(text: string): string[] {
  return [...text.matchAll(/messages\.(?:partiallySupported|rejected)\(\s*'([^']+)'/g)].map(
    (match) => match[1] as string,
  );
}

function isRelated(id: string, bcd: string): boolean {
  return (
    id === bcd ||
    id.startsWith(`${bcd}.`) ||
    bcd.startsWith(`${id}.`) ||
    id.startsWith(`${bcd}_`) ||
    bcd.startsWith(`${id}_`)
  );
}

const acceptOnly = new Set<string>();
const unrelatedRejects: Array<{ bcd: string; file: string; ids: string[] }> = [];

for (const file of walk(root)) {
  const bcd = bcdPath(file);
  const ids = expectedFeatureIds(fs.readFileSync(file, 'utf8'));

  if (ids.length === 0) {
    acceptOnly.add(bcd);
  } else if (!ids.some((id) => isRelated(id, bcd))) {
    unrelatedRejects.push({ bcd, file: path.relative(root, file), ids: [...new Set(ids)] });
  }
}

test('reject specs test their own BCD area', () => {
  expect(unrelatedRejects).toEqual([]);
});

test('skip specs are empty placeholders without a real spec', () => {
  for (const file of walk(root, 'test.skip.spec.ts')) {
    expect(fs.statSync(file).size).toBe(0);
    expect(fs.existsSync(path.join(path.dirname(file), 'test.spec.ts'))).toBe(false);
  }
});

test('LIMITATIONS lists only accept-only specs and the right count', () => {
  const start = limitations.indexOf('## Features covered by accept tests only');
  expect(start).toBeGreaterThanOrEqual(0);

  const section = limitations.slice(start);
  const nextHeading = section.indexOf('\n## ', 4);
  const acceptSection = nextHeading === -1 ? section : section.slice(0, nextHeading);

  const listed = [...acceptSection.matchAll(/`([^`]+)`/g)]
    .map((match) => match[1] as string)
    .filter((id) => id.includes('.'));

  expect(listed.filter((id) => !acceptOnly.has(id))).toEqual([]);
  const listedSet = new Set(listed);
  expect([...acceptOnly].filter((id) => !listedSet.has(id))).toEqual([]);

  const count = /All (\d+) entries/.exec(acceptSection)?.[1];
  expect(Number(count)).toBe(acceptOnly.size);
});
