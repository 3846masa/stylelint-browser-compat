import stylelint from 'stylelint';
import { describe, expect, test } from 'vitest';

import { plugin } from '../src/rule';

function lintRaw(code: string, options: unknown = { browserslist: 'ie 8' }) {
  return stylelint.lint({
    code,
    config: {
      plugins: [plugin],
      rules: {
        'plugin/browser-compat': [true, options],
      },
    },
  });
}

async function lint(code: string, options: unknown = { browserslist: 'ie 8' }) {
  const result = await lintRaw(code, options);

  return result.results[0]?.warnings.map((warning) => ({
    column: warning.column,
    endColumn: warning.endColumn,
    endLine: warning.endLine,
    line: warning.line,
    text: warning.text.replace(' (plugin/browser-compat)', ''),
  }));
}

describe('stylelint adapter', () => {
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

  test('handles implicit CSS nesting', async () => {
    const warnings = await lint('a {\n  .b {\n    transform: rotate(1deg);\n  }\n}\n');
    expect(warnings?.some((warning) => warning.text.includes('featureId: properties.transform'))).toBe(true);
  });

  test('keeps declarations after a nested rule', async () => {
    const warnings = await lint('a {\n  .b { }\n  transform: rotate(1deg);\n}\n');
    expect(warnings?.some((warning) => warning.text.includes('featureId: properties.transform'))).toBe(true);
  });

  test('reports invalid options', async () => {
    const result = await lintRaw('#id { }', { browserslist: 123 });
    const invalidOptions = result.results[0]?.invalidOptionWarnings ?? [];
    expect(invalidOptions.some((warning) => warning.text.includes('Invalid option'))).toBe(true);
  });

  test('reports browserslist resolution errors as a warning', async () => {
    const warnings = await lint('#id { }', { browserslist: 'ie 999' });
    expect(warnings?.some((warning) => warning.text.includes('999'))).toBe(true);
  });

  test('reports a query without supported targets as a warning', async () => {
    const warnings = await lint('#id { }', { browserslist: 'node 20' });
    expect(warnings?.some((warning) => warning.text.includes('No supported browser targets'))).toBe(true);
  });
});
