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
        #id { view-transition-group: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 28,
      message: messages.rejected('properties.view-transition-group', '"view-transition-group" property', 'IE 8', ''),
    },
  ],
});
