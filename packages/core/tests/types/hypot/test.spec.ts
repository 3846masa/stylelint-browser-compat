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
          width: hypot(1px);
        }
      `,
      column: 10,
      endColumn: 20,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'types.hypot',
        '"hypot()" function',
        'Chrome 119',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/hypot',
      ),
    },
  ],
});
