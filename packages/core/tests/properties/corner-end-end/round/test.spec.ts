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
          corner-end-end: round;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.corner-end-end.round',
        '"round" value specified as corner-end-end',
        'IE 8',
        '',
      ),
    },
  ],
});
