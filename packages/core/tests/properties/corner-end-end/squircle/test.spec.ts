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
          corner-end-end: squircle;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.corner-end-end.squircle',
        '"squircle" value specified as corner-end-end',
        'IE 8',
        '',
      ),
    },
  ],
});
