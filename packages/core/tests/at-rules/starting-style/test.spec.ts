import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 100',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @starting-style {
          .a {
            opacity: 0;
          }
        }
      `,
      column: 1,
      endColumn: 16,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.starting-style',
        '"@starting-style" at rules',
        'Chrome 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@starting-style',
      ),
    },
  ],
});
