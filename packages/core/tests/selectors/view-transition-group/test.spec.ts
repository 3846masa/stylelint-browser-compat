import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 108' }],
  reject: [
    {
      code: stripIndent`
        :view-transition-group {
        }
      `,
      column: 1,
      endColumn: 23,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'selectors.view-transition-group',
        '":view-transition-group" pseudo-class',
        'Chrome 108',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::view-transition-group',
      ),
    },
  ],
});
