/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 87',
    },
  ],
  reject: [
    {
      code: stripIndent`
        :not(.foo, .bar) {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 17,
      message: messages.rejected(
        'selectors.not.selector_list',
        '":not" pseudo-class with several selectors',
        'Chrome 87',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:not',
      ),
    },
  ],
});
