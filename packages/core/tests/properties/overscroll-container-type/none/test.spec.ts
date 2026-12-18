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
        features: ['properties.overscroll-container-type'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          overscroll-container-type: none;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.overscroll-container-type.none',
        '"none" value specified as overscroll-container-type',
        'IE 8',
        '',
      ),
    },
  ],
});
