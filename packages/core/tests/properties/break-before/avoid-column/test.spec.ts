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
          break-before: avoid-column;
        }
      `,
      column: 17,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.break-before.avoid-column',
        '"avoid-column" value specified as break-before',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-before',
      ),
    },
  ],
});
