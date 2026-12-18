import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { describe, expect, test } from 'vitest';

import { createLocator, lint } from '~/core';
import { parseAst } from '~/test_utils';

describe('createLocator', () => {
  test('handles empty input', () => {
    expect(createLocator('').toPosition(0)).toEqual({ column: 0, line: 1 });
  });

  test('handles LF', () => {
    const locator = createLocator('a\nb');
    expect(locator.toPosition(2)).toEqual({ column: 0, line: 2 });
    expect(locator.toPosition(3)).toEqual({ column: 1, line: 2 });
  });

  test('handles CRLF', () => {
    const locator = createLocator('a\r\nb');
    expect(locator.toPosition(3)).toEqual({ column: 0, line: 2 });
  });

  test('handles a lone CR', () => {
    const locator = createLocator('a\rb');
    expect(locator.toPosition(2)).toEqual({ column: 0, line: 2 });
  });

  test('clamps out-of-range offsets', () => {
    const locator = createLocator('ab');
    expect(locator.toPosition(-1)).toEqual({ column: 0, line: 1 });
    expect(locator.toPosition(99)).toEqual({ column: 2, line: 1 });
  });
});

test('resolves the browserslist config from the filename', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'css-compat-'));
  try {
    fs.writeFileSync(path.join(directory, '.browserslistrc'), 'ie 8\n');

    const code = '#id { transform: rotate(45deg); }';
    const diagnostics = lint(
      code,
      parseAst(code) as never,
      {},
      {
        filename: path.join(directory, 'test.css'),
      },
    );

    expect(diagnostics.some((diagnostic) => diagnostic.message.includes('IE 8'))).toBe(true);
  } finally {
    fs.rmSync(directory, { force: true, recursive: true });
  }
});
