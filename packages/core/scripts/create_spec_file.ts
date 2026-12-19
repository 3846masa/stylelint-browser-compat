import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

import bcd from '@mdn/browser-compat-data' with { type: 'json' };
import type { Identifier } from '@mdn/browser-compat-data';

const check = process.argv.includes('--check');
const problems: string[] = [];

/**
 * Create empty spec files for each MDN compat data entry.
 */
function createSpecFile(identifier: Identifier, cwd: string): void {
  for (const key of Object.keys(identifier)) {
    const target = (identifier as Record<string, unknown>)[key];
    if (target == null || key === '__compat') {
      continue;
    }
    const entry = target as Identifier;
    const hasCompat = entry.__compat != null;
    const filePath = path.resolve(cwd, `./${key}/test.spec.ts`);
    if (hasCompat && !fs.existsSync(filePath)) {
      const skipFilePath = path.resolve(cwd, `./${key}/test.skip.spec.ts`);
      if (fs.existsSync(skipFilePath)) {
        if (check) {
          problems.push(`Unimplemented spec: ${path.relative(root, skipFilePath)}`);
        }
      } else if (check) {
        problems.push(`Missing spec file: ${path.relative(root, filePath)}`);
      } else {
        fs.mkdirSync(path.dirname(skipFilePath), { recursive: true });
        fs.writeFileSync(skipFilePath, '');
      }
    }
    createSpecFile(entry, path.resolve(cwd, `./${key}/`));
  }
}

/**
 * Collect every compat data path, e.g. `properties.align-content.start`.
 */
function collectPaths(identifier: Identifier, paths: Set<string>, prefix: string[] = []): void {
  for (const key of Object.keys(identifier)) {
    if (key === '__compat') {
      continue;
    }
    const target = (identifier as Record<string, unknown>)[key];
    if (target == null) {
      continue;
    }
    const entry = target as Identifier;
    const segments = [...prefix, key];
    if (entry.__compat != null) {
      paths.add(segments.join('.'));
    }
    collectPaths(entry, paths, segments);
  }
}

/**
 * Remove empty skip placeholders whose entry no longer exists in the compat
 * data, and report test files that point at removed entries.
 */
function pruneSpecFile(cwd: string, paths: Set<string>, prefix: string[] = []): void {
  if (!fs.existsSync(cwd)) {
    return;
  }

  for (const entry of fs.readdirSync(cwd, { withFileTypes: true })) {
    const full = path.join(cwd, entry.name);
    if (entry.isDirectory()) {
      pruneSpecFile(full, paths, [...prefix, entry.name]);
      if (!check && fs.readdirSync(full).length === 0) {
        fs.rmdirSync(full);
      }
      continue;
    }
    if (paths.has(prefix.join('.'))) {
      continue;
    }
    if (entry.name === 'test.skip.spec.ts' && fs.statSync(full).size === 0) {
      if (check) {
        problems.push(`Stale skip spec: ${path.relative(root, full)}`);
      } else {
        fs.rmSync(full);
      }
    } else if (entry.name === 'test.spec.ts') {
      const message = `Stale test file (not in compat data): ${path.relative(root, full)}`;
      if (check) {
        problems.push(message);
      } else {
        console.warn(message);
      }
    }
  }
}

const root = path.resolve(import.meta.dirname, '../tests/');
createSpecFile(bcd.css, root);

const paths = new Set<string>();
collectPaths(bcd.css, paths);
pruneSpecFile(root, paths);

if (check) {
  for (const problem of problems) {
    console.error(problem);
  }
  if (problems.length > 0) {
    console.error(
      `\n${String(problems.length)} spec file problem(s). Run \`node scripts/create_spec_file.ts\` to create placeholders, then implement the missing specs.`,
    );
    process.exitCode = 1;
  } else {
    console.log('Spec files are in sync with the compat data.');
  }
}
