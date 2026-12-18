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
        #id { corner-end-end: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 21,
      message: messages.rejected('properties.corner-end-end', '"corner-end-end" property', 'IE 8', ''),
    },
  ],
});
