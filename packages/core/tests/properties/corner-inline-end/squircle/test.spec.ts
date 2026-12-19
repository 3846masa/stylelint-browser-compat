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
        features: ['properties.corner-inline-end'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-inline-end: squircle;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.corner-inline-end.squircle',
        '"squircle" value specified as corner-inline-end',
        'IE 8',
        '',
      ),
    },
  ],
});
