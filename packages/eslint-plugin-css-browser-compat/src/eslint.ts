import { CompatError, createLocator, lint, ruleOptionsJsonSchema, validateOptions } from '@3846masa/css-browser-compat';
import type { StyleSheetLike } from '@3846masa/css-browser-compat';
import type { Rule } from 'eslint';

export const ruleName = 'browser-compat';

const rule: Rule.RuleModule = {
  create(context) {
    const code = context.sourceCode.text;

    return {
      StyleSheet() {
        const parseOptionsResult = validateOptions(context.options[0]);
        if (!parseOptionsResult.success) {
          throw new Error(`Invalid options for ${ruleName}: ${parseOptionsResult.error}`);
        }

        const locator = createLocator(code);
        const filename = context.filename.startsWith('<') ? null : context.filename;

        let diagnostics: ReturnType<typeof lint>;
        try {
          diagnostics = lint(code, context.sourceCode.ast as unknown as StyleSheetLike, parseOptionsResult.data, {
            ...(filename == null ? {} : { filename }),
          });
        } catch (error) {
          if (error instanceof CompatError) {
            context.report({
              loc: {
                end: { column: 1, line: 1 },
                start: { column: 1, line: 1 },
              },
              message: error.message,
            });
            return;
          }
          throw error;
        }

        for (const diagnostic of diagnostics) {
          const start = locator.toPosition(diagnostic.start);
          const end = locator.toPosition(diagnostic.end);

          context.report({
            loc: {
              end: { column: end.column + 1, line: end.line },
              start: { column: start.column + 1, line: start.line },
            },
            message: diagnostic.message,
          });
        }
      },
    };
  },
  meta: {
    docs: {
      description: 'Detect compatibility of CSS features against the target browsers.',
      url: 'https://github.com/3846masa/css-browser-compat',
    },
    schema: [ruleOptionsJsonSchema],
    type: 'problem',
  },
};

export const eslintPlugin = {
  rules: {
    [ruleName]: rule,
  },
};

export default eslintPlugin;
