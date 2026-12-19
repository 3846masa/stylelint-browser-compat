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
          min-size: stretch;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected('properties.min-size.stretch', '"stretch" value specified as min-size', 'IE 8', ''),
    },
  ],
});
