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
        #id { width: random-item(--x); }
      `,
      line: 1,
      column: 14,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'types.random-item',
        '"random-item()" function',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/random-item',
      ),
    },
  ],
});
