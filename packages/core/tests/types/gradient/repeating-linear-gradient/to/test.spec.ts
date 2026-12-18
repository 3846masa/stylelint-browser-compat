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
          background-image: repeating-linear-gradient(to left top, blue, red 40px);
        }
      `,
      line: 2,
      column: 47,
      endLine: 2,
      endColumn: 58,
      message: messages.rejected(
        'types.gradient.repeating-linear-gradient.to',
        '"to" keyword for repeating-linear-gradient()',
        'Chrome 25',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-linear-gradient',
      ),
    },
  ],
});
