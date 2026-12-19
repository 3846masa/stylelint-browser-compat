/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 9',
    },
  ],
  reject: [
    {
      code: stripIndent`
        input:placeholder-shown {
        }
      `,
      line: 1,
      column: 6,
      endLine: 1,
      endColumn: 24,
      message: messages.rejected(
        'selectors.placeholder-shown',
        '":placeholder-shown" pseudo-class',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:placeholder-shown',
      ),
    },
  ],
});
