/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        span:nth-last-of-type(2n+1) {
        }
      `,
      line: 1,
      column: 5,
      endLine: 1,
      endColumn: 28,
      message: messages.rejected(
        'selectors.nth-last-of-type',
        '":nth-last-of-type" pseudo-class',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:nth-last-of-type',
      ),
    },
  ],
});
