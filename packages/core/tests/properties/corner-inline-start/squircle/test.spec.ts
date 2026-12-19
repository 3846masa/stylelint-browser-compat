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
        features: ['properties.corner-inline-start'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-inline-start: squircle;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.corner-inline-start.squircle',
        '"squircle" value specified as corner-inline-start',
        'IE 8',
        '',
      ),
    },
  ],
});
