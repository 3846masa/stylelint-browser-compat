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
          'at-rules.font-palette-values.font-family',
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
      column: 1,
      endColumn: 21,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.font-palette-values',
        '"@font-palette-values" at rules',
        'Chrome 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-palette-values',
      ),
    },
  ],
});
