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
          size: stretch;
        }
      `,
      line: 2,
      column: 9,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected('properties.size.stretch', '"stretch" value specified as size', 'IE 8', ''),
    },
  ],
});
