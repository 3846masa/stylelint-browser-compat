/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        input:read-only {
        }
      `,
      line: 1,
      column: 6,
      endLine: 1,
      endColumn: 16,
      message: messages.rejected(
        'selectors.read-only',
        '":read-only" pseudo-class',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:read-only',
      ),
    },
  ],
});
