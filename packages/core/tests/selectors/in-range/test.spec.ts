/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 28',
    },
  ],
  reject: [
    {
      code: stripIndent`
        input:in-range {
        }
      `,
      line: 1,
      column: 6,
      endLine: 1,
      endColumn: 15,
      message: messages.rejected(
        'selectors.in-range',
        '":in-range" pseudo-class',
        'Firefox 28',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:in-range',
      ),
    },
  ],
});
