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
        features: ['properties'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { -webkit-column-progression: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 33,
      message: messages.rejected(
        'properties.-webkit-column-progression',
        '"-webkit-column-progression" property',
        'IE 8',
        '',
      ),
    },
  ],
});
