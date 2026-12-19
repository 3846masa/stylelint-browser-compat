import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['at-rules.supports'],
      },
      browserslist: 'chrome 100',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @supports font-format(woff2) {
          a {
            color: red;
          }
        }
      `,
      column: 11,
      endColumn: 29,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.supports.font-format',
        '"font-format()" function in @supports',
        'Chrome 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@supports',
      ),
    },
  ],
});
