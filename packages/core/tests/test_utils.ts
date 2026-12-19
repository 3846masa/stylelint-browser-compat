import * as eslintCssTree from '@eslint/css-tree';
import { expect, test } from 'vitest';

import { createLocator, lint } from '~/core';
import type { StyleSheetLike } from '~/core';

type AstParser = {
  parse: (input: string, options: Record<string, unknown>) => unknown;
};

export function parseAst(code: string): unknown {
  const parser = eslintCssTree as unknown as AstParser;
  return parser.parse(code, { onParseError: () => {}, positions: true });
}

type TestCase = {
  code: string;
  column?: number;
  endColumn?: number;
  endLine?: number;
  line?: number;
  message?: string;
};

type TestRuleConfig = {
  accept?: TestCase[];
  config: [boolean, ...unknown[]];
  reject?: TestCase[];
  ruleName?: string;
};

type TestRuleParams = {
  plugins?: unknown[];
};

type Warning = {
  column: number;
  endColumn: number;
  endLine: number;
  featureId: string;
  line: number;
  message: string;
};

function toWarnings(code: string, options: unknown): Warning[] {
  const diagnostics = lint(code, parseAst(code) as StyleSheetLike, options);
  const locator = createLocator(code);

  return diagnostics.map((diagnostic) => {
    const start = locator.toPosition(diagnostic.start);
    const end = locator.toPosition(diagnostic.end);
    return {
      column: start.column + 1,
      endColumn: end.column + 1,
      endLine: end.line,
      featureId: diagnostic.featureId,
      line: start.line,
      message: diagnostic.message,
    };
  });
}

/**
 * A small replacement for jest-preset-stylelint's testRule that exercises the
 * linter-independent core instead of stylelint.
 */
export function getTestRule(_params: TestRuleParams = {}) {
  return function testRule({ accept = [], config, reject = [] }: TestRuleConfig): void {
    const options = config[1] ?? {};

    for (const item of accept) {
      test(`accept: ${item.code.trim().slice(0, 80)}`, () => {
        expect(toWarnings(item.code, options)).toEqual([]);
      });
    }

    const rejectGroups = new Map<string, TestCase[]>();
    for (const item of reject) {
      const group = rejectGroups.get(item.code) ?? [];
      group.push(item);
      rejectGroups.set(item.code, group);
    }

    for (const [code, items] of rejectGroups) {
      test(`reject: ${code.trim().slice(0, 80)}`, () => {
        const warnings = toWarnings(code, options);

        expect(warnings).toHaveLength(items.length);

        const matched = new Set<number>();
        for (const item of items) {
          const expected = {
            column: item.column,
            endColumn: item.endColumn,
            endLine: item.endLine,
            line: item.line,
            message: item.message,
          };
          const actualIndex = warnings.findIndex(
            (warning, index) => warning.message === item.message && !matched.has(index),
          );
          if (actualIndex < 0) {
            throw new Error(
              `Missing warning:\n  expected: ${JSON.stringify(expected)}\n  actual: ${JSON.stringify(warnings, null, 2)}`,
            );
          }
          matched.add(actualIndex);
          expect(warnings[actualIndex]).toMatchObject(expected);

          const expectedFeatureId = item.message ? /\(featureId: ([^)]+)\)$/.exec(item.message)?.[1] : null;
          if (expectedFeatureId != null) {
            expect(warnings[actualIndex]?.featureId).toBe(expectedFeatureId);
          }
        }
      });
    }
  };
}
