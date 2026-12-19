/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 7',
    },
  ],
  reject: [
    {
      code: stripIndent`
        input:active {
        }
      `,
      line: 1,
      column: 6,
      endLine: 1,
      endColumn: 13,
      message: messages.rejected(
        'selectors.active.non_a_elements',
        '":active" pseudo-class with the non-anchor tag',
        'IE 7',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:active',
      ),
    },
    {
      code: stripIndent`
        input.class:active {
        }
      `,
      line: 1,
      column: 12,
      endLine: 1,
      endColumn: 19,
      message: messages.rejected(
        'selectors.active.non_a_elements',
        '":active" pseudo-class with the non-anchor tag',
        'IE 7',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:active',
      ),
    },
  ],
});
