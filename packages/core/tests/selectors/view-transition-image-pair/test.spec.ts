import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 108' }],
  reject: [
    {
      code: stripIndent`
        :view-transition-image-pair {
        }
      `,
      column: 1,
      endColumn: 28,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'selectors.view-transition-image-pair',
        '":view-transition-image-pair" pseudo-class',
        'Chrome 108',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::view-transition-image-pair',
      ),
    },
  ],
});
