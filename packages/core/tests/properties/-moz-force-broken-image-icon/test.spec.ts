/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 100',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          -moz-force-broken-image-icon: 1;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.-moz-force-broken-image-icon',
        '"-moz-force-broken-image-icon" property',
        'Chrome 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-moz-force-broken-image-icon',
      ),
    },
  ],
});
