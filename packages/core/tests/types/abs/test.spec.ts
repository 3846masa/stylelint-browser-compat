import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 137' }],
  reject: [
    {
      code: stripIndent`
        #id {
          width: abs(1px);
        }
      `,
      column: 10,
      endColumn: 18,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'types.abs',
        '"abs()" function',
        'Chrome 137',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/abs',
      ),
    },
  ],
});
