/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 25' }],
  reject: [
    {
      code: stripIndent`
        #id {
          background-image: repeating-linear-gradient(0, blue, red);
        }
      `,
      line: 2,
      column: 47,
      endLine: 2,
      endColumn: 48,
      message: messages.rejected(
        'types.gradient.repeating-linear-gradient.unitless_0_angle',
        'Unitless 0 angle for repeating-linear-gradient()',
        'Chrome 25',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-linear-gradient',
      ),
    },
  ],
});
