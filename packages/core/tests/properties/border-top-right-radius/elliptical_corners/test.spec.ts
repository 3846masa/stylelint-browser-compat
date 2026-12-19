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
          border-top-right-radius: 4px 16px;
        }
      `,
      line: 2,
      column: 28,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.border-top-right-radius.elliptical_corners',
        'Elliptical corner by border-top-right-radius',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-right-radius',
      ),
    },
  ],
});
