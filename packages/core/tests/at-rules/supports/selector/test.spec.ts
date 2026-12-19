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
      browserslist: 'chrome 80',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @supports selector(:has(a)) {
          a {
            color: red;
          }
        }
      `,
      column: 11,
      endColumn: 28,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.supports.selector',
        '"selector()" function in @supports',
        'Chrome 80',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@supports',
      ),
    },
  ],
});
