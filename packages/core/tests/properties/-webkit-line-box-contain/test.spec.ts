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
        #id { -webkit-line-box-contain: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 31,
      message: messages.rejected(
        'properties.-webkit-line-box-contain',
        '"-webkit-line-box-contain" property',
        'IE 8',
        '',
      ),
    },
  ],
});
