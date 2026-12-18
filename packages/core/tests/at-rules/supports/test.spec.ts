/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 27',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @supports (display: grid) {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 10,
      message: messages.rejected(
        'at-rules.supports',
        '"@supports" at rules',
        'Chrome 27',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@supports',
      ),
    },
  ],
});
