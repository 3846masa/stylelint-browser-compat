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
        features: ['properties.corner'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner: square;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected('properties.corner.square', '"square" value specified as corner', 'IE 8', ''),
    },
  ],
});
