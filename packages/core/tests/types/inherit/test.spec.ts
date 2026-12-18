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
        #id { color: inherit(x); }
      `,
      line: 1,
      column: 14,
      endLine: 1,
      endColumn: 24,
      message: messages.rejected('types.inherit', '"inherit()" function', 'IE 8', ''),
    },
  ],
});
