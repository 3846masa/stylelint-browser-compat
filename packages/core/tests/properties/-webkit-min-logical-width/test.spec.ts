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
        #id { -webkit-min-logical-width: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 32,
      message: messages.rejected(
        'properties.-webkit-min-logical-width',
        '"-webkit-min-logical-width" property',
        'IE 8',
        '',
      ),
    },
  ],
});
