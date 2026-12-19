/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'op_mob 10',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-top-right-radius: 4px;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.border-top-right-radius',
        '"border-top-right-radius" property',
        'Opera Android 10',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-right-radius',
      ),
    },
  ],
});
