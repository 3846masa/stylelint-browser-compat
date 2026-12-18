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
        #id { -webkit-column-break-before: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 34,
      message: messages.rejected(
        'properties.-webkit-column-break-before',
        '"-webkit-column-break-before" property',
        'IE 8',
        '',
      ),
    },
  ],
});
