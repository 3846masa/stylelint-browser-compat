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
        #id { width: calc-mix(1px, 10px, 50%); }
      `,
      line: 1,
      column: 14,
      endLine: 1,
      endColumn: 38,
      message: messages.rejected('types.calc-mix', '"calc-mix()" function', 'IE 8', ''),
    },
  ],
});
