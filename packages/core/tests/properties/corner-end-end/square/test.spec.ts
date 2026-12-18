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
        features: ['properties.corner-end-end'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-end-end: square;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.corner-end-end.square',
        '"square" value specified as corner-end-end',
        'IE 8',
        '',
      ),
    },
  ],
});
