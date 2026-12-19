/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        p:first-child {
        }
      `,
      line: 1,
      column: 2,
      endLine: 1,
      endColumn: 14,
      message: messages.rejected(
        'selectors.first-child',
        '":first-child" pseudo-class',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:first-child',
      ),
    },
  ],
});
