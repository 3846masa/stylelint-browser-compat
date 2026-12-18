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
        #id { top: anchor(--x); }
      `,
      line: 1,
      column: 12,
      endLine: 1,
      endColumn: 23,
      message: messages.rejected(
        'types.anchor',
        '"anchor()" function',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/anchor',
      ),
    },
  ],
});
