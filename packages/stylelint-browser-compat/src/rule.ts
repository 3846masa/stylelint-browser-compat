import { CompatError, lint, messages, validateOptions } from '@3846masa/css-browser-compat';
import type { StyleSheetLike } from '@3846masa/css-browser-compat';
import * as csstree from '@eslint/css-tree';
import stylelint from 'stylelint';
import type { Rule, RuleMeta } from 'stylelint';

export const ruleName = 'plugin/browser-compat';

export { messages };

export const meta: RuleMeta = {
  url: 'https://github.com/3846masa/css-browser-compat',
};

const rule: Rule<boolean> = (enabled, passedOptions) => {
  return (postcssRoot, postcssResult) => {
    if (!enabled) {
      return;
    }

    const parseOptionsResult = validateOptions(passedOptions);

    const validOptions = stylelint.utils.validateOptions(postcssResult, ruleName, {
      actual: passedOptions,
      optional: true,
      possible: () => parseOptionsResult.success,
    });

    if (!validOptions || !parseOptionsResult.success) {
      return;
    }

    // stylelint computes positions from the original input text, so analyse
    // that same text. Fall back to the current root when it is unavailable.
    const code = postcssRoot.source?.input.css ?? postcssRoot.toString();
    const filename = postcssRoot.source?.input.file;

    try {
      // CSS dialects (e.g. SCSS through a stylelint custom syntax) may contain
      // constructs CSSTree does not know. Recover instead of failing the lint.
      const ast = csstree.parse(code, {
        onParseError: () => {},
        positions: true,
      }) as StyleSheetLike;

      const diagnostics = lint(code, ast, parseOptionsResult.data, filename == null ? {} : { filename });

      for (const diagnostic of diagnostics) {
        stylelint.utils.report({
          endIndex: diagnostic.end,
          index: diagnostic.start,
          message: diagnostic.message,
          node: postcssRoot,
          result: postcssResult,
          ruleName,
        });
      }
    } catch (error) {
      // Expected, input-dependent errors become a file-level warning so one
      // file cannot abort the whole stylelint run.
      if (error instanceof CompatError) {
        postcssResult.warn(error.message, { node: postcssRoot, plugin: ruleName });
        return;
      }
      throw error;
    }
  };
};
rule.messages = messages;
rule.ruleName = ruleName;

export const plugin = stylelint.createPlugin(ruleName, rule);
