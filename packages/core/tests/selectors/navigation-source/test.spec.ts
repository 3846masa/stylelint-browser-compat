/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        :navigation-source {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 19,
      message: messages.rejected('selectors.navigation-source', '":navigation-source" pseudo-class', 'IE 8', ''),
    },
  ],
});
