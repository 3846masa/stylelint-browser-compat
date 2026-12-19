/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 85',
    },
  ],
  reject: [
    {
      code: stripIndent`
        button:focus-visible {
        }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 21,
      message: messages.rejected(
        'selectors.focus-visible',
        '":focus-visible" pseudo-class',
        'Chrome 85',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible',
      ),
    },
  ],
});
