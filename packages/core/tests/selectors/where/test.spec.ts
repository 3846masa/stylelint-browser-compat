/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 87',
    },
  ],
  reject: [
    {
      code: stripIndent`
        :where(header, main, footer) {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 29,
      message: messages.rejected(
        'selectors.where',
        '":where" pseudo-class',
        'Chrome 87',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:where',
      ),
    },
  ],
});
