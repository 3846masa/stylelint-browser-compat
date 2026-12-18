import css from '@eslint/css';
import { ESLint } from 'eslint';
import { describe, expect, test } from 'vitest';

import eslintPlugin from '../src/eslint';

async function lint(code: string, options: unknown = { browserslist: 'ie 8' }) {
  const eslint = new ESLint({
    overrideConfig: [
      {
        files: ['**/*.css'],
        language: 'css/css',
        plugins: { compat: eslintPlugin, css },
        rules: {
          'compat/browser-compat': ['error', options],
        },
      },
    ],
    overrideConfigFile: true,
  });

  const [result] = await eslint.lintText(code, { filePath: 'test.css' });

  return result?.messages.map((message) => ({
    column: message.column,
    endColumn: message.endColumn,
    endLine: message.endLine,
    line: message.line,
    text: message.message,
  }));
}

describe('@eslint/css adapter', () => {
  test('reports features with their source ranges', async () => {
    await expect(lint('#id {\n  transform: rotate(45deg);\n}\n')).resolves.toEqual([
      {
        column: 3,
        endColumn: 12,
        endLine: 2,
        line: 2,
        text: '"transform" property is not supported in IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform. (featureId: properties.transform)',
      },
      {
        column: 14,
        endColumn: 27,
        endLine: 2,
        line: 2,
        text: '"rotate()" function is not supported in IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/transform-function/rotate. (featureId: types.transform-function.rotate)',
      },
      {
        column: 23,
        endColumn: 26,
        endLine: 2,
        line: 2,
        text: '"deg" unit is not supported in IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/angle. (featureId: types.angle.deg)',
      },
    ]);
  });

  test('rejects invalid options instead of ignoring them', async () => {
    await expect(lint('#id { }', { browserslist: 123 })).rejects.toThrow();
  });

  test('reports browserslist resolution errors', async () => {
    const messages = await lint('#id { }', { browserslist: 'ie 999' });
    expect(messages?.some((message) => message.text.includes('999'))).toBe(true);
  });

  test('reports a query without supported targets', async () => {
    const messages = await lint('#id { }', { browserslist: 'node 20' });
    expect(messages?.some((message) => message.text.includes('No supported browser targets'))).toBe(true);
  });
});
