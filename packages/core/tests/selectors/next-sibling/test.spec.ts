import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ie 6' }],
  reject: [
    {
      code: stripIndent`
        a + b {
        }
      `,
      column: 3,
      endColumn: 4,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'selectors.next-sibling',
        'Next-sibling combinator',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Next-sibling_combinator',
      ),
    },
  ],
});
