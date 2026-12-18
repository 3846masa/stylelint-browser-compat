/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'safari 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        :nth-child(2n of .text) {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 24,
      message: messages.rejected(
        'selectors.nth-child.of_syntax',
        '"of" syntax of :nth-child pseudo-class',
        'Safari 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:nth-child',
      ),
    },
  ],
});
