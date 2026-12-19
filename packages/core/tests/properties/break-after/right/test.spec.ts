import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'edge 18' }],
  reject: [
    {
      code: stripIndent`
        #id {
          break-after: right;
        }
      `,
      column: 16,
      endColumn: 21,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.break-after.right',
        '"right" value specified as break-after',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-after',
      ),
    },
  ],
});
