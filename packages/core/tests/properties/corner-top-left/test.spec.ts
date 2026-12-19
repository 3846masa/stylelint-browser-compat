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
        #id { corner-top-left: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 22,
      message: messages.rejected('properties.corner-top-left', '"corner-top-left" property', 'IE 8', ''),
    },
  ],
});
