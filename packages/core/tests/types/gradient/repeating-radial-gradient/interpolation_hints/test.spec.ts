/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 39' }],
  reject: [
    {
      code: stripIndent`
        #id {
          background-image: repeating-radial-gradient(#e66465, 25%, #9198e5 50%);
        }
      `,
      line: 2,
      column: 56,
      endLine: 2,
      endColumn: 59,
      message: messages.rejected(
        'types.gradient.repeating-radial-gradient.interpolation_hints',
        'Interpolation hints for repeating-radial-gradient()',
        'Chrome 39',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-radial-gradient',
      ),
    },
  ],
});
