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
          grid-auto-flow: dense;
        }
      `,
      column: 19,
      endColumn: 24,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.grid-auto-flow.dense',
        '"dense" value specified as grid-auto-flow',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-flow',
      ),
    },
  ],
});
