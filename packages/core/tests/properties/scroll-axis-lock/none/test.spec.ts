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
        features: ['properties.scroll-axis-lock'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          scroll-axis-lock: none;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.scroll-axis-lock.none',
        '"none" value specified as scroll-axis-lock',
        'IE 8',
        '',
      ),
    },
  ],
});
