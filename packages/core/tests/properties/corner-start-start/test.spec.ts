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
        #id { corner-start-start: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 25,
      message: messages.rejected('properties.corner-start-start', '"corner-start-start" property', 'IE 8', ''),
    },
  ],
});
