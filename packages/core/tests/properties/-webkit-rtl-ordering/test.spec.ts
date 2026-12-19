/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { -webkit-rtl-ordering: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 27,
      message: messages.rejected('properties.-webkit-rtl-ordering', '"-webkit-rtl-ordering" property', 'IE 8', ''),
    },
  ],
});
