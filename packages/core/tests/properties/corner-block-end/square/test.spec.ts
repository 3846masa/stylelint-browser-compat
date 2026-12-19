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
        features: ['properties.corner-block-end'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-block-end: square;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.corner-block-end.square',
        '"square" value specified as corner-block-end',
        'IE 8',
        '',
      ),
    },
  ],
});
