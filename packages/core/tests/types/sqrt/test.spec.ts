import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 119' }],
  reject: [
    {
      code: stripIndent`
        #id {
          width: sqrt(1px);
        }
      `,
      column: 10,
      endColumn: 19,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'types.sqrt',
        '"sqrt()" function',
        'Chrome 119',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/sqrt',
      ),
    },
  ],
});
