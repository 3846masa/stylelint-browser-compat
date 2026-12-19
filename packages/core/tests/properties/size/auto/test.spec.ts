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
        features: ['properties.size'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          size: auto;
        }
      `,
      line: 2,
      column: 9,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected('properties.size.auto', '"auto" value specified as size', 'IE 8', ''),
    },
  ],
});
