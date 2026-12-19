import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: [
          'at-rules.font-palette-values',
          'at-rules.font-palette-values.base-palette',
          'at-rules.font-palette-values.override-colors',
        ],
      },
      browserslist: 'chrome 100',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @font-palette-values --foo {
          font-family: serif;
        }
      `,
      column: 3,
      endColumn: 14,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'at-rules.font-palette-values.font-family',
        '"font-family" descriptor of the @font-palette-values',
        'Chrome 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-palette-values/font-family',
      ),
    },
  ],
});
