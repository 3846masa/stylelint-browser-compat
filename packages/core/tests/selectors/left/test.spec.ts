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
        :left {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 6,
      message: messages.rejected(
        'selectors.left',
        '":left" pseudo-class',
        'Firefox 30',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:left',
      ),
    },
  ],
});
