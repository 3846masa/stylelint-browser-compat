import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 124' }],
  reject: [
    {
      code: stripIndent`
        :state {
        }
      `,
      column: 1,
      endColumn: 7,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'selectors.state',
        '":state" pseudo-class',
        'Chrome 124',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:state',
      ),
    },
  ],
});
