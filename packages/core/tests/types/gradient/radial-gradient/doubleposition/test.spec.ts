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
          background-image: radial-gradient(#e66465 0 50%, #9198e5);
        }
      `,
      line: 2,
      column: 37,
      endLine: 2,
      endColumn: 50,
      message: messages.rejected(
        'types.gradient.radial-gradient.doubleposition',
        'Double-position color stops for radial-gradient()',
        'Chrome 70',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/radial-gradient',
      ),
    },
  ],
});
