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
          corner: squircle;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected('properties.corner.squircle', '"squircle" value specified as corner', 'IE 8', ''),
    },
  ],
});
