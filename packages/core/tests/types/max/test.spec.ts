/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 78',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          width: max(20vw, 400px);
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'types.max',
        '"max()" function',
        'Chrome 78',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/max',
      ),
    },
  ],
});
