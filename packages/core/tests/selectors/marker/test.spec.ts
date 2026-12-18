/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 67',
    },
  ],
  reject: [
    {
      code: stripIndent`
        ::marker {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 9,
      message: messages.rejected(
        'selectors.marker',
        '"::marker" pseudo-element',
        'Firefox 67',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::marker',
      ),
    },
  ],
});
