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
        features: ['properties.corner-bottom-left'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-bottom-left: round;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.corner-bottom-left.round',
        '"round" value specified as corner-bottom-left',
        'IE 8',
        '',
      ),
    },
  ],
});
