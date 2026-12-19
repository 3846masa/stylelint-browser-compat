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
        features: ['properties.corner-top-right'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-top-right: square;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.corner-top-right.square',
        '"square" value specified as corner-top-right',
        'IE 8',
        '',
      ),
    },
  ],
});
