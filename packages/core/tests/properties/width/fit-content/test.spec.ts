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
          width: fit-content;
        }
      `,
      column: 10,
      endColumn: 21,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.width.fit-content',
        '"fit-content" value specified as width',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/fit-content',
      ),
    },
  ],
});
