import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 132' }],
  reject: [
    {
      code: stripIndent`
        :open {
        }
      `,
      column: 1,
      endColumn: 6,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'selectors.open',
        '":open" pseudo-class',
        'Chrome 132',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:open',
      ),
    },
  ],
});
