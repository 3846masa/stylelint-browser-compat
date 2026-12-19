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
        features: ['properties.corner-block-start'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-block-start: squircle;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.corner-block-start.squircle',
        '"squircle" value specified as corner-block-start',
        'IE 8',
        '',
      ),
    },
  ],
});
