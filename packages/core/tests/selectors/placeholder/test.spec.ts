/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 18',
    },
  ],
  reject: [
    {
      code: stripIndent`
        input::placeholder {
        }
      `,
      line: 1,
      column: 6,
      endLine: 1,
      endColumn: 19,
      message: messages.rejected(
        'selectors.placeholder',
        '"::placeholder" pseudo-element',
        'Firefox 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::placeholder',
      ),
    },
  ],
});
