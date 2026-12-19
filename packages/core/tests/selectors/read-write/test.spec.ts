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
        input:read-write {
        }
      `,
      line: 1,
      column: 6,
      endLine: 1,
      endColumn: 17,
      message: messages.rejected(
        'selectors.read-write',
        '":read-write" pseudo-class',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:read-write',
      ),
    },
  ],
});
