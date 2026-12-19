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
          background-image: repeating-radial-gradient(#e66465 0 25%, #9198e5 50%);
        }
      `,
      line: 2,
      column: 47,
      endLine: 2,
      endColumn: 60,
      message: messages.rejected(
        'types.gradient.repeating-radial-gradient.doubleposition',
        'Double-position color stops for repeating-radial-gradient()',
        'Chrome 70',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-radial-gradient',
      ),
    },
  ],
});
