/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 68',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-image: conic-gradient(from 45deg, blue, red);
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 58,
      message: messages.rejected(
        'types.gradient.conic-gradient',
        '"conic-gradient()" function',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/conic-gradient',
      ),
    },
  ],
});
