import { z } from 'zod';

import { CompatError } from '~/errors';

export type Options = {
  allow: {
    features: string[];
    flagged: boolean;
    partialImplementation: boolean;
    prefix: boolean;
  };
  browserslist?: string | string[] | undefined;
};

const ruleOptionsSchema = z
  .strictObject({
    allow: z
      .strictObject({
        features: z.array(z.string()).default(() => []),
        flagged: z.boolean().default(false),
        partialImplementation: z.boolean().default(false),
        prefix: z.boolean().default(true),
      })
      .prefault({}),
    browserslist: z.union([z.string(), z.array(z.string())]).optional(),
  })
  .prefault({});

/**
 * JSON Schema for the rule options, for linters that validate configuration
 * themselves (e.g. ESLint's `meta.schema`).
 */
export const ruleOptionsJsonSchema: Readonly<Record<string, unknown>> = Object.freeze(
  z.toJSONSchema(ruleOptionsSchema, { io: 'input' }),
);

export type ValidateOptionsResult = { data: Options; success: true } | { error: string; success: false };

/**
 * Validate rule options without exposing the underlying zod schema (and its
 * types) in the public API.
 */
export function validateOptions(input: unknown): ValidateOptionsResult {
  const result = ruleOptionsSchema.safeParse(input);
  if (!result.success) {
    return { error: result.error.message, success: false };
  }
  return { data: result.data, success: true };
}

export function parseOptions(input: unknown): Options {
  const result = validateOptions(input);
  if (!result.success) {
    throw new CompatError('INVALID_OPTIONS', `Invalid options: ${result.error}`);
  }
  return result.data;
}
