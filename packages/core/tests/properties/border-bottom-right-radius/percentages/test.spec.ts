/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'op_mob 12',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-bottom-right-radius: 50%;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.border-bottom-right-radius.percentages',
        'Percentage value specified as border-bottom-right-radius',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-right-radius',
      ),
    },
  ],
});
