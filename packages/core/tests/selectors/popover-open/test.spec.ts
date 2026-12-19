import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 113' }],
  reject: [
    {
      code: stripIndent`
        :popover-open {
        }
      `,
      column: 1,
      endColumn: 14,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'selectors.popover-open',
        '":popover-open" pseudo-class',
        'Chrome 113',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:popover-open',
      ),
    },
  ],
});
