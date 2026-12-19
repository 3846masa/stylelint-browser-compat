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
        #id { column-rule-inset-end: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 28,
      message: messages.rejected('properties.column-rule-inset-end', '"column-rule-inset-end" property', 'IE 8', ''),
    },
  ],
});
