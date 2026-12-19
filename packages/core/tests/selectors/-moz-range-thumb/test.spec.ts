/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 20',
    },
  ],
  reject: [
    {
      code: stripIndent`
        input[type=range]::-moz-range-thumb {
        }
      `,
      line: 1,
      column: 18,
      endLine: 1,
      endColumn: 36,
      message: messages.rejected(
        'selectors.-moz-range-thumb',
        '"::-moz-range-thumb" pseudo-element',
        'Firefox 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-moz-range-thumb',
      ),
    },
  ],
});
