/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'op_mob 12',
    },
  ],
  reject: [
    {
      code: stripIndent`
        a:link {
        }
      `,
      line: 1,
      column: 2,
      endLine: 1,
      endColumn: 7,
      message: messages.rejected(
        'selectors.link',
        '":link" pseudo-class',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:link',
      ),
    },
  ],
});
