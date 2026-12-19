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
          overscroll-behavior: auto;
        }
      `,
      column: 24,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.overscroll-behavior.auto',
        '"auto" value specified as overscroll-behavior',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior',
      ),
    },
  ],
});
