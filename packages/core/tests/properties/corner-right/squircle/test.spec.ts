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
        features: ['properties.corner-right'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-right: squircle;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.corner-right.squircle',
        '"squircle" value specified as corner-right',
        'IE 8',
        '',
      ),
    },
  ],
});
