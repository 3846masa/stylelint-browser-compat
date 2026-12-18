import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 110' }],
  reject: [
    {
      code: stripIndent`
        #id {
          width: cos(1px);
        }
      `,
      column: 10,
      endColumn: 18,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'types.cos',
        '"cos()" function',
        'Chrome 110',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/cos',
      ),
    },
  ],
});
