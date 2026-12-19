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
          background-image: repeating-linear-gradient(blue 0 20px, red 40px);
        }
      `,
      line: 2,
      column: 47,
      endLine: 2,
      endColumn: 58,
      message: messages.rejected(
        'types.gradient.repeating-linear-gradient.doubleposition',
        'Double-position color stops for repeating-linear-gradient()',
        'Chrome 70',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-linear-gradient',
      ),
    },
  ],
});
