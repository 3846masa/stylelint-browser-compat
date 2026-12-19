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
        p:first-of-type {
        }
      `,
      line: 1,
      column: 2,
      endLine: 1,
      endColumn: 16,
      message: messages.rejected(
        'selectors.first-of-type',
        '":first-of-type" pseudo-class',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:first-of-type',
      ),
    },
  ],
});
