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
        features: ['properties.corner-end-start'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-end-start: squircle;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.corner-end-start.squircle',
        '"squircle" value specified as corner-end-start',
        'IE 8',
        '',
      ),
    },
  ],
});
