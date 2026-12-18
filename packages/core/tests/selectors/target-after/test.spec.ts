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
        :target-after {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 14,
      message: messages.rejected(
        'selectors.target-after',
        '":target-after" pseudo-class',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:target-after',
      ),
    },
  ],
});
