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
        features: ['properties.corner-top-left'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-top-left: square;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.corner-top-left.square',
        '"square" value specified as corner-top-left',
        'IE 8',
        '',
      ),
    },
  ],
});
