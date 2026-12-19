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
        features: ['properties.corner-bottom'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-bottom: notch;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.corner-bottom.notch',
        '"notch" value specified as corner-bottom',
        'IE 8',
        '',
      ),
    },
  ],
});
