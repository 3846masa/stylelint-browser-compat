/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 121' }],
  reject: [
    {
      code: stripIndent`
        #id {
          color: oklab(from red l a b);
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'types.color.oklab.relative_syntax',
        'Relative color syntax of oklab()',
        'Chrome 121',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/oklab',
      ),
    },
  ],
});
