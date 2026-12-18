/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        :right {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 7,
      message: messages.rejected(
        'selectors.right',
        '":right" pseudo-class',
        'Firefox 30',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:right',
      ),
    },
  ],
});
