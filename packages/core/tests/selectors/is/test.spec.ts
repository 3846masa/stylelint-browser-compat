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
        :is(header, main, footer) p {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 26,
      message: messages.rejected(
        'selectors.is',
        '":is" pseudo-class',
        'Chrome 87',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:is',
      ),
    },
  ],
});
