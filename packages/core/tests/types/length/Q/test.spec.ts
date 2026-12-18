/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 62',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          width: 1Q;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 12,
      message: messages.rejected(
        'types.length.Q',
        '"Q" unit',
        'Chrome 62',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length',
      ),
    },
    {
      code: stripIndent`
        #id {
          width: 1q;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 12,
      message: messages.rejected(
        'types.length.Q',
        '"q" unit',
        'Chrome 62',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length',
      ),
    },
  ],
});
