/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 9',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-image: linear-gradient(45deg, blue, red);
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 54,
      message: messages.rejected(
        'types.gradient.linear-gradient',
        '"linear-gradient()" function',
        'Chrome 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/linear-gradient',
      ),
    },
  ],
});
