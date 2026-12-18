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
          font-size: clamp(1rem, 2.5vw, 2rem);
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 38,
      message: messages.rejected(
        'types.clamp',
        '"clamp()" function',
        'Chrome 78',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/clamp',
      ),
    },
  ],
});
