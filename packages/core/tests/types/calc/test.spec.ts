/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 18',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          width: calc(10px + 100px);
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'types.calc',
        '"calc()" function',
        'Chrome 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc',
      ),
    },
  ],
});
