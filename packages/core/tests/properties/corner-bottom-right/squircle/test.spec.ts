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
        features: ['properties.corner-bottom-right'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-bottom-right: squircle;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.corner-bottom-right.squircle',
        '"squircle" value specified as corner-bottom-right',
        'IE 8',
        '',
      ),
    },
  ],
});
