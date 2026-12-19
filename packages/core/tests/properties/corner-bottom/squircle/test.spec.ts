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
          corner-bottom: squircle;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.corner-bottom.squircle',
        '"squircle" value specified as corner-bottom',
        'IE 8',
        '',
      ),
    },
  ],
});
