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
        input[type="checkbox"]:checked {
        }
      `,
      line: 1,
      column: 23,
      endLine: 1,
      endColumn: 31,
      message: messages.rejected(
        'selectors.checked',
        '":checked" pseudo-class',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:checked',
      ),
    },
  ],
});
