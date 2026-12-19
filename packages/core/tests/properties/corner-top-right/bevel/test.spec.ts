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
          corner-top-right: bevel;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.corner-top-right.bevel',
        '"bevel" value specified as corner-top-right',
        'IE 8',
        '',
      ),
    },
  ],
});
