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
          border-bottom-left-radius: 50%;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.border-bottom-left-radius.percentages',
        'Percentage value specified as border-bottom-left-radius',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-left-radius',
      ),
    },
  ],
});
