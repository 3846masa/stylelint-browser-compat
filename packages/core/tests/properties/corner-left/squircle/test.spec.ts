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
        features: ['properties.corner-left'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-left: squircle;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.corner-left.squircle',
        '"squircle" value specified as corner-left',
        'IE 8',
        '',
      ),
    },
  ],
});
