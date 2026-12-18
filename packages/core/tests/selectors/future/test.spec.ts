/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'safari 6.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        :future(p, span) {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 17,
      message: messages.rejected(
        'selectors.future',
        '":future" pseudo-class',
        'Safari 6.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:future',
      ),
    },
  ],
});
