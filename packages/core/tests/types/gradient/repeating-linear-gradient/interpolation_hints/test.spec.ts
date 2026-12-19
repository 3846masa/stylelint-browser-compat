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
          background-image: repeating-linear-gradient(45deg, blue, 25px, red 50px);
        }
      `,
      line: 2,
      column: 60,
      endLine: 2,
      endColumn: 64,
      message: messages.rejected(
        'types.gradient.repeating-linear-gradient.interpolation_hints',
        'Interpolation hints for repeating-linear-gradient()',
        'Chrome 39',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-linear-gradient',
      ),
    },
  ],
});
