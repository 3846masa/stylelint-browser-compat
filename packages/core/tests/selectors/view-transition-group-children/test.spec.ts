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
        :view-transition-group-children {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 32,
      message: messages.rejected(
        'selectors.view-transition-group-children',
        '":view-transition-group-children" pseudo-class',
        'IE 8',
        '',
      ),
    },
  ],
});
