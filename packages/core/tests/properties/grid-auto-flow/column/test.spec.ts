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
          grid-auto-flow: column;
        }
      `,
      column: 19,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.grid-auto-flow.column',
        '"column" value specified as grid-auto-flow',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-flow',
      ),
    },
  ],
});
