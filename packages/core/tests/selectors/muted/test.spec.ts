import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 157' }],
  reject: [
    {
      code: stripIndent`
        :muted {
        }
      `,
      column: 1,
      endColumn: 7,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'selectors.muted',
        '":muted" pseudo-class',
        'Chrome 157',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:muted',
      ),
    },
  ],
});
