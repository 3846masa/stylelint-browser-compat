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
          grid-template-columns: auto;
        }
      `,
      column: 26,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.grid-template-columns.auto',
        '"auto" value specified as grid-template-columns',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns',
      ),
    },
  ],
});
