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
          'at-rules.font-palette-values.font-family',
        ],
      },
      browserslist: 'chrome 100',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @font-palette-values --foo {
          override-colors: 0 red;
        }
      `,
      column: 3,
      endColumn: 18,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'at-rules.font-palette-values.override-colors',
        '"override-colors" descriptor of the @font-palette-values',
        'Chrome 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-palette-values/override-colors',
      ),
    },
  ],
});
