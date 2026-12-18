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
        features: ['properties.min-size'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          min-size: auto;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected('properties.min-size.auto', '"auto" value specified as min-size', 'IE 8', ''),
    },
  ],
});
