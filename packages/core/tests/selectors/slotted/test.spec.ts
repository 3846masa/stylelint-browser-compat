/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 62',
    },
  ],
  reject: [
    {
      code: stripIndent`
        ::slotted(span) {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 16,
      message: messages.rejected(
        'selectors.slotted',
        '"::slotted" pseudo-element',
        'Firefox 62',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::slotted',
      ),
    },
  ],
});
