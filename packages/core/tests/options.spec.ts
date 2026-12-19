import { expect, expectTypeOf, test } from 'vitest';

import { ruleOptionsJsonSchema, validateOptions } from '~/options';
import type { Options } from '~/options';

test('applies defaults', () => {
  expect(validateOptions({})).toEqual({
    data: { allow: { features: [], flagged: false, partialImplementation: false, prefix: true } },
    success: true,
  });
});

test('rejects unknown option keys', () => {
  expect(validateOptions({ browserlist: 'ie 8' }).success).toBe(false);
  expect(validateOptions({ allow: { prefixes: false } }).success).toBe(false);
});

test('the JSON schema disallows unknown option keys', () => {
  expect(JSON.stringify(ruleOptionsJsonSchema)).toContain('"additionalProperties":false');
});

test('the public Options type matches the validated output', () => {
  const result = validateOptions({});
  if (!result.success) throw new Error('expected valid options');
  expectTypeOf(result.data).toEqualTypeOf<Options>();
});
