import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 112' }],
  reject: [
    {
      code: stripIndent`
        #id {
          width: linear(1px);
        }
      `,
      column: 10,
      endColumn: 21,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'types.easing-function.linear-function',
        '"linear()" function',
        'Chrome 112',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function/linear',
      ),
    },
  ],
});
