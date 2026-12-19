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
        #id { -webkit-text-zoom: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 24,
      message: messages.rejected('properties.-webkit-text-zoom', '"-webkit-text-zoom" property', 'IE 8', ''),
    },
  ],
});
