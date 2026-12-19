/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 70' }],
  reject: [
    {
      code: stripIndent`
        #id {
          background-image: linear-gradient(45deg, blue 25% 50%, red);
        }
      `,
      line: 2,
      column: 44,
      endLine: 2,
      endColumn: 56,
      message: messages.rejected(
        'types.gradient.linear-gradient.doubleposition',
        'Double-position color stops for linear-gradient()',
        'Chrome 70',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/linear-gradient',
      ),
    },
  ],
});
