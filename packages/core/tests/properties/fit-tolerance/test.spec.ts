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
        #id { fit-tolerance: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 20,
      message: messages.rejected('properties.fit-tolerance', '"fit-tolerance" property', 'IE 8', ''),
    },
  ],
});
