/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 53',
    },
  ],
  reject: [
    {
      code: stripIndent`
        custom-element:not(:defined) {
        }
      `,
      line: 1,
      column: 20,
      endLine: 1,
      endColumn: 28,
      message: messages.rejected(
        'selectors.defined',
        '":defined" pseudo-class',
        'Chrome 53',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:defined',
      ),
    },
  ],
});
