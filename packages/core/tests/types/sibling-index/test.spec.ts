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
        #id { width: calc(sibling-index() * 1px); }
      `,
      line: 1,
      column: 19,
      endLine: 1,
      endColumn: 34,
      message: messages.rejected(
        'types.sibling-index',
        '"sibling-index()" function',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/sibling-index',
      ),
    },
  ],
});
