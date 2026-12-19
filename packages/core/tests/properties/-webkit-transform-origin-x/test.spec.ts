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
        #id { -webkit-transform-origin-x: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 33,
      message: messages.rejected(
        'properties.-webkit-transform-origin-x',
        '"-webkit-transform-origin-x" property',
        'IE 8',
        '',
      ),
    },
  ],
});
