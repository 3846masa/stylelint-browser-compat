/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'safari 15.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        a:has(> img) {
        }
      `,
      line: 1,
      column: 2,
      endLine: 1,
      endColumn: 13,
      message: messages.rejected(
        'selectors.has',
        '":has" pseudo-class',
        'Safari 15.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has',
      ),
    },
  ],
});
