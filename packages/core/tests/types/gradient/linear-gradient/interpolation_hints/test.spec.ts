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
          background-image: linear-gradient(45deg, blue, 25%, red);
        }
      `,
      line: 2,
      column: 50,
      endLine: 2,
      endColumn: 53,
      message: messages.rejected(
        'types.gradient.linear-gradient.interpolation_hints',
        'Interpolation hints for linear-gradient()',
        'Chrome 39',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/linear-gradient',
      ),
    },
  ],
});
