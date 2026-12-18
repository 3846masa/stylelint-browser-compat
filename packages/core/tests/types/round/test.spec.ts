import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 124' }],
  reject: [
    {
      code: stripIndent`
        #id {
          width: round(1px);
        }
      `,
      column: 10,
      endColumn: 20,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'types.round',
        '"round()" function',
        'Chrome 124',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/round',
      ),
    },
  ],
});
