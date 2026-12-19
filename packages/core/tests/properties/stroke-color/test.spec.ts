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
        #id { stroke-color: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 19,
      message: messages.rejected('properties.stroke-color', '"stroke-color" property', 'IE 8', ''),
    },
  ],
});
