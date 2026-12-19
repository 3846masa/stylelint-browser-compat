/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 39',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          -moz-orient: inline;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.-moz-orient.inline',
        '"inline" value specified as -moz-orient',
        'Firefox 39',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-moz-orient',
      ),
    },
  ],
});
