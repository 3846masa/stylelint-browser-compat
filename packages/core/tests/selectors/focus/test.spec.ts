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
        input:focus {
        }
      `,
      line: 1,
      column: 6,
      endLine: 1,
      endColumn: 12,
      message: messages.rejected(
        'selectors.focus',
        '":focus" pseudo-class',
        'IE 7',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus',
      ),
    },
  ],
});
