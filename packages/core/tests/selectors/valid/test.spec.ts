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
        input:valid {
        }
      `,
      line: 1,
      column: 6,
      endLine: 1,
      endColumn: 12,
      message: messages.rejected(
        'selectors.valid',
        '":valid" pseudo-class',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:valid',
      ),
    },
  ],
});
