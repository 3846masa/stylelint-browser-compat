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
        :nth-last-child(2n of .text) {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 29,
      message: messages.rejected(
        'selectors.nth-last-child.of_syntax',
        '"of" syntax of :nth-last-child pseudo-class',
        'Safari 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:nth-last-child',
      ),
    },
  ],
});
